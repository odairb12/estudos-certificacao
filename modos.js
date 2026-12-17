/* Modos visuais selecionáveis: Jornada, Editorial e Arcade (padrão).
   A preferência fica numa chave própria, separada do progresso. */
(function () {
  var CHAVE = "estudos-modo-visual";
  var MODOS = [
    { id: "jornada", nome: "Jornada" },
    { id: "editorial", nome: "Editorial" },
    { id: "arcade", nome: "Arcade" }
  ];
  var PADRAO = "arcade";
  var CORES = { jornada: "#0d1526", editorial: "#f7f2e7", arcade: "#0a0e1a" };

  function salvo() {
    try {
      var v = localStorage.getItem(CHAVE);
      return MODOS.some(function (m) { return m.id === v; }) ? v : PADRAO;
    } catch (e) { return PADRAO; }
  }
  function aplicar(id, guardar) {
    document.documentElement.setAttribute("data-modo", id);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && CORES[id]) meta.setAttribute("content", CORES[id]);
    document.querySelectorAll(".modo-seg button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.modo === id ? "true" : "false");
    });
    if (guardar) { try { localStorage.setItem(CHAVE, id); } catch (e) {} }
  }
  function montar() {
    document.querySelectorAll("[data-seletor-modo]").forEach(function (alvo) {
      if (alvo.dataset.pronto) return;
      alvo.dataset.pronto = "1";
      alvo.className = "modo-linha";
      alvo.innerHTML = '<span class="modo-rot" id="modo-rot-' + Math.random().toString(36).slice(2, 7) + '">Modo visual</span>' +
        '<div class="modo-seg" role="group" aria-label="Modo visual">' +
        MODOS.map(function (m) {
          return '<button type="button" data-modo="' + m.id + '" aria-pressed="false">' + m.nome + "</button>";
        }).join("") + "</div>";
      alvo.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () { aplicar(b.dataset.modo, true); });
      });
    });
    aplicar(salvo(), false);
  }
  /* Aplica já, antes do corpo renderizar, para não piscar outro modo. */
  aplicar(salvo(), false);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
