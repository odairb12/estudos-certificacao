{
const KEY = "cdl_estudo_v3", OLD = "cdl_estudo_v2";
const MIN = 6e4, DIA = 864e5;
const INT = [10*MIN, DIA, 3*DIA, 7*DIA, 16*DIA, 35*DIA];
/* Meta, não teto: o ritmo define a meta recomendada do dia. Batida a meta,
   continuar aprendendo é uma escolha explícita, nunca uma parede. */
const SESS = 20;
const RITMOS = {leve:{rot:"Leve",q:5,fc:10}, normal:{rot:"Normal",q:10,fc:20},
  intensivo:{rot:"Intensivo",q:25,fc:50}, livre:{rot:"Livre",q:0,fc:0}};
const ritmo = () => RITMOS[st.cfg.ritmo] || RITMOS.normal;
const metaQ = () => ritmo().q, metaFC = () => ritmo().fc;
/* Bloco de conteúdo novo: o que falta da meta; meta cumprida, outro bloco igual.
   No ritmo livre, blocos fixos de sessão. */
const blocoQ = () => { const m=metaQ(); if(!m) return SESS; const falta=m-metaFeitas(); return falta>0?falta:m; };
const blocoFC = () => { const m=metaFC(); if(!m) return FC_SESS; const falta=m-st.fcDay.n; return falta>0?falta:m; };
const CONF = ["Tenho certeza","Acho que sim","Chutei"];
const APOSTA = [[3,-3],[2,-1],[1,0]];
const PROVAS = {c:{nome:"Completa",n:{1:9,2:9,3:9,4:9,5:9,6:5},min:90}, r:{nome:"Rápida",n:{1:5,2:5,3:5,4:5,5:5,6:3},min:50}};
const $ = id => document.getElementById(id);
const L = ["A","B","C","D","E"];
const hoje = () => { const d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
const ontem = () => { const d=new Date(Date.now()-DIA); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
const diaDe = t => { const d=new Date(t); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
/* Um dia de descanso não quebra a sequência; voltar depois de mais tempo
   recomeça a contagem, mas a melhor sequência fica registrada. */
function tocaSequencia(){ const h=hoje(); if(st.sq.last===h) return;
  const anteontem=diaDe(Date.now()-2*DIA);
  st.sq.n = (st.sq.last===ontem()||st.sq.last===anteontem) ? st.sq.n+1 : 1;
  st.sq.best=Math.max(st.sq.best,st.sq.n); st.sq.last=h; }
const novo = () => ({v:3, idx:0, ans:{}, ord:{}, card:{}, day:{d:"",n:0,cred:0}, tr:null, du:{}, dq:null, pv:null, ph:[], mi:{}, mc:null,
  cfg:{mv:true, ritmo:"normal", prova:"", onb:false, nivel:""}, mo:{c:0,t:0}, pts:0, cal:{0:{c:0,t:0},1:{c:0,t:0},2:{c:0,t:0}}, xp:0, sq:{n:0,best:0,last:""}, fc:{}, fcDay:{d:"",n:0}, fcs:null, backupEm:""});
let st = novo(), tmp = [], zeraArm = false, entArm = false, msg = "", tab = "i", vista = {}, filtro = 0, verTodas = false, relogio = null;
let buscaPares = "", buscaTemas = "", impArm = false, impPendente = null, provaFmt = "c", fcs = null, fcSec = 0;
let salvarBloqueado = false, substituirArm = {chave:"", t:0}, onbSel = {nivel:"", ritmo:"normal"};
/* Começar outra sessão não apaga a que está em andamento sem um segundo toque. */
function podeSubstituir(chave, rotulo){
  const agora=Date.now();
  if(substituirArm.chave===chave && agora-substituirArm.t<15000){ substituirArm={chave:"",t:0}; return true; }
  substituirArm={chave, t:agora};
  msg=`Você tem ${rotulo} em andamento. Toque de novo para substituir, ou continue de onde parou.`;
  anunciar(msg); render(); return false;
}
const dataValida = v => { if(!/^\d{4}-\d{2}-\d{2}$/.test(v||"")) return false;
  const [a,m,d]=v.split("-").map(Number), dt=new Date(a,m-1,d);
  return dt.getFullYear()===a && dt.getMonth()===m-1 && dt.getDate()===d; };
const buscaCasa = (texto, busca) => { const t=normTxt(texto); return normTxt(busca).split(/\s+/).filter(Boolean).every(w=>t.includes(w)); };

const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const ordem = i => { if(!st.ord[i] || st.ord[i].length!==Q[i].o.length) st.ord[i]=shuffle([...Q[i].o.keys()]); return st.ord[i]; };
const certo = (i,o) => o < Q[i].k;
const acertou = (i,sel) => sel.length===Q[i].k && sel.every(x=>certo(i,x));
const intercalar = ids => { const g={}; ids.forEach(i=>(g[Q[i].s]=g[Q[i].s]||[]).push(i)); const out=[], ks=Object.keys(g); let n=0;
  while(out.length<ids.length){ const k=ks[n++%ks.length]; if(g[k].length) out.push(g[k].shift()); } return out; };
const quando = t => { const m=Math.round((t-Date.now())/MIN); if(m<=0) return "agora"; if(m<60) return `em ${m} min`; const h=Math.round(m/60); if(h<24) return `em ${h} h`; return `em ${Math.round(h/24)} dia(s)`; };
const mmss = ms => { const s=Math.max(0,Math.ceil(ms/1000)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; };
const idsOk = a => Array.isArray(a) && a.every(i=>Number.isInteger(i) && Q[i]);
const sinal = n => n>0?`+${n}`:`${n}`;
const normTxt = s => String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const objetoPuro = x => !!x && typeof x==="object" && !Array.isArray(x);
function anunciar(txt){ const e=document.getElementById("anuncio"); if(e){ e.textContent=""; requestAnimationFrame(()=>{ e.textContent=txt; }); } }

/* ---------- Salvar e carregar ---------- */
/* Progresso nunca some em silêncio: se o navegador não deixar salvar, um aviso
   fixo aparece com o caminho para copiar o progresso. Dado corrompido ou de
   versão futura vai para quarentena e bloqueia a sobrescrita até a pessoa decidir. */
function mostrarAvisoSalvar(texto, botoes){
  const e=document.getElementById("avisoSalvar"); if(!e) return;
  e.innerHTML=`<b>${esc(texto)}</b>`+(botoes||[]).map(([id,rot])=>` <button class="btn g sm" id="${id}">${rot}</button>`).join("");
  e.hidden=false;
  const cp=document.getElementById("avisoCopiar");
  if(cp) cp.onclick=async()=>{ try{ await navigator.clipboard.writeText(JSON.stringify(st)); anunciar("Progresso copiado."); }
    catch(err){ msg="Não deu para copiar automaticamente. Em Eu, use «Copiar progresso»."; aba("p"); } };
  const bx=document.getElementById("avisoBaixarQuarentena");
  if(bx) bx.onclick=()=>{ try{ baixarTexto(KEY+"_quarentena", localStorage.getItem(KEY+"_quarentena")||""); }catch(err){} };
  const zn=document.getElementById("avisoComecarZero");
  if(zn) zn.onclick=()=>{ salvarBloqueado=false; st=novo(); vista={}; tmp=[]; fcs=null;
    try{ localStorage.removeItem(KEY); }catch(err){}
    msg="Começando do zero neste aparelho. A cópia em quarentena continua guardada."; salvar(); aba("i"); };
}
function esconderAvisoSalvar(){ const e=document.getElementById("avisoSalvar"); if(e){ e.hidden=true; e.innerHTML=""; } }
function salvar(){
  if(salvarBloqueado) return false;
  try{ localStorage.setItem(KEY, JSON.stringify(st)); esconderAvisoSalvar(); return true; }
  catch(e){ mostrarAvisoSalvar("Não consegui salvar seu progresso neste navegador. Ele pode se perder ao fechar a página.",
    [["avisoCopiar","Copiar meu progresso agora"]]); return false; }
}
function baixarTexto(nome, texto){
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([texto],{type:"application/json"}));
  a.download=nome+".json"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
}
function sanitizarResposta(i, a){
  if(!Q[i] || !objetoPuro(a) || !Array.isArray(a.sel)) return null;
  const sel=[...new Set(a.sel.filter(x=>Number.isInteger(x)&&x>=0&&x<Q[i].o.length))];
  if(!sel.length || sel.length>Q[i].k) return null;
  const conf=[0,1,2].includes(a.conf)?a.conf:null;
  const ok=sel.length===Q[i].k && acertou(i,sel);
  const r={sel, ok, conf, pts:conf===null?0:APOSTA[conf][ok?0:1], pratica:!!a.pratica, rep:!!a.rep};
  if(objetoPuro(a.mv) && Number.isInteger(a.mv.alvo) && a.mv.alvo>=0 && a.mv.alvo<Q[i].o.length && Array.isArray(a.mv.opts) && a.mv.opts.every(x=>Number.isInteger(x)&&x>=0&&x<Q[i].o.length))
    r.mv={alvo:a.mv.alvo, opts:a.mv.opts.slice(0,4), pick:(a.mv.pick===null||a.mv.pick===-1||a.mv.opts.includes(a.mv.pick))?a.mv.pick:null};
  return r;
}
const resultadoOk = o => objetoPuro(o) && idsOk(o.i) && o.i.length && Array.isArray(o.r) && o.r.length===o.i.length && o.r.every(x=>x===0||x===1);
function limpar(s){
  if(!objetoPuro(s)) return null;
  const n = novo(), num = x => Number.isFinite(x), naoNeg = x => Math.max(0, x|0);
  if(Number.isInteger(s.idx) && s.idx>=0 && s.idx<=Q.length) n.idx=s.idx;
  if(num(s.xp)) n.xp=naoNeg(s.xp);
  if(objetoPuro(s.sq)) n.sq={n:naoNeg(s.sq.n), best:naoNeg(s.sq.best), last:typeof s.sq.last==="string"?s.sq.last.slice(0,12):""};
  for(const k in (objetoPuro(s.ans)?s.ans:{})){ const i=+k, r=sanitizarResposta(i,s.ans[k]); if(r) n.ans[i]=r; }
  for(const k in (s.ord||{})){ const i=+k, o=s.ord[k];
    if(Q[i] && Array.isArray(o) && o.length===Q[i].o.length && [...o].sort().every((x,j)=>x===j)) n.ord[i]=o; }
  for(const k in (s.card||{})){ const i=+k, c=s.card[k];
    if(Q[i] && c && num(c.box) && num(c.due)) n.card[i]={box:Math.max(0,Math.min(5,c.box|0)), due:c.due, n:naoNeg(c.n), ch:naoNeg(c.ch), er:naoNeg(c.er)}; }
  if(s.day && typeof s.day.d==="string") n.day={d:s.day.d.slice(0,12), n:naoNeg(s.day.n), cred:Math.min(50,Math.max(0,Number(s.day.cred)||0))};
  if(s.tr && idsOk(s.tr.fila) && s.tr.fila.length){
    const pos=Math.max(0,Math.min(s.tr.fila.length,s.tr.pos|0));
    let cur=null; const qi=s.tr.fila[pos];
    if(pos<s.tr.fila.length){ const r=sanitizarResposta(qi,s.tr.cur); if(r && r.sel.length===Q[qi].k && r.conf!==null) cur=r; }
    n.tr={fila:s.tr.fila, pos, cur, ok:naoNeg(s.tr.ok), ch:naoNeg(s.tr.ch), tot:naoNeg(s.tr.tot), pts:s.tr.pts|0, xp:naoNeg(s.tr.xp), modo:["revisao","novas","fracas","topico"].includes(s.tr.modo)?s.tr.modo:"revisao",
      base:Math.max(1,Math.min(s.tr.fila.length, s.tr.base|0||s.tr.fila.length)), rep:naoNeg(s.tr.rep), encerrado:!!s.tr.encerrado};
    if(cur) n.ans[qi]=cur;
  }
  for(const k in (s.du||{})){ const d=s.du[k]; if(D.some(x=>x.id===k) && objetoPuro(d)) n.du[k]={t:naoNeg(d.t), c:Math.min(naoNeg(d.c),naoNeg(d.t))}; }
  if(objetoPuro(s.dq) && Array.isArray(s.dq.fila) && s.dq.fila.length && s.dq.fila.every(par=>Array.isArray(par)&&D.some(d=>d.id===par[0]&&Number.isInteger(par[1])&&par[1]>=0&&par[1]<d.p.length))){
    const pos=Math.max(0,Math.min(s.dq.fila.length,s.dq.pos|0));
    let cur=null;
    if(pos<s.dq.fila.length && objetoPuro(s.dq.cur) && [0,1].includes(s.dq.cur.pick)){
      const [id,k]=s.dq.fila[pos], d=D.find(x=>x.id===id);
      cur={pick:s.dq.cur.pick, ok:s.dq.cur.pick===d.p[k][1]};
    }
    n.dq={fila:s.dq.fila.map(par=>[par[0],par[1]]), pos, cur, ok:naoNeg(s.dq.ok), tot:naoNeg(s.dq.tot), encerrado:!!s.dq.encerrado};
  }
  if(s.pv && idsOk(s.pv.ids) && s.pv.ids.length && num(s.pv.ini) && num(s.pv.dur) && s.pv.dur>0){
    const sel={}; for(const k in (s.pv.sel||{})){ const i=+k; if(s.pv.ids.includes(i) && Array.isArray(s.pv.sel[k])) sel[i]=s.pv.sel[k].filter(x=>Number.isInteger(x)&&x>=0&&x<Q[i].o.length).slice(0,Q[i].k); }
    const mark={}; for(const k in (s.pv.mark||{})) if(s.pv.ids.includes(+k)) mark[+k]=true;
    const fim=objetoPuro(s.pv.fim)&&num(s.pv.fim.t)&&num(s.pv.fim.ok)&&num(s.pv.fim.pct)
      ? {t:s.pv.fim.t, ok:Math.max(0,Math.min(s.pv.ids.length,s.pv.fim.ok|0)), pct:Math.max(0,Math.min(100,Math.round(s.pv.fim.pct))), sec:Object.fromEntries(Object.entries(objetoPuro(s.pv.fim.sec)?s.pv.fim.sec:{}).filter(([k2,v])=>S[k2]&&Array.isArray(v)&&v.length===2&&v.every(x=>Number.isFinite(x)&&x>=0)).map(([k2,v])=>[k2,[Math.min(v[0]|0,v[1]|0),v[1]|0]])), tempo:num(s.pv.fim.tempo)?s.pv.fim.tempo:0, porTempo:!!s.pv.fim.porTempo} : null;
    n.pv={tipo:s.pv.tipo==="r"?"r":"c", ids:s.pv.ids, sel, mark, pos:Math.max(0,Math.min(s.pv.pos|0, s.pv.ids.length-1)), ini:s.pv.ini, dur:s.pv.dur, fim};
  }
  if(Array.isArray(s.ph)) n.ph=s.ph.filter(h=>objetoPuro(h)&&num(h.pct)&&h.pct>=0&&h.pct<=100&&num(h.t)).map(h=>({t:h.t,tipo:h.tipo==="r"?"r":"c",n:Math.max(0,h.n|0),ok:Math.max(0,h.ok|0),pct:Math.round(h.pct),sec:Object.fromEntries(Object.entries(objetoPuro(h.sec)?h.sec:{}).filter(([k2,v])=>S[k2]&&Array.isArray(v)&&v.length===2&&v.every(x=>Number.isFinite(x)&&x>=0)).map(([k2,v])=>[k2,[Math.min(v[0]|0,v[1]|0),v[1]|0]]))})).slice(-20);
  for(const k in (s.mi||{})){ const m=s.mi[k], mm=M.find(x=>x.id===k);
    if(mm && objetoPuro(m) && Array.isArray(m.resp)){
      const resp=m.resp.slice(0,mm.p.length).map((x,j)=>Number.isInteger(x)&&x>=0&&x<mm.p[j].o.length?x:null);
      const ordValida=Array.isArray(m.ord)&&m.ord.length===mm.p.length&&m.ord.every((o,j)=>Array.isArray(o)&&o.length===mm.p[j].o.length&&[...o].sort((a,b)=>a-b).every((x,y)=>x===y));
      n.mi[k]={pos:Math.max(0,Math.min(m.pos|0, mm.p.length)), resp, ord:ordValida?m.ord:[], fins:Math.max(0,m.fins|0), best:Math.max(0,Math.min(mm.p.length,m.best|0)), vidas:num(m.vidas)?Math.max(0,m.vidas):(mm.vidas||0), falhou:!!m.falhou};
    } }
  if(typeof s.mc==="string" && n.mi[s.mc]) n.mc=s.mc;
  if(s.cfg && typeof s.cfg.mv==="boolean") n.cfg.mv=s.cfg.mv;
  if(s.cfg && RITMOS[s.cfg.ritmo]) n.cfg.ritmo=s.cfg.ritmo;
  if(s.cfg && dataValida(s.cfg.prova)) n.cfg.prova=s.cfg.prova;
  if(s.cfg && typeof s.cfg.onb==="boolean") n.cfg.onb=s.cfg.onb;
  if(s.cfg && ["nunca","ja","explorando"].includes(s.cfg.nivel)) n.cfg.nivel=s.cfg.nivel;
  if(objetoPuro(s.mo)) n.mo={t:naoNeg(s.mo.t), c:Math.min(naoNeg(s.mo.c),naoNeg(s.mo.t))};
  if(num(s.pts)) n.pts=s.pts|0;
  if(objetoPuro(s.cal)) for(const k of [0,1,2]) if(objetoPuro(s.cal[k])) n.cal[k]={t:naoNeg(s.cal[k].t), c:Math.min(naoNeg(s.cal[k].c),naoNeg(s.cal[k].t))};
  for(const k in (objetoPuro(s.fc)?s.fc:{})){ const c=s.fc[k];
    if(FC.some(x=>x.id===k) && objetoPuro(c) && num(c.box) && num(c.due)) n.fc[k]={box:Math.max(0,Math.min(5,c.box|0)), due:c.due, n:naoNeg(c.n)}; }
  if(objetoPuro(s.fcDay) && typeof s.fcDay.d==="string") n.fcDay={d:s.fcDay.d.slice(0,12), n:naoNeg(s.fcDay.n)};
  if(objetoPuro(s.fcs) && Array.isArray(s.fcs.fila) && s.fcs.fila.length && s.fcs.fila.every(id=>FC.some(c=>c.id===id)))
    n.fcs={fila:s.fcs.fila.slice(0,200), pos:Math.max(0,Math.min(s.fcs.fila.length,s.fcs.pos|0)), virado:!!s.fcs.virado,
      ok:naoNeg(s.fcs.ok), tot:naoNeg(s.fcs.tot), modo:["revisao","novos","fracos"].includes(s.fcs.modo)?s.fcs.modo:"revisao", encerrado:!!s.fcs.encerrado,
      primeiros:objetoPuro(s.fcs.primeiros)?Object.fromEntries(Object.entries(s.fcs.primeiros).filter(([k,v])=>FC.some(c=>c.id===k)&&[0,1,2].includes(v))):{}};
  if(typeof s.backupEm==="string" && dataValida(s.backupEm)) n.backupEm=s.backupEm;
  return n;
}
/* Importação é mais estrita que a leitura local: exige o formato que o próprio site copia. */
function validarImportacao(s){
  if(!objetoPuro(s)) return null;
  if(![2,3].includes(s.v)) return null;
  if(!objetoPuro(s.ans)||!objetoPuro(s.card)||!objetoPuro(s.day)||!objetoPuro(s.cfg)) return null;
  if(!Number.isFinite(s.pts)) return null;
  return limpar(s);
}
const temProgresso = x => Object.keys(x.ans).length>0 || Object.keys(x.card).length>0 || x.pts!==0 || x.ph.length>0 || Object.keys(x.fc).length>0 || Object.values(x.mi).some(m=>m.fins>0||m.pos>0);
function carregar(){
  let bruto=null;
  try{ bruto=localStorage.getItem(KEY); }catch(e){}
  if(bruto){
    let obj=null, quebrou=false;
    try{ obj=JSON.parse(bruto); }catch(e){ quebrou=true; }
    if(!quebrou && objetoPuro(obj) && obj.v===3){ const v3=limpar(obj); if(v3) return v3; quebrou=true; }
    else if(!quebrou && objetoPuro(obj) && Number.isFinite(obj.v) && obj.v>3){
      try{ if(!localStorage.getItem(KEY+"_quarentena")) localStorage.setItem(KEY+"_quarentena", bruto); }catch(e){}
      salvarBloqueado=true;
      msg="Encontrei um progresso de uma versão mais nova do site. Guardei uma cópia em quarentena e não vou sobrescrevê-lo.";
      return null;
    }
    else if(!quebrou && !objetoPuro(obj)) quebrou=true;
    if(quebrou){
      try{ if(!localStorage.getItem(KEY+"_quarentena")) localStorage.setItem(KEY+"_quarentena", bruto); }catch(e){}
      salvarBloqueado=true;
      msg="O progresso guardado neste navegador está ilegível. Guardei uma cópia em quarentena e não vou sobrescrevê-lo sem você decidir.";
      return null;
    }
  }
  try{ const v2=JSON.parse(localStorage.getItem(OLD)||"null");
    if(!objetoPuro(v2) || ![undefined,2].includes(v2.v)) return null;
    const n=limpar(v2); if(!n) return null;
    for(const i in n.ans){ const ok=n.ans[i].ok; n.card[i]={box:ok?1:0, due:Date.now()+(ok?DIA:0), n:1, ch:0, er:ok?0:1}; }
    msg="Trouxe as respostas da versão anterior para a revisão espaçada."; return n; }catch(e){ return null; }
}

/* ---------- Registro de respostas e apostas ---------- */
function diaNovo(){ if(st.day.d!==hoje()) st.day={d:hoje(), n:0, cred:0}; }
/* Revisão e prova também contam para a meta do dia, com crédito parcial:
   estudar de outro jeito não é estudar menos. */
const metaFeitas = () => { diaNovo(); return st.day.n + Math.floor(st.day.cred||0); };
function creditarMeta(v){ diaNovo(); st.day.cred=Math.min(50,(st.day.cred||0)+v); }
/* Só a primeira vez e a revisão vencida movem o espaçamento. Prática
   (antecipar, refazer, treinar por tópico) vale XP reduzido e não empurra o
   vencimento; erro ou chute na prática antecipa a revisão. */
function cartao(i, ok, conf){
  const now=Date.now(), existente=st.card[i];
  const pratica=!!existente && existente.due>now;
  const c=existente||{box:0,due:0,n:0,ch:0,er:0};
  c.n++;
  if(pratica){
    if(!ok){ c.er++; c.due=Math.min(c.due, now+INT[0]); }
    else if(conf===2){ c.ch++; c.due=Math.min(c.due, now+INT[0]); }
  }
  else if(!ok){ c.box=0; c.er++; c.due=now+INT[0]; }
  else if(conf===2){ c.ch++; c.box=Math.min(c.box,1); c.due=now+INT[0]; }
  else { c.box=Math.min(5, c.box+(conf===0?2:1)); c.due=now+INT[c.box]; }
  st.card[i]=c;
  return pratica;
}
function registrar(i, sel, conf, opcoes){
  const repetida = !!(opcoes && opcoes.repetida);
  const ok = acertou(i,sel);
  const pts = repetida ? 0 : APOSTA[conf][ok?0:1];
  const nova = !st.card[i];
  const pratica = !!st.card[i] && st.card[i].due>Date.now();
  const xpGanho = ok ? (pratica?5:10) : 0;
  const a = {sel:[...sel], ok, conf, pts, pratica, rep:repetida};
  if(!repetida){ st.pts += pts; st.cal[conf].t++; if(ok) st.cal[conf].c++; }
  st.xp += xpGanho; tocaSequencia();
  if(nova && !repetida){ diaNovo(); st.day.n++; }
  else if(!nova && !pratica && !repetida) creditarMeta(0.5);
  /* O desafio do motivo só entra depois das primeiras questões: quem está
     começando recebe a explicação primeiro, sem uma segunda tarefa no erro. */
  if(st.cfg.mv && Object.keys(st.card).length>=5 && (!ok || conf===2)){
    const erradas=[...Q[i].o.keys()].filter(o=>!certo(i,o));
    const alvo = sel.find(o=>!certo(i,o)) ?? erradas[Math.floor(Math.random()*erradas.length)];
    const outras = shuffle(erradas.filter(o=>o!==alvo)).slice(0,2);
    a.mv = {alvo, opts:shuffle([alvo,...outras]), pick:null};
  }
  /* Repetição logo após a explicação não apaga o erro original nem o ponto cego. */
  if(!(repetida && st.ans[i])) st.ans[i]=a;
  cartao(i, ok, conf);
  anunciar(ok?`Resposta certa. Mais ${xpGanho} XP.`:"Resposta errada.");
  return a;
}

/* ---------- Questão (treino e lista) ---------- */
function questaoHTML(i, a, sel){ return `<div class="qz s${Q[i].s}">`+questaoHTML0(i,a,sel)+`</div>`; }
function questaoHTML0(i, a, sel){
  const q=Q[i], ord=ordem(i), ms=q.k===2;
  const desafio = a && a.mv && a.mv.pick===null;
  let h=`${ms?`<div class="meta"><span class="chip y">Escolha DUAS</span></div>`:""}<div class="q">${q.q}</div>`;
  const outras=[];
  ord.forEach((o,pos)=>{
    const [txt]=q.o[o], c=certo(i,o), s=sel.includes(o);
    let cls="op"; if(a){ if(c) cls+=" ok"; else if(s) cls+=" no"; } else if(s) cls+=" sel";
    h+=`<button class="${cls}" data-o="${o}" aria-pressed="${sel.includes(o)}" ${a?"disabled":""}><b>${L[pos]}</b><span>${txt}</span></button>`;
    if(a && !desafio){ if(c||s) h+=explicacao(i,o,c,s); else outras.push([o,pos]); }
  });
  if(!a){
    if(sel.length===q.k) h+=`<p class="pq">Qual a sua confiança?</p><div class="cf">${CONF.map((t,c)=>`<button class="btn" data-c="${c}"><span>${t}</span></button>`).join("")}</div>${Object.keys(st.ans).length<3?`<p class="note">Sua confiança decide quando a questão volta: chute e erro voltam logo, certeza certa volta em dias. Não é nota.</p>`:""}`;
    else h+=`<p class="note">${ms?`Marque duas alternativas (${sel.length}/2) e depois diga sua confiança.`:"Escolha uma alternativa e depois diga sua confiança."}</p>`;
    return h;
  }
  const t = a.pratica ? (a.ok&&a.conf!==2 ? "Acertou na prática: a revisão continua na data marcada."
                        : a.ok ? "Acertou no chute na prática: a revisão foi antecipada."
                        : "Errou na prática: a revisão foi antecipada.")
                 : a.ok ? (a.conf===2?"Acertou no chute: a questão volta logo.":a.conf===0?"Acertou com segurança.":"Acertou. Volta em alguns dias.")
                 : (a.conf===0?"Errou com certeza: sinal de conceito trocado.":"Errou. A questão volta daqui a pouco.");
  h+=`<div class="ver ${a.ok&&a.conf!==2?"ok":"no"}">${selo(a.ok,a.conf)}<span>${t}</span></div>`;
  if(!a.ok && !desafio){ const g=termoNoGlossario(i);
    h+=`<div class="row" style="margin-top:4px"><button class="btn g sm" data-gloss="${esc(g)}" data-sec="${Q[i].s}">Ver ${g?`«${esc(g)}»`:`os termos da Seção ${Q[i].s}`} no glossário</button></div>`; }
  if(desafio){
    const al=Q[i].o[a.mv.alvo][0];
    h+=`<div class="mv"><p class="pq">Por que «${al}» não serve aqui?</p>
      ${a.mv.opts.map((o,k)=>`<button class="op" data-m="${o}"><b>${k+1}</b><span>${Q[i].o[o][1]}</span></button>`).join("")}
      <div class="row" style="margin-top:4px"><span class="note">Depois aparecem as explicações.</span><button class="btn g sm" data-m="-1">Pular</button></div></div>`;
    return h;
  }
  if(a.mv && a.mv.pick!==null && a.mv.pick!==-1) h+=`<p class="note">${a.mv.pick===a.mv.alvo?"Motivo certo.":"Motivo errado: a explicação que você escolheu é de outra alternativa."}</p>`;
  if(outras.length) h+=`<details class="outras"><summary>Ver ${outras.length===1?"a outra alternativa":`as outras ${outras.length} alternativas`}</summary>${outras.map(([o,pos])=>`<p class="outra-t"><b>${L[pos]}</b> ${q.o[o][0]}</p>`+explicacao(i,o,false,false)).join("")}</details>`;
  return h;
}
function ligarQuestao(i, commit, a){
  const q=Q[i], raiz=".view:not(.hide) ";
  document.querySelectorAll(raiz+"[data-o]").forEach(b=>b.onclick=()=>{
    const o=+b.dataset.o;
    if(q.k===2) tmp = tmp.includes(o) ? tmp.filter(x=>x!==o) : (tmp.length<2?[...tmp,o]:tmp);
    else tmp=[o];
    anunciar(tmp.length+" de "+q.k+" alternativa(s) selecionada(s).");
    render();
  });
  document.querySelectorAll(raiz+"[data-c]").forEach(b=>b.onclick=()=>commit(+b.dataset.c));
  document.querySelectorAll(raiz+"[data-gloss]").forEach(b=>b.onclick=()=>{ const termo=b.dataset.gloss; filtro=termo?0:+b.dataset.sec;
    aba("g"); const inp=$("busca"); if(inp){ inp.value=termo; glossario(); } window.scrollTo(0,0); });
  document.querySelectorAll(raiz+"[data-m]").forEach(b=>b.onclick=()=>{
    const m=+b.dataset.m; a.mv.pick=m;
    if(m!==-1){ st.mo.t++; if(m===a.mv.alvo) st.mo.c++; }
    salvar(); render();
  });
}
const aguardandoMotivo = a => a && a.mv && a.mv.pick===null;

/* ---------- Treino do dia ---------- */
/* Vencidas mais críticas primeiro: caixa menor (mais fraca) e maior atraso. */
function pendentes(){ const now=Date.now(); return Object.keys(st.card).map(Number).filter(i=>st.card[i].due<=now)
  .sort((a,b)=>st.card[a].box-st.card[b].box || st.card[a].due-st.card[b].due); }
const sessaoAtiva = () => st.tr && !st.tr.encerrado && st.tr.pos<st.tr.fila.length;
/* Filas separadas: revisão vencida nunca disputa vaga com conteúdo novo. */
function iniciarTreino(modo, ids, limite){
  diaNovo();
  if(sessaoAtiva() && (st.tr.pos>0 || st.tr.cur) &&
     !podeSubstituir("treino",`um treino (${Math.min(st.tr.pos+1,st.tr.fila.length)} de ${st.tr.fila.length})`)) return false;
  let fila;
  const cap = limite||SESS;
  if(ids){ modo="topico"; const now=Date.now();
    /* Tópico: vencidas, depois fracas, depois não vistas; dominadas por último. */
    const peso=i=>{ const c=st.card[i]; if(!c) return 2; if(c.due<=now) return 0; return c.box<3?1:3; };
    fila=[...ids].sort((a,b)=>peso(a)-peso(b) || (st.card[a]?.box??9)-(st.card[b]?.box??9)).slice(0,cap); }
  else if(modo==="novas"){
    const naoVistas=Q.map((_,i)=>i).filter(i=>!st.card[i]);
    /* Quem declarou que nunca estudou começa pela Seção 1, em ordem;
       depois das primeiras, as novas se intercalam entre as seções. */
    const sequencial = st.cfg.nivel==="nunca" && Object.keys(st.card).length<10;
    fila=(sequencial?naoVistas:intercalar(shuffle(naoVistas))).slice(0,limite||blocoQ());
  }
  else if(modo==="fracas") fila=intercalar(Object.keys(st.card).map(Number).sort((a,b)=>st.card[a].box-st.card[b].box||st.card[a].due-st.card[b].due).slice(0,10));
  else { modo="revisao"; fila=pendentes().slice(0,cap); }
  if(!fila.length){ msg="Nada para treinar aqui agora."; render(); return false; }
  st.tr={fila, pos:0, cur:null, ok:0, ch:0, tot:0, pts:0, xp:0, modo, base:fila.length, rep:0, encerrado:false};
  tmp=[]; msg=""; salvar(); render(); return true;
}
function treino(){
  diaNovo();
  const el=$("vt"), tr=st.tr;
  if(!tr || tr.pos>=tr.fila.length){
    diaNovo();
    const dev=pendentes().length, naoVistas=Q.filter((_,i)=>!st.card[i]).length;
    const meta=metaQ(), feitas=metaFeitas(), metaOk=meta>0&&feitas>=meta;
    const prox=Object.values(st.card).filter(c=>c.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
    const vistas=Q.length-naoVistas;
    let h=`<div class="card">`;
    h+= tr && tr.tot ? (tr.encerrado
      ? `<h2>Treino encerrado</h2><p>Você parou em ${tr.tot} de ${tr.base||tr.fila.length} questões. ${tr.ok+tr.ch} acertos, <b>+${tr.xp||0} XP</b>. Retomar depois é normal.</p>`
      : `<h2>Treino concluído</h2><p>${tr.tot} respostas, ${tr.ok+tr.ch} acertos. <b>+${tr.xp||0} XP</b> nesta sessão.</p>`) : `<h2>Treino de hoje</h2>`;
    if(dev>SESS) h+=`<p><b>${dev} revisões vencidas</b> ≈ ${Math.ceil(dev/SESS)} sessões de ${SESS}. Hoje, as ${SESS} mais críticas; o resto entra nos próximos dias, sem culpa e sem perder o espaçamento.</p>`;
    h+=`<p class="note">${dev} ${dev===1?"revisão vencida":"revisões vencidas"} · ${naoVistas} ${naoVistas===1?"questão não vista":"questões não vistas"}${meta?` · meta de ${meta} hoje (${Math.min(feitas,meta)} de ${meta}${st.day.cred?`, com crédito de revisão`:""})`:" · ritmo livre, sem meta"}</p>`;
    if(metaOk && naoVistas) h+=`<p><b>Meta de hoje cumprida.</b> Quer continuar aprendendo?</p>`;
    else if(!dev && !naoVistas) h+=`<p>Você já viu todas as questões.${prox?` A próxima revisão vence ${quando(prox.due)}.`:""}</p>`;
    else if(!dev && prox && metaOk) h+=`<p class="note">A próxima revisão vence ${quando(prox.due)}.</p>`;
    if(feitas>=40) h+=`<p class="note">Você já fez ${feitas} questões novas hoje. Pausa também consolida; continuar é escolha sua.</p>`;
    const botoes=[];
    if(dev) botoes.push(`<button class="btn" id="iniRev">Revisar vencidas${dev>SESS?` (${SESS} mais críticas)`:""}</button>`);
    if(dev>10) botoes.push(`<button class="btn g" id="iniRev10">Sessão curta (10)</button>`);
    if(dev>5 && dev<=10) botoes.push(`<button class="btn g" id="iniRev5">Sessão curta (5)</button>`);
    if(naoVistas) botoes.push(`<button class="btn${dev?" g":""}" id="iniNovas">${metaOk?`Continuar aprendendo (+${Math.min(blocoQ(),naoVistas)} novas)`:meta?`Aprender questões novas (faltam ${Math.min(meta-feitas,naoVistas)} da meta)`:"Aprender questões novas"}</button>`);
    if(vistas) botoes.push(`<button class="btn g" id="iniFracas">Reforçar as mais fracas</button>`);
    botoes.push(`<button class="btn g" id="iniProva">Simular a prova</button>`);
    h+=`<div class="row">${botoes.join("")}</div>`;
    h+=`<details class="como"><summary>Como funciona</summary><p class="note">A meta do dia é uma recomendação, não um teto: batida a meta, você pode continuar aprendendo em blocos. Revisões vencidas têm fila própria e nunca tiram lugar do conteúdo novo. Antes de confirmar, você diz sua confiança. Errou ou chutou: a questão volta na mesma sessão. Acertou com certeza: volta em 3 dias, depois 16 e 35. Acertou com «acho que sim»: volta em 1, 3, 7, 16 e 35 dias. Refazer antes do vencimento é prática: vale 5 XP em vez de 10 e não empurra a revisão; errar na prática antecipa a revisão. O ritmo fica em Eu, nas opções do treino.</p></details>`;
    el.innerHTML=h+(msg?`<p class="note" role="status">${msg}</p>`:"")+`</div>`;
    const liga=(id,f)=>{ const e=$(id); if(e) e.onclick=f; };
    liga("iniRev",()=>iniciarTreino("revisao"));
    liga("iniRev10",()=>iniciarTreino("revisao",null,10));
    liga("iniRev5",()=>iniciarTreino("revisao",null,5));
    liga("iniNovas",()=>iniciarTreino("novas"));
    liga("iniFracas",()=>iniciarTreino("fracas"));
    liga("iniProva",()=>{ msg=""; aba("x"); window.scrollTo(0,0); });
    return;
  }
  const i=tr.fila[tr.pos], a=tr.cur;
  const reps=tr.fila.length-(tr.base||tr.fila.length);
  el.innerHTML=`<div class="card">${msg?`<p class="note" role="status">${esc(msg)}</p>`:""}<div class="qtopo"><span class="note">${Math.min(tr.pos+1,tr.base||tr.fila.length)} de ${tr.base||tr.fila.length}${reps>0?` · +${reps} ${reps===1?"repetição":"repetições"} (não contam na meta)`:""} · ${esc(T[i])}</span><span><button class="btn g sm" id="pausaTr">Pausar</button> <button class="btn g sm" id="fimTr">Encerrar</button></span></div>
    <div class="bar story" style="--n:${tr.fila.length}"><i style="width:${Math.round(tr.pos/tr.fila.length*100)}%"></i></div>
    ${questaoHTML(i,a,a?a.sel:tmp)}
    ${a&&!aguardandoMotivo(a)?`<div class="row"><span></span><button class="btn" id="proxTr">Próxima →</button></div>`:""}</div>`;
  ligarQuestao(i, conf=>{
    if(tr.cur) return;
    const xpAntes=st.xp;
    const repetida=tr.fila.slice(0,tr.pos).includes(i);
    const r=registrar(i,tmp,conf,{repetida}); tr.cur=r; if(!repetida) tr.tot++; tr.pts=(tr.pts||0)+r.pts; tr.xp=(tr.xp||0)+(st.xp-xpAntes);
    if(!repetida && r.ok && conf!==2) tr.ok++;
    if(!repetida && r.ok && conf===2) tr.ch++;
    if(!r.ok || conf===2){ const depois=tr.fila.slice(tr.pos+1).filter(x=>x===i).length;
      if(depois<2){ tr.fila.splice(Math.min(tr.pos+4,tr.fila.length),0,i); tr.rep=(tr.rep||0)+1; } }
    tmp=[]; salvar(); render();
  }, a);
  const p=$("proxTr"); if(p) p.onclick=()=>{ tr.pos++; tr.cur=null; tmp=[];
    /* Embaralha só quando a repetição aparece, nunca a questão que ainda está na tela. */
    const j=tr.fila[tr.pos]; if(j!==undefined && tr.fila.slice(0,tr.pos).includes(j)) st.ord[j]=shuffle([...Q[j].o.keys()]);
    salvar(); render(); window.scrollTo(0,0); };
  $("pausaTr").onclick=()=>{ tmp=[]; msg="Treino pausado. Continue de onde parou quando voltar."; salvar(); aba("i"); window.scrollTo(0,0); };
  $("fimTr").onclick=()=>{ const b=$("fimTr");
    if(b.dataset.arm!=="1"){ b.dataset.arm="1"; b.textContent="Encerrar mesmo?"; return; }
    tr.encerrado=true; tr.pos=tr.fila.length; tr.cur=null; tmp=[]; salvar(); render(); };
}

/* ---------- Modo prova ---------- */
function iniciarProva(tipo){
  if(st.pv && !st.pv.fim && !podeSubstituir("prova","uma prova")) return;
  const P=PROVAS[tipo]; let ids=[];
  for(const s in P.n) ids=ids.concat(shuffle(Q.map((_,i)=>i).filter(i=>Q[i].s==+s)).slice(0,P.n[s]));
  ids=shuffle(ids); ids.forEach(i=>{ st.ord[i]=shuffle([...Q[i].o.keys()]); });
  st.pv={tipo, ids, sel:{}, mark:{}, pos:0, ini:Date.now(), dur:P.min*MIN, fim:null};
  entArm=false; verTodas=false; salvar(); render();
}
function entregar(porTempo){
  const pv=st.pv; if(!pv || pv.fim) return;
  const sec={}; let ok=0;
  pv.ids.forEach(i=>{ const s=Q[i].s, sel=pv.sel[i]||[], c=acertou(i,sel); sec[s]=sec[s]||[0,0]; sec[s][1]++;
    if(c){ sec[s][0]++; ok++;
      /* Acerto na prova conta: questão nunca vista entra na revisão espaçada
         com caixa inicial e vencimento próximo, sem fingir domínio. */
      if(!st.card[i]){ st.card[i]={box:1,due:Date.now()+DIA,n:1,ch:0,er:0}; creditarMeta(0.5); }
      if(sel.length===Q[i].k && !st.ans[i]) st.ans[i]={sel:[...sel],ok:true,conf:null,pts:0,pratica:false,rep:false};
    }
    /* Em branco conta na nota, mas não vira revisão: a questão não foi tentada. */
    else if(sel.length){ const k=st.card[i]||{box:0,due:0,n:0,ch:0,er:0}; k.box=0; k.due=Date.now(); k.er++; k.n++; st.card[i]=k; } });
  tocaSequencia();
  const pct=Math.round(ok/pv.ids.length*100);
  pv.fim={t:Date.now(), ok, pct, sec, tempo:Math.min(Date.now()-pv.ini, pv.dur), porTempo:!!porTempo}; anunciar(`Prova entregue. ${ok} de ${pv.ids.length} certas, ${pct} por cento.`);
  st.ph.push({t:Date.now(), tipo:pv.tipo, n:pv.ids.length, ok, pct, sec}); st.ph=st.ph.slice(-20);
  entArm=false; salvar(); render(); window.scrollTo(0,0);
}
function prova(){
  const el=$("vx"), pv=st.pv;
  clearInterval(relogio);
  if(!pv){
    const hist=st.ph.slice(-5).reverse(), dg=dominioGeral(), fmt=PROVAS[provaFmt]?provaFmt:"c";
    const secs=secaoStats(), fraca=secs.slice().sort((x,y)=>x.pct-y.pct)[0];
    el.innerHTML=`<div class="card"><h2>Prova</h2><p class="note">Simulado no formato do exame. Faça quando quiser.</p>
      <div class="prontidao"><span>Domínio geral</span><b>${dg}%</b></div><div class="tr"><i style="width:${dg}%"></i></div>
      <p class="note">${dg<100&&fraca&&Object.keys(st.card).length>=20?`Ponto mais fraco: ${esc(fraca.n)}. `:""}Isso não bloqueia a prova; serve para você saber o que esperar.</p>
      <fieldset class="fmts"><legend class="pq">Formato</legend>${Object.entries(PROVAS).map(([k,P])=>`<label class="fmt-op"><input type="radio" name="fmtPv" value="${k}" ${k===fmt?"checked":""}><span><b>${P.nome}</b><small>${Object.values(P.n).reduce((x,y)=>x+y,0)} questões · ${P.min} min${k==="c"?" · pesos do exame":" · para sentir o formato"}</small></span></label>`).join("")}</fieldset>
      <ul class="regras"><li>Sem gabarito até entregar</li><li>Dá para marcar questões e revisar antes de entregar</li><li>O que você errar entra no seu treino depois, e os acertos contam na revisão; em branco não entra</li><li><b>O relógio continua se você fechar o app; não há pausa.</b> Escolha um momento sem interrupção.</li><li>O Google não divulga nota de corte</li></ul>
      ${fmt==="c"&&dg<40?`<p class="note">Com o domínio atual, a prova rápida costuma render mais: sente o formato em ${PROVAS.r.min} min e sobra tempo para treinar as erradas. A completa continua liberada.</p>`:""}
      <div class="row"><button class="btn" data-pv="${fmt}">Começar prova ${PROVAS[fmt].nome.toLowerCase()}</button></div>
      ${hist.length?`<h3>Últimas provas</h3>${hist.map(h=>`<p>${new Date(h.t).toLocaleDateString("pt-BR")} · ${PROVAS[h.tipo]?PROVAS[h.tipo].nome:""}: <b>${h.pct}%</b> (${h.ok} de ${h.n})</p>`).join("")}`:`<p class="note">Nenhuma prova feita ainda.</p>`}</div>`;
    el.querySelectorAll("[name=fmtPv]").forEach(r=>r.onchange=()=>{ provaFmt=r.value; render(); });
    el.querySelectorAll("[data-pv]").forEach(b=>b.onclick=()=>iniciarProva(b.dataset.pv));
    return;
  }
  if(pv.fim) return resultadoProva(el, pv);
  const resta=pv.dur-(Date.now()-pv.ini);
  if(resta<=0) return entregar(true);
  const i=pv.ids[pv.pos], q=Q[i], sel=pv.sel[i]||[], ms=q.k===2;
  const resp=pv.ids.filter(j=>(pv.sel[j]||[]).length===Q[j].k).length;
  el.innerHTML=`<div class="card">
    <div class="row" style="margin:0 0 6px"><span class="note">Questão ${pv.pos+1} de ${pv.ids.length} · ${resp} respondidas</span><span class="tempo" id="tempo" role="timer" aria-label="Tempo restante da prova">${mmss(resta)}</span></div>
    <div class="bar"><i style="width:${Math.round(resp/pv.ids.length*100)}%"></i></div>
    <details><summary>Ver todas as questões da prova</summary><div class="grid">${pv.ids.map((j,k)=>`<button data-k="${k}" class="${(pv.sel[j]||[]).length===Q[j].k?"fe":""} ${pv.mark[j]?"mk":""} ${k===pv.pos?"cur":""}" aria-label="Questão ${k+1}">${k+1}</button>`).join("")}</div><p class="note"><span class="lg y"></span>respondida <span class="lg m"></span>marcada para revisar</p></details>
    <div class="meta"><span class="chip">${ms?"Escolha DUAS":"Escolha UMA"}</span></div>
    <div class="q">${q.q}</div>
    ${ordem(i).map((o,pos)=>`<button class="op ${sel.includes(o)?"sel":""}" data-po="${o}" aria-pressed="${sel.includes(o)}"><b>${L[pos]}</b><span>${q.o[o][0]}</span></button>`).join("")}
    <div class="row">
      <button class="btn g" id="pAnt" ${pv.pos===0?"disabled":""}>← Anterior</button>
      <button class="btn g ${pv.mark[i]?"mkb":""}" id="pMark">${pv.mark[i]?"Marcada para revisar":"Marcar para revisar"}</button>
      <button class="btn" id="pProx" ${pv.pos===pv.ids.length-1?"disabled":""}>Próxima →</button>
    </div></div>
    <div class="card"><div class="row" style="margin-top:0"><span class="note">${pv.ids.length-resp} sem resposta · ${Object.keys(pv.mark).length} marcadas</span>
      <button class="btn ${entArm?"w":""}" id="pEnt">${entArm?`Entregar mesmo assim? ${pv.ids.length-resp} sem resposta, ${Object.keys(pv.mark).length} marcadas`:"Entregar prova"}</button>
      <button class="btn g sm" id="pAband">Abandonar</button></div></div>`;
  el.querySelectorAll("[data-po]").forEach(b=>b.onclick=()=>{ const o=+b.dataset.po; let s=pv.sel[i]||[];
    if(ms) s = s.includes(o)? s.filter(x=>x!==o) : (s.length<2?[...s,o]:s); else s=[o];
    pv.sel[i]=s; entArm=false; salvar(); render(); });
  el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{ pv.pos=+b.dataset.k; entArm=false; salvar(); render(); });
  $("pAnt").onclick=()=>{ pv.pos--; entArm=false; salvar(); render(); window.scrollTo(0,0); };
  $("pProx").onclick=()=>{ pv.pos++; entArm=false; salvar(); render(); window.scrollTo(0,0); };
  $("pMark").onclick=()=>{ if(pv.mark[i]) delete pv.mark[i]; else pv.mark[i]=true; salvar(); render(); };
  $("pEnt").onclick=()=>{ if(!entArm){ entArm=true; render(); return; } entregar(false); };
  $("pAband").onclick=()=>{ const b=$("pAband"); if(b.dataset.arm!=="1"){ b.dataset.arm="1"; b.textContent="Toque de novo para abandonar sem nota"; b.classList.add("w"); return; } st.pv=null; salvar(); render(); };
  let avisou5=false;
  relogio=setInterval(()=>{ const r=pv.dur-(Date.now()-pv.ini); const e=$("tempo"); if(e) e.textContent=mmss(r);
    if(r<=5*MIN && r>0 && !avisou5){ avisou5=true; anunciar("Faltam 5 minutos de prova."); }
    if(r<=0){ clearInterval(relogio); entregar(true); } },1000);
}
function termoDe(i,o){ const n=typeof TQ!=="undefined"&&TQ[i]?TQ[i][o]:0; return n&&TD[n]?[n,TD[n]]:null; }
/* Entrada do glossário ligada à resposta certa; vazio quando nenhuma existe. */
function termoNoGlossario(i){
  const limpo=t=>normTxt(t).replace(/\s*\(.*?\)/g,"").trim(), lista=termosGlossario();
  const certos=[...Array(Q[i].k).keys()].map(o=>termoDe(i,o)).filter(Boolean).map(t=>limpo(t[0]));
  for(const casa of [(g,c)=>[g[0],...(g[4]||[])].map(limpo).includes(c), (g,c)=>buscaCasa(g[0],c), (g,c)=>buscaCasa(g[0]+" "+g[2],c)])
    for(const c of certos){ const g=lista.find(g=>casa(g,c)); if(g) return g[0]; }
  return "";
}
const palavras = t => new Set(normTxt(t).replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>3));
/* "O que é" e "Nesta questão" muitas vezes dizem o mesmo: mostra só o segundo quando metade das palavras se repete. */
const repete = (x,y) => { const a=palavras(x), b=palavras(y); if(!a.size||!b.size) return false; let n=0; a.forEach(w=>{ if(b.has(w)) n++; }); return n/Math.min(a.size,b.size)>=0.5; };
function explicacao(i,o,c,s){
  const t=termoDe(i,o), alt=Q[i].o[o][0], aqui=Q[i].o[o][1];
  const mesmo=t&&normTxt(alt).includes(normTxt(t[0]).replace(/\s*\(.*?\)/g,""));
  const oque=t&&!repete(t[1],aqui);
  return `<div class="ex ${c?"ok":(s?"no":"")}"><strong>${c?"Resposta certa.":"Não é esta."}</strong>`+
    (oque?`<p class="oque"><b>O que é${mesmo?"":` (${esc(t[0])})`}:</b> ${esc(t[1])}</p>`:"")+
    `<p class="aqui">${oque?"<b>Nesta questão:</b> ":""}${aqui}</p></div>`;
}
function revisaoHTML(i, sel, rotulo){
  const ok=acertou(i,sel);
  return `<div class="card"><div class="meta"><span class="chip ${ok?"":"y"}">${rotulo||(ok?"Certa":"Errada")}</span><span class="chip">${T[i]}</span></div><div class="q">${Q[i].q}</div>
    ${ordem(i).map((o,pos)=>{ const c=certo(i,o), s=sel.includes(o); return `<div class="op ${c?"ok":(s?"no":"")}"><b>${L[pos]}</b><span>${Q[i].o[o][0]}</span></div>${explicacao(i,o,c,s)}`; }).join("")}
    ${sel.length?"":`<p class="note">Sem resposta.</p>`}</div>`;
}
function resultadoProva(el, pv){
  const f=pv.fim, err=pv.ids.filter(i=>!acertou(i,pv.sel[i]||[]));
  const lista=verTodas?pv.ids:err;
  let h=`<div class="card"><h2>Resultado da prova ${PROVAS[pv.tipo].nome.toLowerCase()}</h2>
    ${f.porTempo?`<p class="note">O tempo acabou e a prova foi entregue automaticamente.</p>`:""}
    <div class="big"><span>${f.pct}%</span></div><p>${f.ok} de ${pv.ids.length} certas em ${mmss(f.tempo)} min.</p>`;
  for(const s in S){ const v=f.sec[s]; if(!v) continue; const p=Math.round(v[0]/v[1]*100);
    h+=`<div class="rs"><span>Seção ${s}: ${S[s]}</span><span>${v[0]}/${v[1]}</span><div class="tr"><i style="width:${p}%"></i></div></div>`; }
  const fracaSec=Object.entries(f.sec).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];
  const anterior=st.ph.filter(h2=>h2.tipo===pv.tipo && h2.t<f.t).slice(-1)[0];
  const branco=err.filter(i=>!(pv.sel[i]||[]).length).length, erradas=err.length-branco;
  h+=`<p class="note">${erradas?`${erradas} ${erradas===1?"errada foi":"erradas foram"}`:"Nenhuma errada foi"} para a fila do Treino do dia.${branco?` ${branco} sem resposta ${branco===1?"conta":"contam"} como erro na nota, mas não ${branco===1?"entra":"entram"} na revisão.`:""} Os acertos contam na revisão espaçada.</p>
    ${fracaSec?`<p>Próximo bloco sugerido: <b>Seção ${fracaSec[0]}: ${esc(S[fracaSec[0]])}</b> (${fracaSec[1][0]} de ${fracaSec[1][1]}).${anterior?` Na prova ${PROVAS[pv.tipo].nome.toLowerCase()} anterior foram ${anterior.pct}%; agora, ${f.pct}%.`:""} Sem nota de corte divulgada, prontidão é tendência e seção fraca subindo, não um número único.</p>`:""}
    <div class="row">${err.length?`<button class="btn" id="treinaErr">Treinar as erradas agora</button>`:""}<button class="btn g" id="novaPv">Nova prova</button><button class="btn g" id="verT">${verTodas?"Mostrar só as erradas":"Mostrar todas as questões"}</button></div></div>`;
  h+=lista.map(i=>revisaoHTML(i, pv.sel[i]||[])).join("");
  el.innerHTML=h;
  $("novaPv").onclick=()=>{ st.pv=null; salvar(); render(); };
  const te=$("treinaErr"); if(te) te.onclick=()=>{ if(iniciarTreino("topico", err)) { aba("t"); window.scrollTo(0,0); } };
  $("verT").onclick=()=>{ verTodas=!verTodas; render(); };
}

/* ---------- Todas as questões ---------- */
function ir(n){ st.idx=Math.max(0,Math.min(Q.length,n)); tmp=[]; msg=""; zeraArm=false; salvar(); if(tab==="q") sincronizarURL("q",false); render(); window.scrollTo(0,0); }
function todas(){
  const el=$("vq");
  const grid=Object.keys(S).map(sec=>{
    const qs=Q.map((q,i)=>i).filter(i=>Q[i].s==+sec);
    return `<div class="sec">Seção ${sec}: ${S[sec]} (peso ${W[sec]}) · ${qs.length} questões</div>`+qs.map((i,pos)=>`<button data-j="${i}" class="${st.ans[i]?(st.ans[i].ok?"ok":"no"):""} ${i===st.idx?"cur":""}" aria-label="Questão ${i+1}, ${pos+1}ª da seção ${sec}${st.ans[i]?(st.ans[i].ok?", respondida certa":", respondida errada"):", não respondida"}${i===st.idx?", atual":""}" title="Questão ${i+1} · ${pos+1}ª da seção ${sec}">${i+1}</button>`).join("");
  }).join("");
  const painel=`<div class="painel-fundo hide" id="painelQ" role="dialog" aria-modal="true" aria-label="Ir para outra questão"><div class="painel">
    <div class="row" style="margin:0"><h3>Ir para outra questão</h3><button class="btn g sm" id="painelFecha">Fechar</button></div>
    <div class="legenda-estados"><span><i class="dot cur"></i>atual</span><span><i class="dot ok"></i>respondida certa</span><span><i class="dot no"></i>respondida errada</span><span><i class="dot"></i>não respondida</span></div>
    <p class="note">O número é a posição na lista completa; dentro de cada seção, as questões seguem a ordem do guia.</p>
    <div class="grid">${grid}</div></div></div>`;
  if(st.idx>=Q.length){
    el.innerHTML=`<div class="card"><h2>Fim da lista</h2><p>Você chegou ao fim das ${Q.length} questões. Volte a qualquer uma pelos números.</p>
      <div class="row"><button class="btn g" id="abrePainel">Ir para outra questão</button><button class="btn g" id="ant">← Anterior</button><button class="btn" id="verPr">Ver progresso</button></div></div>`+painel;
  } else {
    const i=st.idx, a=vista[i]||null;
    el.innerHTML=`<div class="card"><div class="qtopo"><span class="note">Questão ${i+1} de ${Q.length} · ${esc(T[i])}</span><button class="btn g sm" id="abrePainel" aria-haspopup="dialog" aria-controls="painelQ">Ir para…</button></div>
      ${questaoHTML(i,a,a?a.sel:tmp)}
      <div class="row"><button class="btn g" id="ant" ${i===0?"disabled":""}>← Anterior</button>
      ${a&&!aguardandoMotivo(a)?`<button class="btn g" id="refaz">Refazer</button>`:""}
      <button class="btn${a?"":" g"}" id="prox">${i===Q.length-1?"Terminar →":(a?"Próxima →":"Pular →")}</button></div></div>`+painel;
    ligarQuestao(i, conf=>{ vista[i]=registrar(i,tmp,conf); tmp=[]; salvar(); render(); }, a);
  }
  el.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>ir(+b.dataset.j));
  const on=(id,f)=>{const e=$(id); if(e) e.onclick=f;};
  const fecharPainel=()=>{ $("painelQ").classList.add("hide"); const a=$("abrePainel"); if(a) a.focus(); };
  on("abrePainel",()=>{ $("painelQ").classList.remove("hide"); const cur=$("painelQ").querySelector("button.cur")||$("painelFecha"); if(cur) cur.focus(); });
  on("painelFecha",fecharPainel);
  $("painelQ").onclick=e=>{ if(e.target.id==="painelQ") fecharPainel(); };
  $("painelQ").addEventListener("keydown",e=>{
    if(e.key!=="Tab") return;
    const focaveis=[...$("painelQ").querySelectorAll("button:not([disabled])")];
    if(!focaveis.length) return;
    const primeiro=focaveis[0], ultimo=focaveis[focaveis.length-1];
    if(e.shiftKey&&document.activeElement===primeiro){ e.preventDefault(); ultimo.focus(); }
    else if(!e.shiftKey&&document.activeElement===ultimo){ e.preventDefault(); primeiro.focus(); }
  });
  on("ant",()=>ir(st.idx-1)); on("prox",()=>ir(st.idx+1)); on("verPr",()=>aba("o"));
  on("refaz",()=>{ delete vista[st.idx]; st.ord[st.idx]=shuffle([...Q[st.idx].o.keys()]); tmp=[]; salvar(); render(); });
}

/* ---------- Pares de serviços parecidos ---------- */
function iniciarDuelo(ids){
  if(st.dq && !st.dq.encerrado && st.dq.pos<st.dq.fila.length && st.dq.pos>0 &&
     !podeSubstituir("duelo",`uma rodada de pares (${st.dq.pos+1} de ${st.dq.fila.length})`)) return false;
  let itens=[];
  if(ids){ D.filter(d=>ids.includes(d.id)).forEach(d=>d.p.forEach((_,k)=>itens.push([d.id,k]))); itens=shuffle(itens); }
  else {
    const taxa=d=>{const s=st.du[d.id]; return s&&s.t?s.c/s.t:-1;};
    [...D].sort((a,b)=>taxa(a)-taxa(b)).slice(0,6).forEach(d=>shuffle(d.p.map((_,k)=>k)).slice(0,2).forEach(k=>itens.push([d.id,k])));
    itens=shuffle(itens).slice(0,10);
  }
  st.dq={fila:itens, pos:0, cur:null, ok:0, tot:0, encerrado:false}; msg=""; salvar(); return true;
}
function duelos(){
  const el=$("vd"), dq=st.dq;
  if(dq && dq.pos<dq.fila.length) return jogarPares(el, dq);
  const taxa=d=>{const s=st.du[d.id]; return s&&s.t?Math.round(s.c/s.t*100):null;};
  const listaPares=()=>{
    const t=normTxt(buscaPares.trim());
    const pares=D.filter(d=>!t||buscaCasa(d.a+" "+d.b+" "+d.r, buscaPares));
    if(!pares.length) return `<div class="vazio"><p>Nenhum par encontrado para «${esc(buscaPares)}».</p><button class="btn g sm" id="paresLimpar">Limpar busca</button></div>`;
    return pares.map(d=>{const t2=taxa(d);return `<button class="lin" data-par="${d.id}" aria-label="Treinar: ${esc(d.a)} × ${esc(d.b)}"><span><span class="par"><b>${d.a}</b><i>vs</i><b>${d.b}</b></span><small>${t2===null?"Ainda não treinado":`${t2}% de acerto em ${st.du[d.id].t}`}</small></span><span class="seta" aria-hidden="true">›</span></button>`;}).join("");
  };
  el.innerHTML=`<div class="card">${msg?`<p class="note" role="status">${esc(msg)}</p>`:""}${dq&&dq.tot?`<p class="note">${dq.encerrado?"Rodada encerrada":"Rodada concluída"}: ${dq.ok} de ${dq.tot}.</p>`:""}<h2>Pares parecidos</h2>
      <p class="note">A prova coloca lado a lado serviços parecidos. Escolha entre os dois e veja a regra que os separa.</p>
      <div class="row" style="margin-top:8px"><button class="btn" id="rap">Rodada com os pares mais fracos</button></div>
      <div class="busca-linha" style="margin-top:14px"><input type="search" id="buscaPares" placeholder="Buscar par: BigQuery, Cloud SQL…" aria-label="Buscar par de serviços" value="${esc(buscaPares)}"><button class="btn g sm" id="paresLimparTopo" ${buscaPares?"":"hidden"}>Limpar busca</button></div>
      <div id="listaPares" class="lista">${listaPares()}</div></div>`;
  const ligarPares=()=>{
    el.querySelectorAll("[data-par]").forEach(b=>b.onclick=()=>{ if(iniciarDuelo([b.dataset.par])) render(); });
    const lc=$("paresLimpar"); if(lc) lc.onclick=()=>{ buscaPares=""; render(); };
  };
  ligarPares();
  $("buscaPares").addEventListener("input",e=>{ buscaPares=e.target.value; $("listaPares").innerHTML=listaPares(); $("paresLimparTopo").hidden=!buscaPares; ligarPares(); });
  $("paresLimparTopo").onclick=()=>{ buscaPares=""; render(); };
  $("rap").onclick=()=>{ if(iniciarDuelo(null)) render(); };
}
function jogarPares(el, dq){
  const [id,k]=dq.fila[dq.pos], d=D.find(x=>x.id===id), [txt,cor]=d.p[k], cur=dq.cur;
  el.innerHTML=`<div class="card"><div class="row" style="margin:0 0 6px"><span class="note">Situação ${dq.pos+1} de ${dq.fila.length}</span><span><button class="btn g sm" id="pausaDu">Pausar</button> <button class="btn g sm" id="fimDu">Encerrar</button></span></div>
    <div class="bar"><i style="width:${Math.round(dq.pos/dq.fila.length*100)}%"></i></div>
    <p class="note" style="margin:0">Qual dos dois?</p><div class="q">${txt}</div>
    <div class="duo">${[d.a,d.b].map((n,j)=>`<button class="op ${cur?(j===cor?"ok":(cur.pick===j?"no":"")):""}" data-p="${j}" ${cur?"disabled":""}><span>${n}</span></button>`).join("")}</div>
    ${cur?`<div class="ver ${cur.ok?"ok":"no"}">${cur.ok?"Certo.":"Não."} A resposta é ${cor?d.b:d.a}.</div><div class="ex ok"><strong>Regra:</strong> ${d.r}</div><div class="row"><span></span><button class="btn" id="proxDu">Próxima →</button></div>`:""}</div>`;
  el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{
    const j=+b.dataset.p, ok=j===cor; dq.cur={pick:j,ok}; dq.tot++; if(ok) dq.ok++; anunciar(ok?"Certo.":`Errado. A resposta é ${cor?d.b:d.a}.`);
    const s=st.du[id]||{c:0,t:0}; s.t++; if(ok) s.c++; st.du[id]=s;
    if(!ok && dq.fila.slice(dq.pos+1).filter(par=>par[0]===id&&par[1]===k).length<2)
      dq.fila.splice(Math.min(dq.pos+3,dq.fila.length),0,[id,k]);
    salvar(); render();
  });
  const p=$("proxDu"); if(p) p.onclick=()=>{ dq.pos++; dq.cur=null; salvar(); render(); };
  $("pausaDu").onclick=()=>{ msg="Rodada de pares pausada. Continue de onde parou quando voltar."; salvar(); aba("s"); window.scrollTo(0,0); };
  $("fimDu").onclick=()=>{ const b=$("fimDu");
    if(b.dataset.arm!=="1"){ b.dataset.arm="1"; b.textContent="Encerrar mesmo?"; return; }
    dq.encerrado=true; dq.pos=dq.fila.length; dq.cur=null; salvar(); render(); };
}

