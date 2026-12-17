# Estudos para certificações

Site de estudos gamificado para certificações de nuvem. Hoje cobre o Google Cloud Digital Leader (CDL), com treino diário e revisão espaçada, simulado com cronômetro, questões, duelos, missões, cartas de serviços e glossário. O progresso fica salvo no navegador de quem estuda, sem conta. É um PWA: pode ser instalado na tela inicial e funciona sem internet depois da primeira visita.

Produção: https://estudos-certificacoes.vercel.app

## Estrutura

- `index.html`: página inicial, com a lista de certificações.
- `cdl/`: a certificação Google Cloud Digital Leader.
  - `index.html`: estrutura e estilos das abas (Treino, Prova, Questões, Duelos, Missões, Cartas, Progresso e Glossário).
  - `dados.js`: questões, glossário e demais dados de estudo.
  - `app.js`, `extra.js`, `visual.js`: comportamento e interação.
- `icons/`: ícones do site em SVG (`icon.svg` e `maskable.svg`), com os PNGs usados como reserva onde o formato é exigido.
- `manifest.webmanifest`: manifesto do PWA.
- `sw.js`: service worker do modo offline.
- `vercel.json`: rewrites das rotas `/cdl/*` (cada aba e questão tem URL própria).

## Como publicar

São arquivos estáticos na raiz, sem etapa de build. Na Vercel, publique a raiz deste repositório como projeto estático; o `vercel.json` cuida de servir a página do CDL nas rotas `/cdl/treino`, `/cdl/prova`, `/cdl/questoes/2` e demais abas.
