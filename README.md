# Estudos para certificações

Site de estudos gamificado para certificações de nuvem. Hoje cobre o Google Cloud Digital Leader (CDL), com treino diário e revisão espaçada, simulado com cronômetro, questões, duelos, missões, cartas de serviços e glossário. O progresso fica salvo no navegador de quem estuda, sem conta. É um PWA: pode ser instalado na tela inicial e funciona sem internet depois da primeira visita.

Produção: https://estudos-certificacoes.vercel.app

## Estrutura

- `index.html` e `home.js`: página inicial, com a lista de certificações e o próximo passo de hoje.
- `modos.css`, `modos.js`: modos visuais Jornada, Editorial e Arcade (padrão), escolhidos no seletor da página e salvos no navegador. As fontes são as do sistema de cada aparelho, sem requisição a terceiros.
- `cdl/`: a certificação Google Cloud Digital Leader.
  - `index.html`: estrutura e estilos das abas (Treino, Prova, Questões, Duelos, Missões, Cartas, Progresso e Glossário).
  - `dados.js`, `extra.js`: questões, glossário e demais dados de estudo.
  - `app.js`, `visual.js`: comportamento e interação.
- `icons/`: ícones em SVG (`icon.svg` e `maskable.svg`). Os PNG de instalação (180, 192 e 512 px) vão embutidos como data URI no HTML e no manifesto, porque o caminho de commit usado aceita só arquivos de texto.
- `manifest.webmanifest`: manifesto do PWA.
- `sw.js`: service worker do modo offline. Ao publicar mudança em arquivo versionado, incremente o `?v=` dele e a versão do cache (`VERSAO`).
- `vercel.json`: rewrites das rotas `/cdl/*` (cada aba e questão tem URL própria), headers de segurança e deploy automático só a partir da branch `main`.

## Como publicar

São arquivos estáticos na raiz, sem etapa de build. O deploy de produção é automático apenas em commits na branch `main`; pushes em outras branches não geram deploy nem preview. Na Vercel, o projeto publica a raiz deste repositório como site estático, e o `vercel.json` cuida de servir a página do CDL nas rotas `/cdl/treino`, `/cdl/prova`, `/cdl/questoes/2` e demais abas.