/* ---------- Missões ---------- */
function missoes(){
  const el=$("vm");
  if(!st.mc){
    const feita=m=>{ const s2=st.mi[m.id]; return !!(s2&&s2.fins>0); };
    const feitas=M.filter(feita).length;
    const proxima=M.find(m=>!feita(m));
    el.innerHTML=`<div class="card"><h2>Missões</h2><p class="note">Casos de empresas fictícias, com decisões de negócio. ${feitas} de ${M.length} concluídas.</p></div>`+
    M.map(m=>{ const s2=st.mi[m.id]; const fim=s2&&s2.pos>=m.p.length, prox=proxima&&m.id===proxima.id;
      const estado=s2&&s2.falhou?"Interrompida":feita(m)?"Concluída":prox?"Próxima":(s2&&s2.pos>0?"Em andamento":"A fazer");
      const rot=s2&&s2.falhou?"Ver onde desandou":s2&&s2.pos>0&&!fim?"Continuar":(feita(m)?"Refazer":"Começar");
      return `<div class="card ${prox?"missao-prox":""}"><div class="mhead">${logo(m.id)}<h3>${m.nome}</h3><span class="chip">${estado}</span></div><p>${m.intro}</p>
      <p class="note">${m.p.length} decisões${m.vidas?` · ${m.vidas} erros tolerados`:""}${s2&&s2.fins?` · melhor resultado: ${s2.best} de ${m.p.length}`:""}</p>
      <div class="row"><button class="btn${prox?"":" g"}" data-mi="${m.id}" aria-label="${rot}: ${esc(m.nome)}">${rot}</button></div></div>`; }).join("");
  el.querySelectorAll("[data-mi]").forEach(b=>b.onclick=()=>{ const id=b.dataset.mi, m=M.find(x=>x.id===id), s2=st.mi[id];
      if(!s2 || s2.pos>=m.p.length) st.mi[id]={pos:0, resp:[], ord:m.p.map(p2=>shuffle([...p2.o.keys()])), fins:s2?s2.fins:0, best:s2?s2.best:0, vidas:m.vidas||0, falhou:false};
      st.mc=id; salvar(); render(); window.scrollTo(0,0); });
    return;
  }
  const m=M.find(x=>x.id===st.mc), s=st.mi[st.mc];
  if(!s.ord || s.ord.length!==m.p.length) s.ord=m.p.map(p=>shuffle([...p.o.keys()]));
  const refazer=()=>{ st.mi[m.id]={pos:0, resp:[], ord:m.p.map(p=>shuffle([...p.o.keys()])), fins:s.fins, best:s.best, vidas:m.vidas||0, falhou:false}; salvar(); render(); window.scrollTo(0,0); };
  if(s.falhou){
    el.innerHTML=`<div class="card"><h2>${m.nome}: a diretoria encerrou o projeto</h2><p>Foram ${m.vidas} decisões erradas. Você pode tentar de novo.</p>
      <h3>Onde a missão desandou</h3>${m.p.slice(0,s.resp.length).map((p,k)=>s.resp[k]===0?"":`<div class="gi"><p class="note">Passo ${k+1} · ${S[p.s]}</p><p>${p.ctx}</p><p>Certo: <b>${p.o[0][0]}</b> <span class="note">(você escolheu: ${p.o[s.resp[k]][0]})</span></p></div>`).join("")}
      <div class="row"><button class="btn g" id="miVolta">Ver missões</button><button class="btn" id="miDe">Tentar de novo</button></div></div>`;
    $("miVolta").onclick=()=>{ st.mc=null; salvar(); render(); };
    $("miDe").onclick=refazer;
    return;
  }
  if(s.pos>=m.p.length){
    const ok=s.resp.filter(x=>x===0).length;
    el.innerHTML=`<div class="card"><h2>${m.nome}: missão concluída</h2><div class="big"><span>${ok} de ${m.p.length}</span></div><p>decisões certas.</p>
      <h3>O caminho certo</h3>${m.p.map((p,k)=>`<div class="gi"><p class="note">Passo ${k+1} · Seção ${p.s}: ${S[p.s]}</p><p>${p.ctx}</p><p><b>${p.o[0][0]}</b>${s.resp[k]===0?"":` <span class="note">(você escolheu: ${p.o[s.resp[k]]?p.o[s.resp[k]][0]:"—"})</span>`}</p></div>`).join("")}
      <div class="row"><button class="btn g" id="miVolta">Ver missões</button><button class="btn" id="miDe">Refazer esta missão</button></div></div>`;
    $("miVolta").onclick=()=>{ st.mc=null; salvar(); render(); };
    $("miDe").onclick=refazer;
    return;
  }
  const p=m.p[s.pos], cur=s.resp.length>s.pos?s.resp[s.pos]:null;
  el.innerHTML=`<div class="card"><div class="row" style="margin:0 0 6px"><span class="note">${m.nome} · decisão ${s.pos+1} de ${m.p.length}${m.vidas?` · <span class="vidas">${"●".repeat(Math.max(0,s.vidas))}${"○".repeat(Math.max(0,m.vidas-s.vidas))}</span>`:""}</span><button class="btn g sm" id="miSair">Sair</button></div>
    <div class="bar"><i style="width:${Math.round(s.pos/m.p.length*100)}%"></i></div>
    <div class="meta"><span class="chip y">Seção ${p.s}: ${S[p.s]}</span></div>
    <p class="ctx">${p.ctx}</p><div class="q">${p.q}</div>
    ${s.ord[s.pos].map((o,pos)=>{ const c=o===0, sel=cur===o; let cls="op"; if(cur!==null){ if(c) cls+=" ok"; else if(sel) cls+=" no"; }
      return `<button class="${cls}" data-mo="${o}" ${cur!==null?"disabled":""}><b>${L[pos]}</b><span>${p.o[o][0]}</span></button>${cur!==null?`<div class="ex ${c?"ok":(sel?"no":"")}"><strong>${c?"Correta.":"Incorreta."}</strong> ${p.o[o][1]}</div>`:""}`; }).join("")}
    ${cur!==null?`<div class="ver ${cur===0?"ok":"no"}">${cur===0?"Boa decisão.":(m.vidas?`Decisão errada. A diretoria perdeu um pouco da confiança.`:"Decisão errada. A equipe segue com a escolha correta.")}</div><p class="ctx">${p.dep}</p><div class="row"><span></span><button class="btn" id="miProx">${s.pos===m.p.length-1?"Ver resultado →":"Próxima decisão →"}</button></div>`:""}</div>`;
  el.querySelectorAll("[data-mo]").forEach(b=>b.onclick=()=>{ const o=+b.dataset.mo; s.resp[s.pos]=o; anunciar(o===0?"Boa decisão.":"Decisão errada."); if(o!==0 && m.vidas){ s.vidas--; } salvar(); render(); });
  const nx=$("miProx"); if(nx) nx.onclick=()=>{
    if(m.vidas && s.vidas<=0){ s.falhou=true; salvar(); render(); window.scrollTo(0,0); return; }
    s.pos++; if(s.pos>=m.p.length){ if(!s.fins) st.xp+=100; s.fins++; s.best=Math.max(s.best, s.resp.filter(x=>x===0).length); tocaSequencia(); creditarMeta(1); } salvar(); render(); window.scrollTo(0,0); };
  $("miSair").onclick=()=>{ st.mc=null; salvar(); render(); };
}

