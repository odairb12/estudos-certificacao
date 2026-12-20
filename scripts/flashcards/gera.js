/* Gera cdl/flashcards.js a partir de glossario-cdl.md.
   Uso, na raiz do repositório: node scripts/flashcards/gera.js
   Cada item "**Termo:** explicação" vira um cartão (frente = termo, verso = explicação).
   A tabela "qual produto para qual caso" vira cartões de frente = necessidade, verso = produto.
   O id do cartão vem do nome do termo: mudar o texto da explicação não apaga o progresso. */
const fs = require("fs");
const md = fs.readFileSync(__dirname + "/glossario-cdl.md", "utf8").split("\n");
const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const limpa = s => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").trim();
const cartas = [], vistos = new Set(), repetidos = [];
let sec = 0, grupo = "", naTabela = false, pai = "";
for (const linha of md) {
  const h2 = linha.match(/^## Seção (\d)/);
  if (h2) { sec = +h2[1]; grupo = ""; naTabela = false; continue; }
  if (/^## Resumo rápido/.test(linha)) { sec = 7; grupo = "Qual produto para qual caso"; naTabela = true; continue; }
  if (/^## /.test(linha)) { sec = 0; naTabela = false; continue; }
  const h3 = linha.match(/^### (.+)/);
  if (h3) { grupo = limpa(h3[1]); pai = ""; continue; }
  if (!sec) continue;
  if (naTabela) {
    const t = linha.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!t || /^-+$/.test(t[1]) || t[1] === "Necessidade") continue;
    const id = "qp-" + slug(t[1]);
    if (vistos.has(id)) continue;
    vistos.add(id);
    cartas.push({ id, s: 7, g: grupo, f: t[1], v: t[2] });
    continue;
  }
  const m = linha.match(/^(\s*)(?:[-*]|\d+\.)\s+\*\*(.+?):\*\*\s*(.*)$/);
  if (!m) continue;
  const termo = limpa(m[2]), texto = limpa(m[3]).replace(/:$/, "");
  /* Subitem herda o item de cima como contexto ("At rest" vem de "Estados do dado"),
     para a frente do cartão não ficar solta. */
  const sub = m[1].length > 0;
  if (!sub) pai = termo.replace(/\s*\(.*?\)/g, "");
  if (!texto) continue; /* títulos de lista, como "CIA triad:", não viram cartão */
  const id = slug(termo), base = slug(termo.replace(/\s*\(.*?\)/g, ""));
  if (vistos.has(id) || vistos.has("b:" + base)) { /* termo repetido: fica o primeiro cartão, com a explicação mais completa */
    const c = cartas.find(x => x.id === id || slug(x.f.replace(/\s*\(.*?\)/g, "")) === base);
    if (c && texto.length > c.v.length) c.v = texto.charAt(0).toUpperCase() + texto.slice(1);
    repetidos.push(termo); continue; }
  vistos.add(id); vistos.add("b:" + base);
  const carta = { id, s: sec, g: grupo, f: termo, v: texto.charAt(0).toUpperCase() + texto.slice(1) };
  if (sub && pai) carta.c = pai;
  cartas.push(carta);
}
const porSecao = {};
cartas.forEach(c => porSecao[c.s] = (porSecao[c.s] || 0) + 1);
fs.writeFileSync(__dirname + "/../../cdl/flashcards.js",
  "/* Flashcards do glossário do CDL (gerado por scripts/flashcards/gera.js; não edite à mão).\n" +
  "   id = chave do progresso, s = seção (7 = qual produto para qual caso), g = grupo, c = contexto do subitem, f = frente, v = verso. */\n" +
  "const FC = [\n" + cartas.map(c => JSON.stringify(c)).join(",\n") + "\n];\n");
console.log("cartões", cartas.length, porSecao, "repetidos ignorados:", repetidos.join(", "));
