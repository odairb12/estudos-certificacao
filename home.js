{
/* Para adicionar uma certificação: crie a pasta (ex.: /ace/index.html) e inclua uma linha aqui.
   chave = chave do localStorage que a página da certificação usa; total = número de questões. */
const CERTS = [
  {pasta:"cdl", sigla:"CDL", nome:"Google Cloud Digital Leader", desc:"Guia de prova de agosto de 2026: transformação digital, dados, IA, infraestrutura, segurança e operações.", chave:"cdl_estudo_v3", total:105}
];
const prog = c => { try{ const s=JSON.parse(localStorage.getItem(c.chave)||"null"); if(!s||!s.card) return null;
  const cs=Object.values(s.card); return {dom:cs.filter(x=>x.box>=3).length, vistas:cs.length, venc:cs.filter(x=>x.due<=Date.now()).length, resp:Object.keys(s.ans||{}).length}; }catch(e){ return null; } };
document.getElementById("list").innerHTML = CERTS.map(c=>{ const p=prog(c);
  const pc=p?p.dom/c.total:0, C=2*Math.PI*30;
  return `<a class="cert" href="${c.pasta}/"><svg class="anel" width="62" height="62" viewBox="0 0 72 72" aria-hidden="true"><defs><linearGradient id="g${c.pasta}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--c1)"/><stop offset=".5" stop-color="var(--c4)"/><stop offset="1" stop-color="var(--c3)"/></linearGradient></defs><circle cx="36" cy="36" r="30" fill="none" stroke="var(--hair)" stroke-width="6"/><circle class="md" cx="36" cy="36" r="30" fill="none" stroke="url(#g${c.pasta})" stroke-width="6" stroke-linecap="round" stroke-dasharray="${Math.max(pc*C,0.01)} ${C}" transform="rotate(-90 36 36)"/><text x="36" y="41" text-anchor="middle" style="font:500 15px var(--sans);fill:var(--ink)">${Math.round(pc*100)}%</text></svg>
  <div class="tx"><span class="tag">${c.sigla}</span><h2>${c.nome}</h2><p>${c.desc}</p>
  <div class="cores" aria-hidden="true">${[1,2,3,4,5,6].map(k=>`<i style="background:var(--c${k})"></i>`).join("")}</div>
  <ul class="legenda-cores" aria-label="Seções da prova">${["Transformação digital","Dados","IA","Infraestrutura","Segurança","Operações"].map((n,k)=>`<li><i style="background:var(--c${k+1})"></i>${n}</li>`).join("")}</ul>
  <div class="st">${p?`${p.dom} de ${c.total} dominadas · ${p.vistas} vistas · ${p.venc} revisões vencidas`:`${c.total} questões · ainda não iniciado`}</div>
  <div class="prox"><span><b>Seu próximo passo de hoje:</b> ${!p||!p.resp?"começar pelo Treino do dia":(p.venc>0?`revisar as ${p.venc} questões vencidas`:"seguir no Treino do dia com questões novas")}.</span><span class="ir btn-ir">${p&&p.resp>0?"Continuar":"Começar"} →</span></div></div></a>`; }).join("");
/* App instalável: guarda o site no aparelho e mostra o botão de instalar quando o navegador permite. */
if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{}).catch(()=>{}));
const bt=document.getElementById("instalar"); let pedido=null;
const instalado=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone;
if(instalado()){ document.getElementById("jaApp").hidden=false; document.getElementById("passos").hidden=true; }
addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); pedido=e; bt.hidden=false; });
bt.onclick=async()=>{ if(!pedido) return; pedido.prompt(); await pedido.userChoice.catch(()=>{}); pedido=null; bt.hidden=true; };
addEventListener("appinstalled",()=>{ bt.hidden=true; document.getElementById("jaApp").hidden=false; });
}