/* ---------- Eu: números e dados ---------- */
function progresso(){
  const cs=st.card, ids=Object.keys(cs).map(Number);
  const dom=ids.filter(i=>cs[i].box>=3).length, apr=ids.length-dom, nov=Q.length-ids.length;
  const fcDom=Object.values(st.fc).filter(c=>c.box>=3).length;
  const cegos=Object.keys(st.ans).map(Number).filter(i=>!st.ans[i].ok&&st.ans[i].conf===0);
  const chutes=ids.filter(i=>cs[i].ch>0&&cs[i].box<3);
  const cal=k=>st.cal[k].t?Math.round(st.cal[k].c/st.cal[k].t*100):null;
  let h=`<div class="card"><h2>Seus números</h2>
    <div class="kp"><div><span class="n">${dom}</span><span class="note">questões dominadas</span></div><div><span class="n">${apr}</span><span class="note">aprendendo</span></div><div><span class="n">${nov}</span><span class="note">não vistas</span></div>
    <div><span class="n">${fcDom}/${FC.length}</span><span class="note">flashcards dominados</span></div><div><span class="n">${st.xp}</span><span class="note">XP · ${st.sq.n} ${st.sq.n===1?"dia seguido":"dias seguidos"}</span></div>
    ${st.ph.length?`<div><span class="n">${st.ph[st.ph.length-1].pct}%</span><span class="note">última prova</span></div>`:""}</div>
    <h3>Domínio por seção</h3>
    ${secaoStats().map(x=>`<div class="rs s${x.s}"><span>${esc(x.n)}</span><span class="note">${x.d}/${x.qs}</span><div class="tr"><i style="width:${x.pct}%"></i></div></div>`).join("")}
    <h3>Sua calibração</h3><p class="note">Quanto você acerta em cada nível de confiança. O ideal é «certeza» perto de 100% e «chute» bem abaixo.</p>
    ${CONF.map((t,k)=>{ const p=cal(k); return `<div class="rs"><span>${t}</span><span>${p===null?"—":p+"%"} <span class="note">em ${st.cal[k].t}</span></span><div class="tr"><i style="width:${p||0}%"></i></div></div>`; }).join("")}
    ${cal(0)!==null&&st.cal[0].t>=5&&cal(0)<80?`<p class="note">Você erra ${100-cal(0)}% das vezes em que diz ter certeza. Na prova, desconfie das respostas que parecem óbvias.</p>`:""}</div>`;
  const lista=(t,arr,dica)=>arr.length?`<div class="card"><h3>${t}</h3><p class="note">${dica}</p>${arr.map(i=>`<div class="gi"><p><b>Q${i+1}.</b> ${Q[i].q}</p><p class="at">Correta: ${Q[i].o.slice(0,Q[i].k).map(o=>o[0]).join(" e ")}</p><button class="btn g sm" data-go="${i}" style="margin-top:6px">Abrir questão</button></div>`).join("")}</div>`:"";
  h+=lista("Pontos cegos: erros com certeza",cegos,"Você tinha certeza e errou. São os conceitos trocados, os mais perigosos na prova.");
  h+=lista("Acertos no chute",chutes,"Acertou sem saber. Ainda contam como lacuna.");
  const fr=D.filter(d=>st.du[d.id]&&st.du[d.id].t).sort((a,b)=>st.du[a.id].c/st.du[a.id].t-st.du[b.id].c/st.du[b.id].t).slice(0,3);
  if(fr.length) h+=`<div class="card"><h3>Pares que você mais confunde</h3>${fr.map(d=>`<p>${d.a} × ${d.b}: ${Math.round(st.du[d.id].c/st.du[d.id].t*100)}%</p>`).join("")}</div>`;
  const sugestaoProva=(()=>{ if(!st.cfg.prova) return "";
    const alvo=new Date(st.cfg.prova+"T12:00:00"), dias=Math.ceil((alvo-Date.now())/DIA);
    if(!(dias>0)) return "A data da prova já passou; ajuste para ver a sugestão de ritmo.";
    const faltam=Q.filter((_,i)=>!st.card[i]).length;
    if(!faltam) return `Prova em ${dias} ${dias===1?"dia":"dias"}: você já viu todas as questões. Foque nas revisões e nos simulados.`;
    const porDia=Math.ceil(faltam/dias);
    return `Prova em ${dias} ${dias===1?"dia":"dias"}: faltam ${faltam} questões não vistas, ou seja, cerca de ${porDia} novas por dia para ver todas até lá.${metaQ()&&porDia>metaQ()?" Acima da sua meta atual; considere um ritmo maior ou continuar além da meta.":""}`; })();
  h+=`<div class="card"><h3>Opções do treino</h3>
    <label class="campo">Ritmo de estudo (meta recomendada, não teto)
      <select id="ritmoSel">${Object.entries(RITMOS).map(([k,r])=>`<option value="${k}" ${st.cfg.ritmo===k?"selected":""}>${r.rot}${r.q?` · meta de ${r.q} questões e ${r.fc} flashcards por dia`:" · sem meta, blocos livres"}</option>`).join("")}</select></label>
    <p class="note">Batida a meta, o treino e os flashcards oferecem continuar aprendendo em blocos. Nada trava.</p>
    <label class="campo">Data da prova (opcional)<input type="date" id="provaData" value="${esc(st.cfg.prova)}"></label>
    ${sugestaoProva?`<p class="note" role="status">${sugestaoProva}</p>`:""}
    <label class="sw"><input type="checkbox" id="mvOn" ${st.cfg.mv?"checked":""}> Perguntar por que a alternativa não serve, quando eu errar ou chutar</label></div>`;
  h+=dadosHTML();
  $("vp").innerHTML=h;
  ligarFerramentas();
  $("vp").querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{ aba("q"); ir(+b.dataset.go); });
}

