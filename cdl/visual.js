/* Camada visual: ícones das seções, anéis, selos de acerto, confete e pontos que sobem. */
const ICO = {
 1:'<path d="M4 17l5-5 4 4 7-8"/><path d="M15 8h5v5"/>',
 2:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
 3:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z"/>',
 4:'<rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/>',
 5:'<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
 6:'<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1.2"/>'
};
const ico = (s, px=18) => `<svg class="ico" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[s]||""}</svg>`;
const secChip = s => `<span class="sc">${ico(s,15)}Seção ${s} · ${S[s]}</span>`;
const cadeado = () => `<svg class="cad" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-label="Bloqueada"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
const chama = () => `<svg class="chama" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 0 2 1 3 2 3 0-3 0-6 .5-9z" fill="currentColor"/></svg>`;

/* Selo animado: círculo que se desenha e um ✓, ✗ ou ? dentro. */
function selo(ok, conf, cls=""){
  const tipo = !ok ? "no" : conf===2 ? "meio" : "ok";
  const dentro = tipo==="ok" ? '<path class="tr2" d="M15 25l6 6 12-14"/>'
    : tipo==="no" ? '<path class="tr2" d="M17 17l14 14M31 17L17 31"/>'
    : '<path class="tr2" d="M19 19a5 5 0 1 1 7 4.6c-1.3.6-2 1.4-2 2.9"/><path class="tr2" d="M24 32h.01"/>';
  return `<svg class="selo ${tipo} ${cls}" width="34" height="34" viewBox="0 0 48 48" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle class="tr1" cx="24" cy="24" r="20"/>${dentro}</svg>`;
}

/* Mandala: 6 arcos, um por seção. Cheio = dominadas; claro = aprendendo. */
function mandala(st, px=168){
  const r=62, C=2*Math.PI*r, seg=C/6, gap=7, L=seg-gap;
  let arcs="", dom=0;
  for(let s=1;s<=6;s++){
    const qs=Q.map((_,i)=>i).filter(i=>Q[i].s===s), n=qs.length;
    const d=qs.filter(i=>st.card[i]&&st.card[i].box>=3).length, a=qs.filter(i=>st.card[i]&&st.card[i].box<3).length;
    dom+=d; const off=-(s-1)*seg - gap/2;
    const arc=(len,cls)=>len<1?"":`<circle class="${cls}" cx="80" cy="80" r="${r}" stroke-dasharray="${Math.max(0,len)} ${C}" stroke-dashoffset="${off}" style="stroke:var(--c${s})"/>`;
    arcs+=arc(L,"mt")+arc(L*(d+a)/n,"ma")+arc(L*d/n,"md");
  }
  return `<svg class="mandala" width="${px}" height="${px}" viewBox="0 0 160 160" fill="none" stroke-width="13" stroke-linecap="round" role="img" aria-label="${dom} de ${Q.length} questões dominadas"><g transform="rotate(-90 80 80)">${arcs}</g>
    <text x="80" y="78" text-anchor="middle" class="mn">${dom}</text><text x="80" y="98" text-anchor="middle" class="ml">de ${Q.length} dominadas</text></svg>`;
}
function heroMandala(st){
  const leg=[1,2,3,4,5,6].map(s=>{ const qs=Q.map((_,i)=>i).filter(i=>Q[i].s===s), d=qs.filter(i=>st.card[i]&&st.card[i].box>=3).length;
    return `<li class="s${s}"><span class="lb">${ico(s,16)}</span><span class="ln">${S[s]}</span><span class="lv">${d}/${qs.length}</span></li>`; }).join("");
  return `<div class="hero">${mandala(st)}<ul class="legenda">${leg}</ul></div>`;
}

/* Escada da carreira. */
function escada(k){
  const n=CARGOS.length, w=300, h=86, sw=w/n;
  let g="";
  CARGOS.forEach((c,j)=>{ const hh=16+j*13, x=j*sw+3, y=h-hh, on=j<=k;
    g+=`<rect x="${x}" y="${y}" width="${sw-6}" height="${hh}" rx="6" class="${on?"eon":"eoff"}" style="${on?`fill:var(--c${j+1})`:""}"><title>${c.n}</title></rect>`; });
  const cx=k*sw+sw/2, cy=h-(16+k*13)-12;
  g+=`<circle cx="${cx}" cy="${cy}" r="12" class="eav-p"/><circle cx="${cx}" cy="${cy}" r="8" class="eav"/>`;
  return `<svg class="escada" viewBox="0 0 ${w} ${h}" role="img" aria-label="Degrau ${k+1} de ${n}">${g}</svg>`;
}

