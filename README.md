# Estudos para certificações

Site de estudos para certificações de nuvem. Hoje cobre o Google Cloud Digital Leader (CDL), com treino diário e revisão espaçada, flashcards do glossário, pares de serviços parecidos, missões, simulado com cronômetro e glossário. O progresso fica salvo no navegador de quem estuda, sem conta. É um PWA: pode ser instalado na tela inicial e funciona sem internet depois da primeira visita.

Produção: https://estudos-certificacoes.vercel.app

## Estrutura

- `index.html` e `home.js`: página inicial, com a lista de certificações e o próximo passo de hoje.
- `modos.css`, `modos.js`: visual Arcade com seletor de cor (verde ou azul), salvo no navegador. As fontes são as do sistema de cada aparelho, sem requisição a terceiros.
- `cdl/`: a certificação Google Cloud Digital Leader.
  - `index.html`: estrutura e estilos das telas. A barra inferior tem Hoje, Estudar (por tópico, flashcards, pares parecidos, missões, todas as questões e glossário), Prova e Eu.
  - `dados.js`, `extra.js`: questões, glossário, pares e missões.
  - `flashcards.js`: cartões gerados de `scripts/flashcards/glossario-cdl.md` com `node scripts/flashcards/gera.js`. O id de cada cartão vem do nome do termo, então corrigir uma explicação não apaga o progresso.
  - `app.js`, `visual.js`: comportamento e interação.
- `icons/`: ícones em SVG (`icon.svg` e `maskable.svg`). Os PNG de instalação (180, 192 e 512 px) vão embutidos como data URI no HTML e no manifesto, porque o caminho de commit usado aceita só arquivos de texto.
- `manifest.webmanifest`: manifesto do PWA.
- `sw.js`: service worker do modo offline. Ao publicar mudança em arquivo versionado, incremente o `?v=` dele e a versão do cache (`VERSAO`).
- `vercel.json`: rewrites das rotas `/cdl/*` (cada tela e questão tem URL própria), headers de segurança e deploy automático só a partir da branch `main`.

## Como publicar

São arquivos estáticos na raiz, sem etapa de build. O deploy de produção é automático apenas em commits na branch `main`; pushes em outras branches não geram deploy nem preview. Na Vercel, o projeto publica a raiz deste repositório como site estático, e o `vercel.json` cuida de servir a página do CDL nas rotas `/cdl/treino`, `/cdl/prova`, `/cdl/flashcards`, `/cdl/questoes/2` e demais telas.

## Caminho não perfeito

O site foi endurecido para quem interrompe, some por dias ou troca de aparelho: falha ao salvar aparece em aviso fixo com cópia do progresso, dado ilegível ou de versão futura vai para quarentena sem sobrescrita, abas sincronizam pelo evento `storage`, treino/flashcards/pares pausam e retomam de onde pararam (sessão nova não substitui a ativa sem segundo toque), revisões vencidas têm triagem com sessões curtas, a prova avisa que o relógio não pausa e credita os acertos, e a importação mescla os dois aparelhos com desfazer. Deploy continua só da `main`, sem preview.