/* ---------- Estudar: por tópico ---------- */
function topicos(){
  const cs=st.card;
  const secoesHTML=()=>{
    const busca=normTxt(buscaTemas.trim());
    let achou=false;
    const html=Object.keys(S).map(sec=>{
      const qs=Q.map((_,i)=>i).filter(i=>Q[i].s==+sec), d=qs.filter(i=>cs[i]&&cs[i].box>=3).length;
      const temas=[...new Set(qs.map(i=>T[i]))]
        .filter(t=>!busca||buscaCasa(t+" "+S[sec]+" "+qs.filter(i=>T[i]===t).map(i=>Q[i].q+" "+Q[i].o.map(o=>o[0]).join(" ")).join(" "), buscaTemas))
        .map(t=>{ const ti=qs.filter(i=>T[i]===t), td=ti.filter(i=>cs[i]&&cs[i].box>=3).length, ta=ti.filter(i=>cs[i]&&cs[i].box<3).length;
          const naoVistas=ti.length-td-ta;
          const fraqueza=1-(td+ta*0.5)/ti.length;
          return {t,ti,td,ta,naoVistas,fraqueza,fraco:ti.some(i=>cs[i]&&cs[i].box===0)}; })
        .sort((a,b)=>b.fraqueza-a.fraqueza||b.naoVistas-a.naoVistas||a.t.localeCompare(b.t,"pt-BR"));
      if(!temas.length) return "";
      achou=true;
      return `<details class="grupo s${sec}" ${busca||sec==fraca?"open":""}><summary><span class="sech">${ico(+sec,20)}<b>Seção ${sec}: ${S[sec]}</b> <span class="note peso">(peso ${W[sec]})</span></span><span class="note">${d}/${qs.length} dominadas</span></summary>`+
      temas.map(({t,ti,td,ta,fraco})=>
        `<div class="dp"><div><span>${t}</span>${fraco?` <span class="chip y">atenção</span>`:""}<div class="tr st"><i style="width:${td/ti.length*100}%"></i><i class="b" style="width:${ta/ti.length*100}%"></i></div><span class="note">${td} de ${ti.length} dominadas</span></div><button class="btn g sm" data-tema="${esc(t)}" aria-label="Treinar: ${esc(t)}">Treinar</button></div>`).join("")+`</details>`;
    }).join("");
    if(!achou) return `<div class="vazio"><p>Nenhum tópico encontrado para «${esc(buscaTemas)}».</p><button class="btn g sm" id="temasLimpar">Limpar busca</button></div>`;
    return html+`<p class="note" style="margin-top:12px"><span class="lg y"></span>dominadas <span class="lg b"></span>aprendendo <span class="lg"></span>não vistas · tópicos ordenados do mais fraco para o mais forte</p>`;
  };
  const fraca=secaoStats().slice().sort((x,y)=>x.pct-y.pct||x.s-y.s)[0].s;
  $("vo").innerHTML=`<div class="card"><h2>Por tópico</h2><p class="note">Do mais fraco para o mais forte. Toque numa seção para abrir.</p>
    <div class="busca-linha"><input type="search" id="buscaTemas" placeholder="Buscar tópico: BigQuery, segurança…" aria-label="Buscar tópico" value="${esc(buscaTemas)}"><button class="btn g sm" id="temasLimparTopo" ${buscaTemas?"":"hidden"}>Limpar busca</button></div>
    <div id="secoesProgresso">${secoesHTML()}</div></div>`;
  const ligarTemas=()=>{
    $("vo").querySelectorAll("[data-tema]").forEach(b=>b.onclick=()=>{ const t=b.dataset.tema; if(iniciarTreino("topico", Q.map((_,i)=>i).filter(i=>T[i]===t))){ aba("t"); window.scrollTo(0,0); } });
    const lc=$("temasLimpar"); if(lc) lc.onclick=()=>{ buscaTemas=""; render(); };
  };
  ligarTemas();
  $("buscaTemas").addEventListener("input",e=>{ buscaTemas=e.target.value; $("secoesProgresso").innerHTML=secoesHTML(); $("temasLimparTopo").hidden=!buscaTemas; ligarTemas(); });
  $("temasLimparTopo").onclick=()=>{ buscaTemas=""; render(); };
}

