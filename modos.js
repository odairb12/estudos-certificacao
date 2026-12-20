/* Visual único (Arcade), com seletor de cor verde ou azul, ambos quase pretos para concentrar.
   A cor fica numa chave própria, separada do progresso. Quem tinha escolhido Jornada ou
   Editorial passa a ver o Arcade. */
(function () {
  var MODO = "arcade";
  var CHAVE_COR = "estudos-cor-visual";
  var CORES = [
    { id: "verde", nome: "Verde", tema: "#010604" },
    { id: "azul", nome: "Azul", tema: "#02060f" }
  ];
  var COR_PADRAO = "verde";

  function corSalva() {
    try {
      var v = localStorage.getItem(CHAVE_COR);
      return CORES.some(function (c) { return c.id === v; }) ? v : COR_PADRAO;
    } catch (e) { return COR_PADRAO; }
  }
  function aplicarCor(id, guardar) {
    document.documentElement.setAttribute("data-cor", id);
    var cor = CORES.filter(function (c) { return c.id === id; })[0];
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && cor) meta.setAttribute("content", cor.tema);
    document.querySelectorAll(".modo-seg button[data-cor]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.cor === id ? "true" : "false");
    });
    if (guardar) { try { localStorage.setItem(CHAVE_COR, id); } catch (e) {} }
  }
  function montar() {
    document.querySelectorAll("[data-seletor-modo]").forEach(function (alvo) {
      if (alvo.dataset.pronto) return;
      alvo.dataset.pronto = "1";
      alvo.className = "modo-linha";
      alvo.innerHTML = '<span class="modo-rot">Cor</span>' +
        '<div class="modo-seg" role="group" aria-label="Cor">' +
        CORES.map(function (c) {
          return '<button type="button" data-cor="' + c.id + '" aria-pressed="false">' +
            '<span class="cor-ponto cor-' + c.id + '" aria-hidden="true"></span>' + c.nome + "</button>";
        }).join("") + "</div>";
      alvo.querySelectorAll("button[data-cor]").forEach(function (b) {
        b.addEventListener("click", function () { aplicarCor(b.dataset.cor, true); });
      });
    });
    aplicarCor(corSalva(), false);
  }
  /* Aplica já, antes do corpo renderizar, para não piscar outra cor. */
  document.documentElement.setAttribute("data-modo", MODO);
  aplicarCor(corSalva(), false);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