/* Marca das empresas fictícias das missões. */
const LOGOS = {
 varejo:['var(--c2)','<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>'],
 clinica:['var(--c3)','<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>'],
 banco:['var(--c1)','<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>']
};
const logo = id => { const [c,p]=LOGOS[id]||['var(--acc)','<circle cx="12" cy="12" r="6"/>'];
  return `<span class="logo" style="--lc:${c}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></span>`; };

/* Relógio do relâmpago. */
const RLC = 2*Math.PI*26;
const relogioRl = ms => { const s=Math.max(0,Math.ceil(ms/1000)), f=Math.max(0,Math.min(1,ms/60000));
  return `<span class="rlr ${s<=10?"urg":""}" id="rlR"><svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="rt"/><circle cx="32" cy="32" r="26" class="rf" id="rlG" stroke-dasharray="${RLC}" stroke-dashoffset="${RLC*(1-f)}" transform="rotate(-90 32 32)"/></svg><b id="rlT">${s}</b></span>`; };
function atualizaRl(ms){ const g=document.getElementById("rlG"), w=document.getElementById("rlR"); if(!g) return;
  const f=Math.max(0,Math.min(1,ms/60000)); g.setAttribute("stroke-dashoffset", RLC*(1-f)); if(w) w.classList.toggle("urg", ms<=10000); }

/* Confete e pontos que sobem, a partir do último toque. */
let PX=innerWidth/2, PY=innerHeight/2;
document.addEventListener("pointerdown", e=>{ PX=e.clientX; PY=e.clientY; }, true);
const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function festa(n=22){
  if(calmo()) return;
  const box=document.createElement("div"); box.className="festa"; box.style.left=PX+"px"; box.style.top=PY+"px";
  for(let k=0;k<n;k++){ const p=document.createElement("i"), ang=Math.random()*Math.PI*2, d=50+Math.random()*90;
    p.style.setProperty("--dx", Math.cos(ang)*d+"px"); p.style.setProperty("--dy", (Math.sin(ang)*d-40)+"px");
    p.style.setProperty("--r", (Math.random()*540-270)+"deg"); p.style.background=`var(--c${1+k%6})`;
    if(k%3===0) p.style.borderRadius="50%"; p.style.animationDelay=(Math.random()*60)+"ms"; box.appendChild(p); }
  document.body.appendChild(box); setTimeout(()=>box.remove(), 1100);
}
function flutua(pts){
  if(!Number.isFinite(pts) || calmo()) return;
  const e=document.createElement("span"); e.className="flutua "+(pts>0?"up":pts<0?"dn":"");
  e.textContent=(pts>0?"+":"")+pts; e.style.left=PX+"px"; e.style.top=PY+"px";
  document.body.appendChild(e); setTimeout(()=>e.remove(), 1000);
}

/* App instalável: liga a página ao manifesto e guarda o site no aparelho. */
(()=>{ const h=document.head, add=(tag,attrs)=>{ const e=document.createElement(tag); for(const k in attrs) e.setAttribute(k,attrs[k]); h.appendChild(e); };
  if(!document.querySelector('link[rel="manifest"]')) add("link",{rel:"manifest",href:"/manifest.webmanifest"});
  add("meta",{name:"theme-color",content:"#15171c"}); add("link",{rel:"icon",type:"image/svg+xml",href:"/icons/icon.svg"}); add("link",{rel:"apple-touch-icon",href:"/icons/icon.svg"});
  if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{})); })();

/* Ajustes da revisão: cor do "acertou no chute" e aba ativa sempre visível na barra. */
(()=>{ const st=document.createElement("style");
  st.textContent=".ver:has(.selo.meio){color:var(--warn)}nav{scroll-behavior:smooth;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}";
  document.head.appendChild(st);
  document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("nav button"); if(b) setTimeout(()=>b.scrollIntoView({inline:"center",block:"nearest"}),0); }); })();

