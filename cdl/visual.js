/* Camada visual: ícones das seções, selos de acerto e marcas das missões. */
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

/* Selo animado: círculo que se desenha e um ✓, ✗ ou ? dentro. */
function selo(ok, conf, cls=""){
  const tipo = !ok ? "no" : conf===2 ? "meio" : "ok";
  const dentro = tipo==="ok" ? '<path class="tr2" d="M15 25l6 6 12-14"/>'
    : tipo==="no" ? '<path class="tr2" d="M17 17l14 14M31 17L17 31"/>'
    : '<path class="tr2" d="M19 19a5 5 0 1 1 7 4.6c-1.3.6-2 1.4-2 2.9"/><path class="tr2" d="M24 32h.01"/>';
  return `<svg class="selo ${tipo} ${cls}" width="34" height="34" viewBox="0 0 48 48" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle class="tr1" cx="24" cy="24" r="20"/>${dentro}</svg>`;
}

/* Marca das empresas fictícias das missões. */
const LOGOS = {
 varejo:['var(--c2)','<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>'],
 clinica:['var(--c3)','<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>'],
 banco:['var(--c1)','<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>']
};
const logo = id => { const [c,p]=LOGOS[id]||['var(--acc)','<circle cx="12" cy="12" r="6"/>'];
  return `<span class="logo" style="--lc:${c}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></span>`; };

/* App instalável: liga a página ao manifesto e guarda o site no aparelho. */
/* Manifesto, theme-color e ícones ficam estáticos no <head> (sem duplicar).
   Aqui só registramos o service worker, sempre checando versão nova. */
(()=>{ if(!("serviceWorker" in navigator)) return;
  let ultima=0;
  const registrar=()=>navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"})
    .then(r=>{ const agora=Date.now(); if(agora-ultima>3600000){ ultima=agora; return r.update(); } }).catch(()=>{});
  addEventListener("load",registrar);
  document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible") registrar(); });
})();

/* Ajuste da revisão: cor do "acertou no chute". */
(()=>{ const st=document.createElement("style");
  st.textContent=".ver:has(.selo.meio){color:var(--warn)}";
  document.head.appendChild(st); })();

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