/* ---------- Copiar, colar, recomeçar ---------- */
/* Mesclar dois aparelhos sem apagar nenhum: fica o cartão mais avançado,
   o erro com certeza não some, e sessões em andamento deste aparelho ficam. */
function mesclar(a, b){
  const n=limpar(JSON.parse(JSON.stringify(b)))||novo();
  const melhorCartao=(x,y)=>{ if(!x) return y; if(!y) return x;
    if(x.n!==y.n) return x.n>y.n?x:y; if(x.box!==y.box) return x.box>y.box?x:y;
    return x.due<=y.due?x:y; };
  for(const k in a.card) n.card[k]=melhorCartao(a.card[k], n.card[k]);
  for(const k in a.fc) n.fc[k]=melhorCartao(a.fc[k], n.fc[k]);
  for(const k in a.ans){ const x=a.ans[k], y=n.ans[k];
    if(!y || (!x.ok&&x.conf===0 && (y.ok||y.conf!==0))) n.ans[k]=x; }
  for(const k in a.ord) if(!n.ord[k]) n.ord[k]=a.ord[k];
  n.xp=Math.max(a.xp,b.xp); n.pts=Math.max(a.pts,b.pts);
  for(const k of [0,1,2]) if(a.cal[k].t>n.cal[k].t) n.cal[k]={...a.cal[k]};
  n.sq={n:(a.sq.last>b.sq.last?a.sq.n:b.sq.n), best:Math.max(a.sq.best,b.sq.best), last:a.sq.last>b.sq.last?a.sq.last:b.sq.last};
  const hist=new Map(); [...a.ph,...b.ph].forEach(h=>hist.set(h.t+"-"+h.tipo,h));
  n.ph=[...hist.values()].sort((x,y)=>x.t-y.t).slice(-20);
  for(const k in a.mi){ const x=a.mi[k], y=n.mi[k];
    if(!y || x.fins>y.fins || (x.fins===y.fins&&x.pos>y.pos)) n.mi[k]={...x, fins:Math.max(x.fins,y?y.fins:0), best:Math.max(x.best,y?y.best:0)}; }
  for(const k in a.du){ const x=a.du[k], y=n.du[k]; if(!y||x.t>y.t) n.du[k]={...x}; }
  if(a.day.d===hoje() && n.day.d===hoje()){ n.day.n=Math.max(a.day.n,n.day.n); n.day.cred=Math.max(a.day.cred||0,n.day.cred||0); }
  else if(a.day.d===hoje()) n.day={...a.day};
  if(a.fcDay.d===hoje() && n.fcDay.d===hoje()) n.fcDay.n=Math.max(a.fcDay.n,n.fcDay.n);
  else if(a.fcDay.d===hoje()) n.fcDay={...a.fcDay};
  if(a.tr && !a.tr.encerrado && a.tr.pos<a.tr.fila.length) n.tr=a.tr;
  if(a.dq && !a.dq.encerrado && a.dq.pos<a.dq.fila.length) n.dq=a.dq;
  if(a.pv && !a.pv.fim) n.pv=a.pv;
  if(a.fcs && !a.fcs.encerrado && a.fcs.pos<a.fcs.fila.length) n.fcs=a.fcs;
  if(!n.cfg.onb && a.cfg.onb) n.cfg={...a.cfg};
  n.backupEm=[a.backupEm,b.backupEm].filter(Boolean).sort().slice(-1)[0]||"";
  return n;
}
function dadosHTML(){
  return `<div class="card"><h3>Progresso e dados</h3>
    <p class="note">Copie ou baixe o progresso para levar a outro aparelho, cole um progresso copiado ou apague tudo e recomece. ${st.backupEm?`Última cópia: ${st.backupEm.split("-").reverse().join("/")}.`:"Você ainda não fez uma cópia de segurança."} No iPhone, o app guarda um progresso separado do Safari: copie num, cole no outro e mescle.</p>
    <div class="row" style="margin-top:0">
    <button class="btn g sm" id="copiar">Copiar progresso</button>
    <button class="btn g sm" id="baixar">Baixar arquivo</button>
    <button class="btn g sm" id="abrirImp">Colar progresso</button>
    ${(()=>{ try{ return localStorage.getItem(KEY+"_antes_importar")?`<button class="btn g sm" id="desfazerImp">Desfazer última importação</button>`:""; }catch(e){ return ""; } })()}</div>
    <div id="imp" class="hide" style="margin-top:10px"><textarea id="impT" placeholder="Cole aqui o texto copiado em outro aparelho" aria-label="Texto do progresso copiado"></textarea>
    <div class="row"><button class="btn" id="impOk">Carregar progresso</button>
    ${impPendente?`<button class="btn" id="impMesclar">Mesclar com meu progresso</button><button class="btn g" id="impSubstituir">Substituir o meu</button>`:""}</div></div>
    <div class="row"><button class="btn sm perigo" id="zera">${zeraArm?"Toque de novo para apagar tudo":"Recomeçar do zero"}</button></div>
    <p class="note" role="status">${msg||"Apagar remove respostas, flashcards, missões e XP deste navegador."}</p></div>`;
}
function ligarFerramentas(){
  const raiz=document.querySelector(".view:not(.hide)")||document;
  const q=id=>raiz.querySelector("#"+id);
  const on=(id,f)=>{const e=q(id); if(e) e.onclick=f;};
  const mv=q("mvOn"); if(mv) mv.onchange=()=>{ st.cfg.mv=mv.checked; salvar(); };
  const rs=q("ritmoSel"); if(rs) rs.onchange=()=>{ if(RITMOS[rs.value]){ st.cfg.ritmo=rs.value; salvar(); render(); } };
  const pd=q("provaData"); if(pd) pd.onchange=()=>{ st.cfg.prova=dataValida(pd.value)?pd.value:"";
    if(pd.value && !st.cfg.prova) msg="Essa data não existe no calendário; confira o dia e o mês."; salvar(); render(); };
  on("zera",()=>{ if(!zeraArm){ zeraArm=true; render(); return; }
    st=novo(); vista={}; tmp=[]; try{localStorage.removeItem(KEY); localStorage.removeItem(OLD);}catch(e){} zeraArm=false; msg="Progresso apagado."; render(); });
  on("baixar",()=>{ st.backupEm=hoje(); salvar(); baixarTexto("progresso-cdl-"+hoje(), JSON.stringify(st));
    msg="Arquivo do progresso baixado. Guarde-o ou leve ao outro aparelho."; render(); });
  on("desfazerImp",()=>{ try{ const antes=validarImportacao(JSON.parse(localStorage.getItem(KEY+"_antes_importar")||"null"));
      if(!antes){ msg="Não achei a cópia anterior à importação."; render(); return; }
      st=antes; vista={}; for(const i in st.ans) vista[i]=st.ans[i]; fcs=st.fcs;
      localStorage.removeItem(KEY+"_antes_importar"); salvarBloqueado=false; salvar();
      msg="Importação desfeita: seu progresso anterior voltou."; render();
    }catch(e){ msg="Não deu para desfazer a importação."; render(); } });
  on("copiar",async()=>{ const t=JSON.stringify(st);
    try{ await navigator.clipboard.writeText(t); st.backupEm=hoje(); salvar(); msg="Progresso copiado. No outro aparelho, use «Colar progresso»."; render(); }
    catch(e){ msg="Não deu para copiar automaticamente. Copie o texto abaixo."; render(); const imp=document.querySelector(".view:not(.hide) #imp"); if(imp){ imp.classList.remove("hide"); const tx=imp.querySelector("textarea"); tx.value=t; tx.select(); } } });
  on("abrirImp",()=>{ const imp=q("imp"); if(imp) imp.classList.toggle("hide"); });
  const aplicarImportacao=modo=>{
    const n=impPendente; if(!n) return;
    try{ localStorage.setItem(KEY+"_antes_importar", JSON.stringify(st)); }catch(e){}
    impArm=false; impPendente=null;
    st = modo==="mesclar" ? mesclar(st, n) : n;
    vista={}; for(const i in st.ans) vista[i]=st.ans[i]; fcs=st.fcs;
    salvarBloqueado=false; salvar();
    msg=modo==="mesclar"?"Progressos mesclados, sem apagar nenhum dos dois. Se algo parecer errado, use «Desfazer última importação»."
                         :"Progresso carregado. Se algo parecer errado, use «Desfazer última importação».";
    render();
  };
  on("impMesclar",()=>aplicarImportacao("mesclar"));
  on("impSubstituir",()=>aplicarImportacao("substituir"));
  on("impOk",()=>{ const texto=q("impT").value;
    let n=null; try{ n=validarImportacao(JSON.parse(texto)); }catch(e){}
    const reabrir=()=>{ const imp=document.querySelector(".view:not(.hide) #imp"); if(imp){ imp.classList.remove("hide"); const tx=imp.querySelector("textarea"); if(tx) tx.value=texto; } };
    if(!n){ impArm=false; impPendente=null; msg="Texto de progresso inválido: nada foi alterado. Cole o texto completo copiado em «Copiar progresso»."; render(); reabrir(); return; }
    if(!temProgresso(st)){ impPendente=n; aplicarImportacao("substituir"); return; }
    impArm=true; impPendente=n;
    msg=`Seu progresso atual: ${Object.keys(st.ans).length} respostas, ${st.xp} XP. Colado: ${Object.keys(n.ans).length} respostas, ${n.xp||0} XP. Mesclar junta os dois sem apagar; substituir troca um pelo outro. Guardo uma cópia do atual para desfazer.`;
    render(); reabrir();
  });
}