/* Advogado do diabo das questões 63 a 105 (complemento do glossário oficial) */
DA.push(
[1,"Se a aplicação já existisse e a empresa quisesse só movê-la para a nuvem, sem mudanças."],
[1,"Se a pergunta fosse como cumprir uma lei que exige que os dados fiquem no país."],
[1,"Se a pergunta fosse onde guardar dados brutos de vários formatos a baixo custo."],
[1,"Se a empresa precisasse de transações globais consistentes e aceitasse mudar bastante a aplicação."],
[1,"Se a empresa quisesse só mover o banco como está, sem trocar de tecnologia."],
[1,"Se cada sistema guardasse os próprios dados isolado, sem integração com os outros."],
[2,"Se os relatórios fossem consultados cerca de uma vez por trimestre."],
[1,"Se a necessidade fosse gravar e ler bilhões de linhas por chave, com baixíssima latência."],
[1,"Se a empresa quisesse regras fixas e previsíveis escritas por especialistas, sem aprendizado."],
[1,"Se os clientes enviassem fotos dos produtos e a loja quisesse identificar o que aparece nelas."],
[1,"Se a central quisesse que o sistema lesse respostas em voz alta para o cliente."],
[1,"Se a pergunta fosse sobre o sistema open source do Google para orquestrar contêineres."],
[1,"Se a analista tivesse dados rotulados da empresa e quisesse treinar um modelo próprio sem código."],
[1,"Se a empresa quisesse analisar com SQL dados guardados na AWS ou no Azure, sem movê-los."],
[1,"Se a pergunta fosse como os criminosos conseguiram a senha de um funcionário."],
[1,"Se os arquivos tivessem sido criptografados e houvesse pedido de resgate."],
[1,"Se o serviço tivesse caído por excesso de tráfego vindo de muitas origens externas."],
[1,"Se o ataque tentasse derrubar o site com tráfego, sem entrar na rede."],
[1,"Se a exigência fosse manter os sistemas acessíveis sempre que os médicos precisarem."],
[3,"Se o auditor pedisse o registro de quem acessou os recursos da própria empresa."],
null,
[1,"Se a pergunta fosse quem responde por cada parte da segurança: o provedor ou o cliente."],
[2,"Se a empresa só tivesse reduzido o acesso de cada pessoa ao mínimo necessário."],
[1,"Se a pergunta fosse o estado geral de segurança da empresa, avaliado antes de qualquer ataque."],
[1,"Se a empresa quisesse filtrar prompts e respostas em tempo real contra prompt injection."],
[1,"Se o cliente quisesse saber quantos pedidos de dados o Google recebe de governos."],
null,
[1,"Se a pergunta fosse onde baixar certificados e relatórios de auditoria do Google Cloud."],
[1,"Se o órgão exigisse apenas que os dados ficassem guardados no país."],
[2,"Se a pergunta fosse como medir a confiabilidade de um serviço e combinar metas com o cliente."],
[1,"Se a empresa assinasse um compromisso de uso de 1 ou 3 anos em troca de desconto."],
[1,"Se o time quisesse descobrir em qual serviço uma requisição lenta perde tempo."],
[1,"Se a definição fosse aumentar e diminuir recursos automaticamente conforme a demanda."],
[1,"Se o objetivo fosse restaurar dados perdidos depois do problema."],
[1,"Se a duplicação fosse de dados copiados em outro local, e não de equipamentos."],
[1,"Se fossem cópias tiradas em momentos fixos, para restaurar depois de uma perda."],
[1,"Se o problema fosse a queda de uma zona inteira, e não um dado apagado por engano."],
[1,"Se o problema fosse um pico de acessos, e não a perda do data center."],
[1,"Se a definição fosse o custo total de uma solução ao longo de toda a vida."],
null,
[1,"Se fosse só uma dúvida sobre como usar um recurso, sem impacto no negócio."],
[1,"Se a pergunta fosse qual nível vem incluído sem custo extra."],
[1,"Se a empresa quisesse ver quanto gastou por projeto e por serviço."]
);

