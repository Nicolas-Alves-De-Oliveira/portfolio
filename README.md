# Portfólio de Nicolas Alves de Oliveira

Site estático em português, com HTML, CSS e JavaScript. Ele funciona sem instalação de pacotes e preserva o conteúdo principal com JavaScript desativado.

## Abrir no computador

Com Python 3 instalado, abra um terminal nesta pasta e execute:

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Abra [localhost:8080](http://127.0.0.1:8080/) no navegador. Também é possível abrir o arquivo `index.html` diretamente, mas o servidor local reproduz melhor o comportamento da hospedagem.

## Atualizar o conteúdo

| O que mudar | Onde editar |
| --- | --- |
| Apresentação, projetos, trajetória, ferramentas e formação | `index.html`. Os projetos ficam em `.project-grid`. Copie um card existente e use as categorias dos botões de filtro no atributo `data-category`. |
| Foto | Substitua `assets/nicolas.webp` por um retrato público ou altere o caminho, o texto alternativo e as dimensões no elemento `img` em `index.html`. A foto atual foi editada para remover o fundo corporativo e o crachá. |
| Perfil do GitHub | Preencha `githubUsername` em `config.js`. Use apenas o nome de usuário. |
| Contato | Edite o LinkedIn em `index.html`. Em `config.js`, altere `whatsappNumber` (país, DDD e número) e adicione outros links em `contacts`. |
| Cores, fontes e espaçamento | Altere as variáveis no começo de `styles.css`. |

A área do GitHub consulta a API pública sem autenticação quando entra na tela. Com uma conta configurada, mostra o total de repositórios públicos e a proporção de linguagens por volume de código em até seis repositórios próprios, públicos, ativos e recentes. Ela indica quantos retornaram dados. Sem conta ou com dados indisponíveis, o site segue legível e sem números fictícios.

Os registros de projetos internos foram descritos de forma genérica. Antes de publicar, revise as descrições, os resultados, o retrato e qualquer link que você acrescentar. Inclua apenas materiais autorizados para divulgação.

## Publicar no GitHub Pages

1. Coloque `index.html`, `styles.css`, `main.js`, `config.js`, `.nojekyll` e a pasta `assets` na raiz de um repositório pessoal.
2. Abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch que contém os arquivos (por exemplo, `main`), mantenha a pasta **/ (root)** e salve.
4. O endereço aparecerá em **Settings → Pages** quando a primeira publicação terminar.

Os caminhos do site são relativos. A mesma estrutura funciona em `usuario.github.io` e `usuario.github.io/nome-do-repositorio/`. Consulte o [guia oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

As fontes locais Barlow Condensed e DM Sans são distribuídas sob a SIL Open Font License. Consulte os arquivos de licença em `assets`.

Ícones [Uicons da Flaticon](https://www.flaticon.com/uicons). O site inclui apenas os ícones usados. Consulte a licença da coleção em `assets/uicons-LICENSE.txt`.