/* ---------- Glossário ---------- */
const ALIASES_GLOSSARIO = {
  "GKE":"Google Kubernetes Engine (GKE)",
  "DNS (Domain Name System)":"DNS e endereço IP",
  "Agentic AI / AI agents":"Agentic AI (IA agêntica)",
  "Google Cloud Observability (operations suite)":"Observabilidade",
  "Business intelligence (BI)":"Business intelligence e análise de dados",
  "Dica: SLI, SLO e SLA":"SLI, SLO e SLA",
  "Latency (latência)":"Latência e largura de banda",
  "Digital transformation":"Transformação digital",
  "IAM (Identity and Access Management)":"IAM",
  "Identity-Aware Proxy (IAP)":"Identity-Aware Proxy",
  "TCO (total cost of ownership)":"TCO",
  "High availability":"High availability (alta disponibilidade)",
  "Observability":"Observabilidade",
  "Zero-trust architecture":"Zero Trust",
  "Least privilege":"Menor privilégio",
  "Shared responsibility model":"Responsabilidade compartilhada",
  "Data residency":"Soberania digital e residência de dados",
  "Data sovereignty / digital sovereignty":"Soberania digital e residência de dados",
  "Trust principles":"Mecanismos de confiança",
  "Resource quota policies (quotas)":"Cotas e orçamentos",
  "Budget threshold rules (budgets and alerts)":"Cotas e orçamentos",
  "Cloud financial governance (FinOps)":"Governança de custos",
  "Responsible AI":"IA responsável e IA explicável",
  "Explainable AI":"IA responsável e IA explicável",
  "Autoscaling":"Autoscaling e balanceamento de carga",
  "Load balancing":"Autoscaling e balanceamento de carga",
  "Microservices":"Microsserviços",
  "Workload (carga de trabalho)":"Carga de trabalho (workload)",
  "Discovery and assessment":"Descoberta e avaliação",
  "Threat intelligence":"Inteligência de ameaças",
  "Security posture":"Postura de segurança e resiliência cibernética",
  "Cyber resilience":"Postura de segurança e resiliência cibernética",
  "Encryption / decryption":"Criptografia em repouso, em trânsito e em uso",
  "Multi-factor authentication (MFA) / two-step verification (2SV)":"2SV e MFA",
  "CapEx (capital expenditure)":"CapEx e OpEx",
  "OpEx (operational expenditure)":"CapEx e OpEx",
  "DevOps":"DevOps e SRE",
  "SRE (Site Reliability Engineering)":"DevOps e SRE",
  "Four golden signals (quatro sinais de ouro)":"Sinais de desempenho",
  "Pre-trained APIs":"APIs pré-treinadas",
  "AutoML on Agent Platform":"AutoML",
  "Agent Studio on Agent Platform":"Agent Studio",
  "Open source":"Open source e open standard",
  "Open standard":"Open source e open standard",
  "Data silos":"Silos e lock-in",
  "Vendor lock-in":"Silos e lock-in"
};
let glossarioLimpo=null;
function termosGlossario(){
  if(glossarioLimpo) return glossarioLimpo;
  const norm=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\(.*?\)/g,"").trim();
  const porNome=new Map(), vistos=new Map(), saida=[];
  G.forEach(g=>{ if(!porNome.has(g[0])) porNome.set(g[0],g); });
  G.forEach(g=>{
    const alvoNome=ALIASES_GLOSSARIO[g[0]];
    if(alvoNome && porNome.has(alvoNome) && alvoNome!==g[0]){
      const alvo=porNome.get(alvoNome);
      if(!alvo[0].toLowerCase().includes(g[0].toLowerCase().replace(/\s*\(.*?\)/,""))) (alvo[4]=alvo[4]||[]).push(g[0]);
      if(g[2] && g[2].length>alvo[2].length && !alvo[2].includes(g[2])) alvo[2]=g[2];
      if(g[3] && !String(alvo[3]||"").includes(g[3])) alvo[3]=[alvo[3],g[3]].filter(Boolean).join(" ");
      return;
    }
    const chave=norm(g[0])+"|"+g[1];
    if(vistos.has(chave)) return;
    vistos.set(chave,g); saida.push(g);
  });
  glossarioLimpo=saida;
  return saida;
}
function glossario(){
  const t=normTxt($("busca").value.trim());
  $("buscaLimpar").hidden=!t;
  const termos=termosGlossario();
  $("gf").innerHTML=[0,...Object.keys(S).map(Number)].map(sec=>`<button class="chip ${filtro===sec?"y":""}" data-f="${sec}" style="min-height:44px;cursor:pointer" aria-pressed="${filtro===sec}">${sec?"Seção "+sec:"Todas"}</button>`).join("");
  $("gf").querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{ filtro=+b.dataset.f; glossario(); });
  const it=termos.filter(g=>(!filtro||g[1]===filtro)&&(!t||buscaCasa(g[0]+" "+g[2]+" "+g[3]+" "+(g[4]||[]).join(" "), $("busca").value)));
  if(!it.length){
    $("gl").innerHTML=`<p class="note">0 de ${termos.length} termos</p><div class="vazio"><p>Nenhum termo encontrado para «${esc($("busca").value.trim())}»${filtro?` na seção ${filtro}`:""}. Confira a grafia ou limpe a busca para ver o glossário inteiro.</p><button class="btn g sm" id="glLimpar">Limpar busca</button></div>`;
    $("glLimpar").onclick=()=>{ $("busca").value=""; filtro=0; glossario(); $("busca").focus(); };
    return;
  }
  const grupos=Object.keys(S).map(sec=>{
    const doGrupo=it.filter(g=>g[1]===+sec).sort((a,b)=>a[0].localeCompare(b[0],"pt-BR"));
    if(!doGrupo.length) return "";
    return `<h3 class="grupo-h s${sec}"><span class="sech">${ico(+sec,18)}<b>Seção ${sec}: ${S[sec]}</b></span> <span class="note">${doGrupo.length} ${doGrupo.length===1?"termo":"termos"}</span></h3>`+
      doGrupo.map(g=>`<div class="gi"><h3>${g[0]}</h3><p>${g[2]}</p>${g[3]?`<p class="at">Atenção: ${g[3]}</p>`:""}${g[4]?`<p class="at">Também aparece como ${g[4].map(x=>`«${x}»`).join(", ")}.</p>`:""}</div>`).join("");
  }).join("");
  $("gl").innerHTML=`<p class="note">${it.length} de ${termos.length} termos</p>`+grupos;
}


/* ---------- Flashcards do glossário ---------- */
/* Revisão espaçada própria, nos mesmos intervalos das questões: Errei volta na sessão,
   Difícil sobe uma caixa com cautela, Sabia sobe uma caixa. Novos têm meta do ritmo,
   não teto, e fila própria: revisão vencida nunca disputa vaga com termo novo. */