/* Layout compacto: menos rolagem, elementos menores, tudo da questão visível de uma vez. */
(()=>{ const st=document.createElement("style"); st.id="compacto";
  st.textContent=`
.card{padding:16px 0}.card h2{font-size:20px;margin-bottom:6px}.card h3{font-size:17px}
.meta{margin-bottom:8px;gap:4px 10px}.bar{margin:6px 0 12px}
.q{font-size:17.5px;line-height:1.45;margin:2px 0 14px}.ctx{font-size:15px;margin:2px 0 12px}
.op{padding:10px 14px;min-height:46px;margin-bottom:6px;font-size:15px;line-height:1.42;gap:12px;border-radius:10px}
.op b{width:22px;height:22px;font-size:11px}
.ex{font-size:13.5px;line-height:1.5;margin:-1px 0 9px 34px}
.pq{margin:12px 0 6px}.cf .btn{min-height:46px;font-size:13.5px;padding:4px}
.ver{margin:10px 0 4px}.ver .pts{white-space:nowrap}.row{margin-top:12px;gap:8px}
.btn{min-height:42px;font-size:14px}.btn.sm{min-height:36px;font-size:13px;padding:0 12px}
.hero{gap:18px;margin:4px 0 12px;flex-wrap:nowrap}
.mandala{width:128px;height:128px}
.legenda{min-width:0;gap:4px}.legenda li{font-size:13px;gap:8px}
.ln{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb{width:24px;height:24px;border-radius:8px}.lb svg{width:14px;height:14px}
.kp{margin:10px 0}.kp>div{padding:8px 10px 4px 0}.kp .n{font-size:26px}
.gi{padding:10px 0}.gi p{font-size:14px}
.dp{padding:9px 0}.duo .op{min-height:58px;font-size:15.5px}
.album{gap:10px;padding:12px 0}.carta h3{margin:4px 0 8px!important}
.big span{font-size:48px}.placar .n{font-size:38px}
main{padding-bottom:28px}
header{padding:16px 0 0}.voltar{margin-bottom:6px}h1{font-size:30px;margin-bottom:2px}nav{margin-top:12px}nav button{padding:9px 0;min-height:40px}.orbita{width:64px;height:64px}
.escada{max-width:240px;margin-bottom:8px}.carreira h2{font-size:22px!important;margin-bottom:6px!important}
.mv{margin-top:8px;padding-top:2px}.mv .op{font-size:13.5px;padding:7px 10px;min-height:38px;margin-bottom:5px}.mv .pq{margin:8px 0 6px}
.card:has(.op)+.card:has(#mvOn),.card:has(.duo)+.card:has(#mvOn){display:none}
.card:has(#mvOn) .sw{min-height:32px;font-size:13px}
.card:has(#mvOn) .row{margin-top:6px}
@media(max-width:700px){
 header{padding:12px 0 0}.voltar{margin-bottom:4px;font-size:12px}
 h1{font-size:22px;margin:0}header p{display:none}
 .orbita{width:40px;height:40px;top:0}
 nav{gap:16px;margin-top:8px}nav button{padding:8px 0;min-height:40px;font-size:13.5px}
 .card{padding:12px 0}.card h2{font-size:18.5px}
 .q{font-size:16px;margin-bottom:12px}
 .op{padding:9px 12px;min-height:44px;font-size:14.5px;gap:10px}
 .ex{font-size:13px;margin-left:30px}
 .hero{gap:12px}.mandala{width:108px;height:108px}.legenda li{font-size:12.5px;gap:7px}
 .lb{width:22px;height:22px}.lb svg{width:13px;height:13px}
 .kp{grid-template-columns:repeat(3,minmax(0,1fr))}.kp .n{font-size:22px}.kp .note{font-size:11.5px;line-height:1.3;display:block}
 .card>.note,.card>p.note{font-size:12px;line-height:1.45}
 .cf .btn{min-height:44px;font-size:13px}
 .duo .op{min-height:52px;font-size:14.5px}
 .album{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
 .carta{padding:0 12px 10px}.cband{margin:0 -12px 4px;padding:10px 12px}.carta h3{font-size:17px!important}.carta p{font-size:12.5px;margin-bottom:5px}
}
@media(min-width:900px){.wrap{max-width:860px}.q{max-width:none}}`;
  document.head.appendChild(st); })();
