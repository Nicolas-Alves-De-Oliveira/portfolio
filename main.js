"use strict";

const filters = document.querySelector(".filters");
const filterButtons = [...filters.querySelectorAll("button[data-filter]")];
const projects = [...document.querySelectorAll(".project[data-category]")];
const resultLabel = document.querySelector("#resultado-projetos");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  const selected = button.dataset.filter;
  for (const option of filterButtons) {
    option.setAttribute("aria-pressed", String(option === button));
  }

  let visible = 0;
  for (const project of projects) {
    const categories = project.dataset.category.split(" ");
    project.hidden = selected !== "todos" && !categories.includes(selected);
    if (!project.hidden) visible++;
  }

  resultLabel.textContent = visible === 1 ? "1 projeto exibido." : visible + " projetos exibidos.";
});

const settings = window.portfolioConfig ?? {};
const whatsappNumber = String(settings.whatsappNumber ?? "").replace(/[\s()+-]/g, "");
const whatsappLink = document.querySelector("[data-whatsapp-link]");
if (/^[1-9]\d{7,14}$/.test(whatsappNumber)) {
  whatsappLink.href = "https://wa.me/" + whatsappNumber;
  whatsappLink.hidden = false;
}

for (const contact of settings.contacts ?? []) {
  if (!contact.label?.trim()) continue;
  try {
    const url = new URL(contact.url);
    if (!["https:", "mailto:"].includes(url.protocol)) continue;
    const link = document.createElement("a");
    link.className = "button secondary";
    link.textContent = contact.label.trim();
    link.href = url.href;
    document.querySelector("#contact-links").append(link);
  } catch {
    // Ignore incomplete links until they are configured.
  }
}

const username = String(settings.githubUsername ?? "").trim();
const githubState = document.querySelector("#github-state");
const gitApi = "https://api.github.com";

async function getPublicJson(path) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  try {
    const response = await fetch(gitApi + path, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal
    });
    if (!response.ok) throw new Error("GitHub API: " + response.status);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function showLanguages(sets) {
  const totals = new Map();
  let populated = 0;
  for (const { value, status } of sets) {
    if (status !== "fulfilled") continue;
    const entries = Object.entries(value).filter(([, size]) => Number.isFinite(size) && size > 0);
    if (entries.length) populated++;
    for (const [name, size] of entries) {
      totals.set(name, (totals.get(name) ?? 0) + size);
    }
  }
  if (!populated) return false;

  const ranked = [...totals].sort((a, b) => b[1] - a[1]);
  const sum = ranked.reduce((total, [, size]) => total + size, 0);
  const top = ranked.slice(0, 5);
  if (ranked.length > 5) top.push(["Outras linguagens", sum - top.reduce((total, [, size]) => total + size, 0)]);

  const format = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });
  const list = document.querySelector("#language-list");
  for (const [name, size] of top) {
    const item = document.createElement("li");
    const label = document.createElement("div");
    const language = document.createElement("span");
    const share = document.createElement("span");
    const bar = document.createElement("div");
    const filled = document.createElement("span");

    label.className = "language-label";
    language.textContent = name;
    share.textContent = format.format(size / sum);
    label.append(language, share);
    bar.className = "language-bar";
    bar.setAttribute("aria-hidden", "true");
    filled.style.width = (size / sum * 100) + "%";
    bar.append(filled);
    item.append(label, bar);
    list.append(item);
  }

  document.querySelector("#language-scope").textContent = populated === 1
    ? "Proporção por volume de código em 1 repositório público consultado."
    : "Proporção por volume de código em " + populated + " repositórios públicos consultados.";
  document.querySelector("#github-languages").hidden = false;
  return true;
}

async function loadGitHub() {
  const userPath = "/users/" + encodeURIComponent(username);
  githubState.textContent = "Carregando dados públicos do GitHub…";
  const [profile, repositories] = await Promise.allSettled([
    getPublicJson(userPath),
    getPublicJson(userPath + "/repos?type=owner&sort=pushed&direction=desc&per_page=30")
  ]);

  const count = profile.status === "fulfilled" ? profile.value.public_repos : null;
  if (Number.isInteger(count)) {
    document.querySelector("#repo-count").textContent = count.toLocaleString("pt-BR");
    document.querySelector("#github-stats").hidden = false;
  }

  if (repositories.status !== "fulfilled") {
    githubState.textContent = "Não foi possível carregar as linguagens agora.";
    if (!Number.isInteger(count)) githubState.textContent = "Não foi possível carregar os dados do GitHub agora.";
    return;
  }

  const selected = repositories.value.filter((repo) => !repo.fork && !repo.archived).slice(0, 6);
  const sets = await Promise.allSettled(selected.map(
    (repo) => getPublicJson("/repos/" + encodeURIComponent(repo.owner.login) + "/" + encodeURIComponent(repo.name) + "/languages")
  ));
  if (showLanguages(sets)) {
    githubState.hidden = true;
    return;
  }

  githubState.textContent = sets.some(({ status }) => status === "rejected")
    ? "Não foi possível carregar as linguagens agora."
    : "Ainda não há dados de linguagens nos repositórios consultados.";
}

if (/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username) && !username.includes("--")) {
  for (const link of document.querySelectorAll("[data-github-link]")) {
    link.href = "https://github.com/" + encodeURIComponent(username);
    link.hidden = false;
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void loadGitHub();
    }, { rootMargin: "180px" });
    observer.observe(document.querySelector(".github"));
  } else {
    void loadGitHub();
  }
}