const FC_SESS = 25;
const FC_SECOES = {...S, 7:"Qual produto para qual caso"};
const fcDoFiltro = () => FC.filter(c=>!fcSec||c.s===fcSec);
const fcVencidos = lista => { const now=Date.now(); return lista.filter(c=>st.fc[c.id]&&st.fc[c.id].due<=now); };
function fcDiaNovo(){ if(st.fcDay.d!==hoje()) st.fcDay={d:hoje(), n:0}; }
const fcAtiva = () => fcs && !fcs.encerrado && fcs.pos<fcs.fila.length;
function fcSalvarSessao(){ st.fcs=fcs; salvar(); }
function fcIniciar(modo, limite){
  fcDiaNovo();
  if(fcAtiva() && fcs.pos>0 && !podeSubstituir("flashcards",`uma sessão de flashcards (${fcs.pos+1} de ${fcs.fila.length})`)) return false;
  const lista=fcDoFiltro();
  let fila;
  if(modo==="novos") fila=lista.filter(c=>!st.fc[c.id]).slice(0,limite||blocoFC()).map(c=>c.id);
  else if(modo==="fracos") fila=lista.filter(c=>st.fc[c.id]).sort((a,b)=>st.fc[a.id].box-st.fc[b.id].box||st.fc[a.id].due-st.fc[b.id].due).slice(0,10).map(c=>c.id);
  else { modo="revisao";
    fila=fcVencidos(lista).sort((a,b)=>st.fc[a.id].box-st.fc[b.id].box||st.fc[a.id].due-st.fc[b.id].due)
      .slice(0,limite||FC_SESS).map(c=>c.id); }
  if(!fila.length){ msg="Nada para revisar aqui agora."; render(); return false; }
  fcs={fila, pos:0, virado:false, ok:0, tot:0, modo, encerrado:false, primeiros:{}};
  msg=""; fcSalvarSessao(); render(); window.scrollTo(0,0); return true;
}
function fcResponder(nota){
  const id=fcs.fila[fcs.pos], now=Date.now(), existente=st.fc[id];
  const nova=!existente, pratica=!!existente && existente.due>now;
  const c=existente||{box:0,due:0,n:0};
  const primeiraVezNaSessao = !(fcs.primeiros && fcs.primeiros[id]);
  if(primeiraVezNaSessao){ fcs.primeiros=fcs.primeiros||{}; fcs.primeiros[id]=nota; }
  c.n++;
  if(nota===0 && fcs.fila.slice(fcs.pos+1).filter(x=>x===id).length<1) fcs.fila.splice(Math.min(fcs.pos+4,fcs.fila.length),0,id);
  if(pratica){
    /* Prática não sobe caixa nem empurra o vencimento; errar antecipa a revisão. */
    if(nota===0) c.due=Math.min(c.due, now+INT[0]);
    else if(nota===2 && primeiraVezNaSessao) fcs.ok++;
  }
  else if(nota===0){ c.box=0; c.due=now+INT[0]; }
  else if(nota===1){ c.box=Math.max(1,Math.min(5,c.box)); c.due=now+INT[c.box]; }
  else { c.box=Math.min(5,c.box+1); c.due=now+INT[c.box]; if(primeiraVezNaSessao) fcs.ok++; }
  st.fc[id]=c; if(primeiraVezNaSessao) fcs.tot++;
  if(nova){ fcDiaNovo(); st.fcDay.n++; } else if(!pratica && primeiraVezNaSessao) creditarMeta(0.25);
  tocaSequencia(); fcs.pos++; fcs.virado=false; fcSalvarSessao(); render();
}
/* Vira sem redesenhar a tela, para a animação de virada rodar no próprio cartão. */
function fcVirar(){
  const carta=$("fcCarta"); if(!carta||!fcs) return;
  fcs.virado=!fcs.virado;
  carta.classList.toggle("virado",fcs.virado);
  carta.setAttribute("aria-pressed",fcs.virado);
  carta.setAttribute("aria-label",fcs.virado?"Verso. Toque para ver a frente":"Frente. Toque para virar");
  carta.querySelector(".fc-frente").setAttribute("aria-hidden",fcs.virado);
  carta.querySelector(".fc-verso").setAttribute("aria-hidden",!fcs.virado);
  const r=document.querySelector("#vf .fc-resp"); if(r) r.hidden=!fcs.virado;
  fcSalvarSessao();
}
function flashcards(){
  const el=$("vf");
  if(fcs && fcs.pos<fcs.fila.length){
    const c=FC.find(x=>x.id===fcs.fila[fcs.pos]);
    const ctx=c.c||c.g.replace(/\s*\((versão atual|aparecem em materiais de estudo)\)/,"");
    const dica=c.s===7?"Qual produto?":"O que é?";
    el.innerHTML=`<div class="card"><div class="qtopo"><span class="note">${fcs.pos+1} de ${fcs.fila.length}</span><span><button class="btn g sm" id="fcPausa">Pausar</button> <button class="btn g sm" id="fcFim">Encerrar</button></span></div>
      <div class="bar"><i style="width:${Math.round(fcs.pos/fcs.fila.length*100)}%"></i></div>
      <div class="fc s${c.s===7?4:c.s}${fcs.virado?" virado":""}" id="fcCarta" role="button" tabindex="0" aria-pressed="${fcs.virado}" aria-label="${fcs.virado?"Verso. Toque para ver a frente":"Frente. Toque para virar"}">
        <div class="fc-in">
          <div class="fc-lado fc-frente" aria-hidden="${fcs.virado}"><span class="fc-ctx">${esc(ctx)}</span><p class="fc-f">${esc(c.f)}</p><span class="fc-dica">${dica} Toque para virar</span></div>
          <div class="fc-lado fc-verso" aria-hidden="${!fcs.virado}"><span class="fc-ctx">${esc(c.f)}</span><p class="fc-v">${esc(c.v)}</p></div>
        </div>
      </div>
      <div class="fc-resp" ${fcs.virado?"":"hidden"}><p class="pq">Você lembrava?</p><div class="cf"><button class="btn" data-n="0">Errei</button><button class="btn" data-n="1">Difícil</button><button class="btn" data-n="2">Sabia</button></div></div></div>`;
    const carta=$("fcCarta");
    carta.onclick=fcVirar;
    el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>fcResponder(+b.dataset.n));
    $("fcPausa").onclick=()=>{ msg="Flashcards pausados. Continue de onde parou quando voltar."; fcSalvarSessao(); aba("s"); window.scrollTo(0,0); };
    $("fcFim").onclick=()=>{ const b=$("fcFim");
      if(b.dataset.arm!=="1"){ b.dataset.arm="1"; b.textContent="Encerrar mesmo?"; return; }
      fcs.encerrado=true; fcs.pos=fcs.fila.length; fcSalvarSessao(); render(); };
    return;
  }
  fcDiaNovo();
  const lista=fcDoFiltro(), dev=fcVencidos(lista).length, vistos=lista.filter(c=>st.fc[c.id]).length, dom=lista.filter(c=>st.fc[c.id]&&st.fc[c.id].box>=3).length;
  const naoVistos=lista.length-vistos, meta=metaFC(), feitas=st.fcDay.n, metaOk=meta>0&&feitas>=meta;
  const botoes=[];
  if(dev) botoes.push(`<button class="btn" id="fcRev">Revisar vencidos${dev>FC_SESS?` (${FC_SESS} mais críticos)`:""}</button>`);
  if(dev>10) botoes.push(`<button class="btn g" id="fcRev10">Sessão curta (10)</button>`);
  if(naoVistos) botoes.push(`<button class="btn${dev?" g":""}" id="fcNovos">${metaOk?`Continuar com +${Math.min(blocoFC(),naoVistos)} termos novos`:meta?`Aprender termos novos (faltam ${Math.min(meta-feitas,naoVistos)} da meta)`:"Aprender termos novos"}</button>`);
  if(vistos) botoes.push(`<button class="btn g" id="fcFracos">Revisar os mais fracos</button>`);
  el.innerHTML=`<div class="card">${msg?`<p class="note" role="status">${esc(msg)}</p>`:""}${fcs&&fcs.tot?`<p class="note">${fcs.encerrado?"Sessão encerrada":"Sessão concluída"}: ${fcs.ok} de ${fcs.tot} na primeira tentativa.</p>`:""}<h2>Flashcards</h2>
    ${dev>FC_SESS?`<p><b>${dev} flashcards vencidos</b> ≈ ${Math.ceil(dev/FC_SESS)} sessões de ${FC_SESS}. Hoje, os mais críticos; o resto entra nos próximos dias, sem culpa.</p>`:""}
    <p class="note">${FC.length} termos do glossário: o termo na frente, a explicação no verso. Revisão espaçada, como no treino.</p>
    <div class="meta" id="fcSecs">${[0,1,2,3,4,5,6,7].map(k=>`<button class="chip ${fcSec===k?"y":""}" data-fs="${k}" aria-pressed="${fcSec===k}" style="min-height:44px;cursor:pointer">${k===0?"Todas":k===7?"Qual produto":"Seção "+k}</button>`).join("")}</div>
    <p>${dev} para revisar · ${naoVistos} não vistos${meta?` · meta de ${meta} novos hoje (${Math.min(feitas,meta)} de ${meta})`:" · ritmo livre, sem meta"} · ${dom} de ${lista.length} dominados</p>
    ${metaOk&&naoVistos?`<p><b>Meta de hoje cumprida.</b> Quer continuar aprendendo?</p>`:""}
    ${feitas>=80?`<p class="note">Você já fez ${feitas} termos novos hoje. Pausa também consolida; continuar é escolha sua.</p>`:""}
    <div class="row">${botoes.join("")}</div></div>`;
  el.querySelectorAll("[data-fs]").forEach(b=>b.onclick=()=>{ fcSec=+b.dataset.fs; render(); });
  const liga=(id,modo,lim)=>{ const e=$(id); if(e) e.onclick=()=>fcIniciar(modo,lim); };
  liga("fcRev","revisao"); liga("fcRev10","revisao",10); liga("fcNovos","novos"); liga("fcFracos","fracos");
}

/* Cartão único de retomada: interrupção vira pausa, nunca perda. */
function continuarHTML(){
  const itens=[];
  if(sessaoAtiva()) itens.push(["t",`Treino: questão ${Math.min(st.tr.pos+1,st.tr.base||st.tr.fila.length)} de ${st.tr.base||st.tr.fila.length}`]);
  if(fcAtiva()) itens.push(["f",`Flashcards: cartão ${fcs.pos+1} de ${fcs.fila.length}`]);
  if(st.dq && !st.dq.encerrado && st.dq.pos<st.dq.fila.length) itens.push(["d",`Pares parecidos: situação ${st.dq.pos+1} de ${st.dq.fila.length}`]);
  if(st.pv && !st.pv.fim) itens.push(["x","Prova em andamento (o relógio continua correndo)"]);
  if(st.mc && st.mi[st.mc] && !st.mi[st.mc].falhou && st.mi[st.mc].pos<(M.find(m=>m.id===st.mc)?.p.length||0))
    itens.push(["m",`Missão: ${esc(M.find(m=>m.id===st.mc).nome)}`]);
  if(!itens.length) return "";
  return `<div class="card"><h3>Continuar de onde parou</h3>${itens.map(([k,t])=>
    `<button class="lin" data-continuar="${k}"><span><b>${t}</b></span><span class="seta" aria-hidden="true">›</span></button>`).join("")}</div>`;
}
function ligarContinuar(el){
  el.querySelectorAll("[data-continuar]").forEach(b=>b.onclick=()=>{ msg=""; aba(b.dataset.continuar); window.scrollTo(0,0); });
}

/* ---------- Estudar ---------- */
function estudar(){
  diaNovo();
  const dev=pendentes().length;
  const vistas=Object.keys(st.card).length;
  /* Tópico fraco só com dados suficientes; sem dados, é "comece por aqui",
     nunca um diagnóstico inventado. */
  const temaFraco=(()=>{
    const candidatos=[];
    [...new Set(T)].forEach(t=>{ const ti=Q.map((_,i)=>i).filter(i=>T[i]===t);
      const vs=ti.filter(i=>st.card[i]), dom=ti.filter(i=>st.card[i]&&st.card[i].box>=3).length;
      const fracas=ti.filter(i=>st.card[i]&&st.card[i].box<2).length;
      if(vs.length>=2) candidatos.push({t,ti,dom,score:(fracas*2+(vs.length-dom)+(ti.length-vs.length)*0.5)/ti.length}); });
    candidatos.sort((a,b)=>b.score-a.score);
    if(candidatos.length) return {...candidatos[0], diagnostico:true};
    const t=T[Q.findIndex(q=>q.s===1)], ti=Q.map((_,i)=>i).filter(i=>T[i]===t);
    return {t,ti,dom:0,diagnostico:false};
  })();
  const ti=temaFraco.ti, td=temaFraco.dom;
  const minutos=Math.max(1,Math.round(Math.min(ti.length,SESS)*0.6));
  const meta=metaQ(), metaOk=meta>0&&metaFeitas()>=meta;
  const sub=meta?(metaOk?`Estudar, sem teto. Meta de hoje cumprida (${metaFeitas()} de ${meta}). Continue quando quiser.`
    :`Estudar, sem teto. Meta de hoje: ${meta} (${Math.min(metaFeitas(),meta)} de ${meta}, revisão conta com crédito parcial).`)
    :"Estudar, sem teto, no seu ritmo.";
  const fcDev=fcVencidos(FC).length;
  const feitas=M.filter(m=>st.mi[m.id]&&st.mi[m.id].fins>0).length;
  const dom=Object.values(st.card).filter(c=>c.box>=3).length;
  const cartoes=[
    ["f",FC.length,"Flashcards",fcDev?`${fcDev} para revisar · continue quando quiser`:"Nenhum vencido · continue aprendendo"],
    ["d",D.length,"Pares parecidos",`${D[0].a} × ${D[0].b} e outros que confundem.`],
    ["m",`${feitas}/${M.length}`,"Missões",feitas>=M.length?"Casos concluídos · refaça quando quiser":"Casos de empresa para decidir."],
    ["q",Q.length,"Questões",`Todas, em ordem de seção · ${dom} dominadas`]
  ];
  const proxHTML = dev
    ? `<button class="est-prox" id="estProx" aria-label="Revisar ${Math.min(dev,SESS)} questões vencidas">
      <span class="est-rot">Próximo passo</span>
      <span class="est-tit">Revisar ${Math.min(dev,SESS)} vencidas</span>
      <span class="est-sub">${dev>SESS?`${dev} vencidas no total ≈ ${Math.ceil(dev/SESS)} sessões; hoje, as mais críticas, o resto nos próximos dias sem culpa.`:"As que estão perto de ser esquecidas."} Cerca de ${Math.max(1,Math.round(Math.min(dev,SESS)*0.6))} min.</span>
      <span class="est-meta">${dev} ${dev===1?"revisão vencida":"revisões vencidas"}</span></button>`
    : `<button class="est-prox" id="estProx" aria-label="Treinar ${esc(temaFraco.t)}: ${ti.length} questões, cerca de ${minutos} ${minutos===1?"minuto":"minutos"}">
      <span class="est-rot">Próximo passo</span>
      <span class="est-tit">${temaFraco.diagnostico?`Treinar ${esc(temaFraco.t)}`:`Comece por aqui: ${esc(temaFraco.t)}`}</span>
      <span class="est-sub">${temaFraco.diagnostico?(td>=ti.length?"Para manter o domínio":"Seu tópico mais fraco agora, pelos seus erros"):"Primeiro tópico da Seção 1, em ordem"}. ${ti.length} ${ti.length===1?"questão":"questões"}, cerca de ${minutos} ${minutos===1?"minuto":"minutos"}.</span>
      <span class="est-bar" role="img" aria-label="${td} de ${ti.length} dominadas neste tópico"><i style="width:${ti.length?Math.round(td/ti.length*100):0}%"></i></span>
      <span class="est-meta">${td} de ${ti.length} dominadas neste tópico</span></button>`;
  $("vs").innerHTML=continuarHTML()+`<div class="card"><h2>Estudar</h2><p class="note">${esc(sub)}</p>
    ${proxHTML}
    <button class="linkb est-topicos" id="estTopicos">Ver todos os tópicos ›</button>
    <div class="est-grid">${cartoes.map(([k,num,t,estado])=>`<button class="est-card" data-ir="${k}"><span class="est-num">${esc(num)}</span><span class="est-nome">${t}</span><span class="est-estado">${esc(estado)}</span></button>`).join("")}
      <button class="est-card est-largo" data-ir="g"><span class="est-largo-txt"><span class="est-nome">Glossário</span><span class="est-estado">Busca por termo</span></span><span class="seta" aria-hidden="true">›</span></button>
    </div></div>`;
  ligarContinuar($("vs"));
  $("estProx").onclick=()=>{ msg="";
    const ok = dev ? iniciarTreino("revisao")
      : (!temaFraco.diagnostico && !vistas) ? iniciarTreino("novas")
      : iniciarTreino("topico", ti);
    if(ok){ aba("t"); window.scrollTo(0,0); } };
  $("estTopicos").onclick=()=>{ msg=""; aba("o"); window.scrollTo(0,0); };
  $("vs").querySelectorAll("[data-ir]").forEach(b=>b.onclick=()=>{ msg=""; aba(b.dataset.ir); window.scrollTo(0,0); });
}

/* ---------- Hoje ---------- */
function secaoStats(){ return Object.keys(S).map(s=>{ const qs=Q.map((_,i)=>i).filter(i=>Q[i].s==+s), d=qs.filter(i=>st.card[i]&&st.card[i].box>=3).length;
  return {s:+s, n:S[s], qs:qs.length, d, pct:qs.length?Math.round(d/qs.length*100):0}; }); }
function dominioGeral(){ return Math.round(Object.values(st.card).filter(c=>c.box>=3).length/Q.length*100); }
function inicio(){
  diaNovo();
  const el=$("vi");
  const novoUsuario=!temProgresso(st);
  /* Primeiro acesso: três perguntas puláveis e um clique até a primeira questão. */
  if(novoUsuario && !st.cfg.onb){
    const opt=(grupo,valor,rot)=>`<button class="btn ${onbSel[grupo]===valor?"":"g"} sm" data-onb="${grupo}:${valor}" aria-pressed="${onbSel[grupo]===valor}">${rot}</button>`;
    el.innerHTML=`<div class="card"><h2>Cloud Digital Leader, sem conta</h2>
      <p>Guia de prova de agosto de 2026: transformação digital, dados, IA, infraestrutura, segurança e operações. ${Q.length} questões com explicação, revisão espaçada e simulado. O progresso fica salvo neste navegador.</p>
      <p class="pq">Você já estudou para o CDL?</p>
      <div class="row" style="justify-content:flex-start">${opt("nivel","nunca","Nunca estudei")}${opt("nivel","ja","Já estudei um pouco")}${opt("nivel","explorando","Só explorando")}</div>
      <p class="pq">Quanto tempo por dia?</p>
      <div class="row" style="justify-content:flex-start">${opt("ritmo","leve","Uns 5 min")}${opt("ritmo","normal","Uns 15 min")}${opt("ritmo","intensivo","Uns 30 min")}${opt("ritmo","livre","Sem meta")}</div>
      <label class="campo">Data da prova (opcional)<input type="date" id="onbProva" value="${esc(st.cfg.prova)}"></label>
      <p class="note">A meta do dia é recomendação, não teto: batida a meta, você continua aprendendo quando quiser. Dá para mudar tudo depois em Eu.</p>
      <div class="row"><button class="btn" id="onbComecar">Começar agora</button>
      <button class="btn g" id="onbPular">Pular e só explorar</button></div>
      ${msg?`<p class="note" role="status">${esc(msg)}</p>`:""}</div>`;
    el.querySelectorAll("[data-onb]").forEach(b=>b.onclick=()=>{ const [g,v]=b.dataset.onb.split(":"); onbSel[g]=v; render(); });
    $("onbPular").onclick=()=>{ st.cfg.onb=true; msg=""; salvar(); render(); };
    $("onbComecar").onclick=()=>{
      const d=$("onbProva").value;
      if(d && !dataValida(d)){ msg="Essa data não existe no calendário; confira o dia e o mês."; render(); return; }
      st.cfg.onb=true; st.cfg.nivel=onbSel.nivel||"explorando"; st.cfg.ritmo=onbSel.ritmo||"normal";
      st.cfg.prova=d||""; msg=""; salvar();
      if(iniciarTreino("novas")){ aba("t"); window.scrollTo(0,0); }
    };
    return;
  }
  const dom=Object.values(st.card).filter(c=>c.box>=3).length;
  const aprendendo=Object.keys(st.card).length-dom;
  const dev=pendentes().length, naoVistas=Q.filter((_,i)=>!st.card[i]).length;
  const fcDev=fcVencidos(FC).length;
  const meta=metaQ(), feitas=metaFeitas(), metaOk=meta>0&&feitas>=meta;
  const emTreino=sessaoAtiva();
  const feita=m=>!!(st.mi[m.id]&&st.mi[m.id].fins>0), mProx=M.find(m=>!feita(m));
  const secs=secaoStats(), fraca=secs.slice().sort((x,y)=>x.pct-y.pct)[0];
  const passos=novoUsuario?[
    {t:"Aprender suas primeiras questões", sub:"Sem conta; o progresso fica neste navegador. Dominada é a questão que você acerta com segurança mais de uma vez.", ok:false, go:"t", acao:"novas"},
    {t:"Conhecer os flashcards", sub:`${FC.length} termos do glossário, um cartão de cada vez`, ok:false, go:"f"},
    {t:"Ver como é a prova", sub:"Simulado com cronômetro, quando quiser", ok:false, go:"x"}
  ]:[
    {t:dev?`Revisar ${dev} ${dev===1?"questão vencida":"questões vencidas"}`:"Revisões em dia",
     sub:dev?(dev>SESS?`Hoje, as ${SESS} mais críticas; o resto entra nos próximos dias, sem culpa`:"As que estão perto de ser esquecidas"):"Nenhuma revisão vencida agora",
     ok:!dev, go:"t", acao:"revisao"},
    {t:meta?`Meta de hoje: ${meta} questões`:"Aprender questões novas",
     sub:!naoVistas?"Você já viu todas as questões":metaOk?`Meta cumprida (${feitas} de ${meta}) · continuar com +${Math.min(blocoQ(),naoVistas)} quando quiser`:meta?`${feitas} de ${meta} feitas hoje${st.day.cred?" (revisão conta com crédito parcial)":""}`:`${st.day.n} novas hoje · ritmo livre`,
     ok:!naoVistas||metaOk, go:"t", acao:"novas", pct:meta?Math.min(100,feitas/meta*100):undefined, continuar:metaOk&&naoVistas>0},
    {t:"Flashcards de hoje", sub:fcDev?`${fcDev} para revisar`:(metaFC()?`Meta de ${metaFC()} termos novos hoje (${Math.min(st.fcDay.n,metaFC())} de ${metaFC()})`:"Termos do glossário, no seu ritmo"),
     ok:!fcDev && (!metaFC()||st.fcDay.n>=metaFC()), go:"f", acao:fcDev?"fc-revisao":"fc-novos"},
    mProx?{t:`Missão: ${mProx.nome}`, sub:`${mProx.p.length} decisões de negócio`, ok:false, go:"m"}:{t:"Treinar o ponto mais fraco", sub:fraca.n, ok:false, go:"o"}
  ];
  const cur=passos.findIndex(p=>!p.ok);
  const pv=st.pv&&!st.pv.fim;
  const backupVelho = temProgresso(st) && st.xp>=100 &&
    (!st.backupEm || (Date.now()-new Date(st.backupEm+"T12:00:00"))>30*DIA);
  el.innerHTML=(novoUsuario?"":`<div class="hoje-topo"><div class="linha note"><span>${dom} de ${Q.length} dominadas · ${aprendendo} aprendendo</span><span>${st.xp} XP · ${st.sq.n} ${st.sq.n===1?"dia seguido":"dias seguidos"}${st.sq.best>st.sq.n?` · melhor: ${st.sq.best}`:""}</span></div>
      <div class="tr" role="img" aria-label="${dominioGeral()}% das questões dominadas"><i style="width:${dominioGeral()}%"></i></div></div>`)
    +`<h2 class="hoje-h">Hoje</h2>${msg?`<p class="note" role="status">${esc(msg)}</p>`:""}`
    +continuarHTML()
    +`<ol class="passos">${passos.map((p,j)=>{ const atual=j===cur;
      return `<li class="${p.ok?"feito":atual?"atual":""}"><span class="pn" aria-hidden="true">${p.ok?"✓":j+1}</span><div class="pt"><b>${esc(p.t)}</b><span class="note">${esc(p.sub)}</span>${atual&&p.pct!==undefined?`<div class="tr"><i style="width:${p.pct}%"></i></div>`:""}${atual?`<button class="btn" data-hoje="${p.go}" data-acao="${p.acao||""}">${p.go==="t"&&emTreino?"Continuar":"Começar"}</button>`:p.continuar?`<button class="btn g" data-hoje="${p.go}" data-acao="${p.acao||""}">Continuar aprendendo</button>`:""}</div></li>`; }).join("")}</ol>
    ${backupVelho?`<button class="lin" data-hoje="p"><span><b>Faça uma cópia do seu progresso</b><small>${st.backupEm?"A última cópia tem mais de 30 dias":"Você ainda não fez uma cópia"} · trocar de aparelho sem cópia perde o progresso</small></span><span class="seta" aria-hidden="true">›</span></button>`:""}
    <div class="card prova-card"><div class="linha"><b>Fazer a prova</b><span class="note">quando quiser</span></div>
      <p class="note">${pv?"Você tem uma prova em andamento. O relógio continua correndo.":`Domínio geral: <b>${dominioGeral()}%</b>. A prova está sempre liberada.`}</p>
      <button class="btn g" data-hoje="x">${pv?"Voltar para a prova":"Escolher formato e começar"}</button></div>`;
  ligarContinuar(el);
  el.querySelectorAll("[data-hoje]").forEach(b=>b.onclick=()=>{
    const acao=b.dataset.acao; msg="";
    /* Treino pausado: "Continuar" volta a ele, sem tentar começar outro. */
    if(acao==="revisao"||acao==="novas"){ if(sessaoAtiva()||iniciarTreino(acao)){ aba("t"); window.scrollTo(0,0); } return; }
    if(acao==="fc-revisao"||acao==="fc-novos"){ aba("f"); fcIniciar(acao==="fc-revisao"?"revisao":"novos"); return; }
    aba(b.dataset.hoje); window.scrollTo(0,0);
  });
}

/* ---------- Abas e rotas ---------- */
const ABAS = ["i","t","x","s","o","f","q","d","m","g","p"];
const GRUPOS = ["i","t","x","e"];
const GRUPO_DE = {i:"i",t:"i",x:"x",s:"t",o:"t",f:"t",q:"t",d:"t",m:"t",g:"t",p:"e"};
const PRIMEIRA = {i:"i",t:"s",x:"x",e:"p"};
const ROTAS = {i:"inicio",t:"treino",x:"prova",s:"estudar",o:"topicos",f:"flashcards",q:"questoes",d:"duelos",m:"missoes",g:"glossario",p:"progresso"};
const ROTA_TAB = Object.fromEntries(Object.entries(ROTAS).map(([k,v])=>[v,k]));
function caminho(x){ return "/cdl/"+ROTAS[x]+(x==="q"&&st.idx<Q.length?"/"+(st.idx+1):""); }
function sincronizarURL(x, substituir){
  try{ const c=caminho(x); if(location.pathname!==c) history[substituir?"replaceState":"pushState"]({aba:x},"",c); }catch(e){}
}
function descritorFoco(){
  const e=document.activeElement;
  if(!e||e===document.body) return null;
  if(e.id) return "#"+CSS.escape(e.id);
  for(const a of ["data-o","data-c","data-po","data-mo","data-p","data-j","data-k","data-par","data-tema","data-go","data-mi","data-m","data-pv","data-f","data-fs","data-n","data-ir","data-hoje"])
    if(e.hasAttribute(a)) return `[${a}="${CSS.escape(e.getAttribute(a))}"]`;
  return null;
}
function render(){
  const sel=descritorFoco();
  ({i:inicio,t:treino,x:prova,s:estudar,o:topicos,f:flashcards,q:todas,d:duelos,m:missoes,g:glossario,p:progresso})[tab]();
  if(sel){ const e=document.querySelector(".view:not(.hide) "+sel)||document.querySelector(sel);
    if(e && !e.disabled && document.activeElement!==e) e.focus({preventScroll:true});
    else if(!e || e.disabled){
      const alvo=document.querySelector(".view:not(.hide) .ver")||document.querySelector(".view:not(.hide) #proxTr,.view:not(.hide) #prox,.view:not(.hide) #miProx,.view:not(.hide) #proxDu");
      if(alvo){ if(!alvo.hasAttribute("tabindex") && alvo.tagName!=="BUTTON") alvo.setAttribute("tabindex","-1"); alvo.focus({preventScroll:true}); }
    } }
  animarTela();
}
/* ---------- Navegação viva: foco, transições e gestos ---------- */
const DOCK = {i:0,s:1,o:1,f:1,q:1,d:1,m:1,g:1,t:2,x:3,p:4};
let ultimaTela = null, fimEntrada = 0;
/* Em tela de responder o fundo para e escurece; a entrada anima só quando a
   tela ou a questão muda, nunca a cada toque numa alternativa. */
function animarTela(){
  const provando = !!(st.pv && !st.pv.fim);
  document.body.dataset.foco = (tab==="x"&&provando) || (tab==="t"&&sessaoAtiva()) || ["q","d","m","f"].includes(tab) ? "1" : "0";
  const pos = tab==="t"&&st.tr ? st.tr.pos : tab==="x"&&st.pv ? st.pv.pos : tab==="q" ? st.idx : 0;
  const antes=ultimaTela; ultimaTela={tab,pos};
  if(!antes || (antes.tab===tab && antes.pos===pos)) return;
  const volta = antes.tab===tab ? pos<antes.pos : DOCK[tab]<DOCK[antes.tab];
  const v=$("v"+tab); ABAS.forEach(k=>$("v"+k).classList.remove("entra","entra-volta"));
  void v.offsetWidth; v.classList.add(volta?"entra-volta":"entra");
  clearTimeout(fimEntrada); fimEntrada=setTimeout(()=>v.classList.remove("entra","entra-volta"),600);
}
/* Arrastar: passo 1 é para a esquerda (avança), -1 para a direita (volta). */
function deslizar(passo){
  const clica=id=>{ const b=$(id); if(b && !b.disabled) b.click(); };
  if(tab==="x" && st.pv && !st.pv.fim) return clica(passo>0?"pProx":"pAnt");
  if(tab==="t" && sessaoAtiva()){ if(passo>0) clica("proxTr"); return; }
  if(tab==="q") return ir(st.idx+passo);
  if(["o","f","d","m","g"].includes(tab)){ if(passo<0){ aba("s"); window.scrollTo(0,0); } return; }
  const roda=["i","s","x","p"], k=roda.indexOf(tab==="t"?"i":tab), destino=roda[k+passo];
  if(k>=0 && destino){ msg=""; aba(destino); window.scrollTo(0,0); }
}
let toque = null;
addEventListener("touchstart",e=>{ toque=null; if(e.touches.length!==1) return;
  const t=e.touches[0], alvo=e.target;
  /* As bordas ficam para o gesto de voltar do aparelho. */
  if(t.clientX<24 || t.clientX>innerWidth-24) return;
  if(!alvo.closest || !alvo.closest("main") || alvo.closest("input,textarea,select,.fc,.navw,#abas,.subabas,.painel-fundo")) return;
  toque={x:t.clientX,y:t.clientY,q:Date.now()};
},{passive:true});
addEventListener("touchend",e=>{ if(!toque) return;
  const t=e.changedTouches[0], dx=t.clientX-toque.x, dy=t.clientY-toque.y, ms=Date.now()-toque.q; toque=null;
  if(Math.abs(dx)<70 || Math.abs(dx)<2*Math.abs(dy) || ms>700) return;
  deslizar(dx<0?1:-1);
},{passive:true});
function aba(x, opcoes){
  const push=!opcoes||opcoes.push!==false;
  if(x!==tab){ tmp=[]; zeraArm=false; entArm=false; }
  if(x!=="x") clearInterval(relogio);
  tab=x;
  ABAS.forEach(k=>$("v"+k).classList.toggle("hide",k!==x));
  const G=GRUPO_DE[x];
  /* No treino quem acende é o botão central, não o Hoje. */
  [...GRUPOS,"j"].forEach(k=>$("g"+k).setAttribute("aria-current",(x==="t"?"j":G)===k?"page":"false"));
  $("grupos").style.setProperty("--pos",DOCK[x]);
  $("voltaEst").hidden = G!=="t" || x==="s";
  $("modoEu").hidden = G!=="e";
  if(push) sincronizarURL(x,false);
  render();
}
function rotaAtual(){
  const m=location.pathname.match(/^\/cdl\/([a-z]+)(?:\/(\d+))?\/?$/);
  if(!m||!ROTA_TAB[m[1]]) return null;
  return {tab:ROTA_TAB[m[1]], questao:m[2]?Math.max(0,Math.min(Q.length-1,+m[2]-1)):null};
}
GRUPOS.forEach(k=>$("g"+k).onclick=()=>{ msg=""; aba(PRIMEIRA[k]); window.scrollTo(0,0); });
/* Um toque para estudar: retoma o treino ou começa o que estiver mais urgente. */
$("gj").onclick=()=>{ msg="";
  if(!st.cfg.onb && !temProgresso(st)){ aba("i"); return; }
  if(!sessaoAtiva()){ diaNovo();
    if(pendentes().length) iniciarTreino("revisao");
    else if(Q.some((_,i)=>!st.card[i])) iniciarTreino("novas"); }
  aba("t"); window.scrollTo(0,0); };
$("voltaEst").onclick=()=>{ msg="";
  /* Voltar volta: se a entrada anterior do histórico é Estudar, usa o histórico. */
  if(history.state && history.state.aba && history.state.aba!=="s" && rotaAtual()){ history.back(); return; }
  aba("s"); window.scrollTo(0,0); };
addEventListener("popstate",()=>{
  const r=rotaAtual(); if(!r) return;
  if(r.tab==="q"&&r.questao!==null){ st.idx=r.questao; tmp=[]; salvar(); }
  aba(r.tab,{push:false}); sincronizarURL(r.tab,true);
});
$("busca").addEventListener("input",glossario);
$("buscaLimpar").onclick=()=>{ $("busca").value=""; glossario(); $("busca").focus(); };
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){ const pf=$("painelQ"); if(pf&&!pf.classList.contains("hide")){ pf.classList.add("hide"); const a=$("abrePainel"); if(a) a.focus(); return; } }
  if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(tab==="f" && fcs && fcs.pos<fcs.fila.length){ if((e.key===" "||e.key==="Enter")&&document.activeElement.tagName!=="BUTTON"){ e.preventDefault(); fcVirar(); } else if(fcs.virado&&["1","2","3"].includes(e.key)) fcResponder(+e.key-1); return; }
  if(tab==="q"){ if(e.key==="ArrowLeft") ir(st.idx-1); if(e.key==="ArrowRight") ir(st.idx+1); }
  if(tab==="x" && st.pv && !st.pv.fim){ const pv=st.pv; if(e.key==="ArrowLeft"&&pv.pos>0){ pv.pos--; salvar(); render(); } if(e.key==="ArrowRight"&&pv.pos<pv.ids.length-1){ pv.pos++; salvar(); render(); } }
});

const salvo=carregar(); if(salvo) st=salvo;
for(const i in st.ans) vista[i]=st.ans[i];
fcs=st.fcs||null;
/* Outra aba estudando ao mesmo tempo: adota o progresso mais novo em vez de
   sobrescrever o trabalho da outra aba ao salvar. */
addEventListener("storage",e=>{
  if(e.key!==KEY || !e.newValue || salvarBloqueado) return;
  try{ const obj=JSON.parse(e.newValue);
    if(objetoPuro(obj) && obj.v===3){ const n=limpar(obj);
      if(n && JSON.stringify(n)!==JSON.stringify(st)){
        st=n; vista={}; for(const i in st.ans) vista[i]=st.ans[i]; fcs=st.fcs||null; tmp=[];
        msg="Progresso atualizado de outra aba."; render();
      } }
  }catch(err){}
});
/* Pede ao navegador para não apagar os dados do site por falta de uso. */
try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){}
if(salvarBloqueado) mostrarAvisoSalvar(msg||"Há um progresso guardado que não vou sobrescrever sem você decidir.",
  [["avisoBaixarQuarentena","Baixar a cópia guardada"],["avisoComecarZero","Começar do zero neste aparelho"]]);
else if(!salvar()){ /* salvar() já mostrou o aviso fixo */ }
const rota=rotaAtual();
if(rota){ if(rota.tab==="q"&&rota.questao!==null){ st.idx=rota.questao; salvar(); } aba(rota.tab,{push:false}); sincronizarURL(rota.tab,true); }
else if(st.pv && !st.pv.fim){ msg="Você tem uma prova em andamento na aba Prova."; aba("x",{push:false}); sincronizarURL("x",true); }
else { const andando=sessaoAtiva();
  if(andando && !msg) msg="Continuando o treino de onde você parou.";
  aba(andando?"t":"i",{push:false}); sincronizarURL(andando?"t":"i",true); }
}
