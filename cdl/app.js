{
const KEY = "cdl_estudo_v3", OLD = "cdl_estudo_v2";
const MIN = 6e4, DIA = 864e5;
const INT = [10*MIN, DIA, 3*DIA, 7*DIA, 16*DIA, 35*DIA];
const NOVOS = 10, SESS = 20;
const CONF = ["Tenho certeza","Acho que sim","Chutei"];
const APOSTA = [[3,-3],[2,-1],[1,0]];
const PROVAS = {c:{nome:"Completa",n:{1:9,2:9,3:9,4:9,5:9,6:5},min:90}, r:{nome:"Rápida",n:{1:5,2:5,3:5,4:5,5:5,6:3},min:50}};
const SITE = "https://estudos-certificacoes.vercel.app/cdl/";
const $ = id => document.getElementById(id);
const L = ["A","B","C","D","E"];
const hoje = () => { const d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
const ontem = () => { const d=new Date(Date.now()-DIA); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
const xpNivel = k => 150*k*(k+1)/2;
function tocaSequencia(){ const h=hoje(); if(st.sq.last===h) return; st.sq.n = st.sq.last===ontem() ? st.sq.n+1 : 1; st.sq.best=Math.max(st.sq.best,st.sq.n); st.sq.last=h; }
const novo = () => ({v:3, idx:0, ans:{}, ord:{}, card:{}, day:{d:"",n:0}, tr:null, du:{}, dq:null, pv:null, ph:[], mi:{}, mc:null,
  cfg:{mv:true, da:true}, mo:{c:0,t:0}, pts:0, cal:{0:{c:0,t:0},1:{c:0,t:0},2:{c:0,t:0}}, rl:{best:0,runs:0,last:0}, cv:{}, lv:0, xp:0, sq:{n:0,best:0,last:""}, nome:"", am:null, amr:null});
let st = novo(), tmp = [], zeraArm = false, entArm = false, msg = "", tab = "t", vista = {}, filtro = 0, verTodas = false, relogio = null;
let rl = null, rlTimer = null, convite = null, cmpAmigo = null, buscaPares = "", buscaCartas = "", buscaTemas = "", impArm = false, impPendente = null;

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
const cod = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const decodUm = t => { try{ t=t.replace(/-/g,"+").replace(/_/g,"/"); while(t.length%4) t+="="; return JSON.parse(decodeURIComponent(escape(atob(t)))); }catch(e){ return null; } };
/* Aceita código puro, link com ?duelo= e a mensagem completa que o próprio site gera. */
const decod = s => {
  const txt=String(s||"").trim();
  const direto=decodUm(txt.replace(/^.*[?&]duelo=/,"").replace(/[&#].*$/,""));
  if(direto && typeof direto==="object") return direto;
  const candidatos=txt.match(/[A-Za-z0-9_-]{16,}/g)||[];
  for(const c of candidatos){ const o=decodUm(c); if(o && typeof o==="object" && (Array.isArray(o.i)||Array.isArray(o.r))) return o; }
  return null;
};
const normTxt = s => String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const objetoPuro = x => !!x && typeof x==="object" && !Array.isArray(x);
function anunciar(txt){ const e=document.getElementById("anuncio"); if(e){ e.textContent=""; requestAnimationFrame(()=>{ e.textContent=txt; }); } }

/* ---------- Salvar e carregar ---------- */
function salvar(){ try{ localStorage.setItem(KEY, JSON.stringify(st)); return true; }catch(e){ return false; } }
function sanitizarResposta(i, a){
  if(!Q[i] || !objetoPuro(a) || !Array.isArray(a.sel)) return null;
  const sel=[...new Set(a.sel.filter(x=>Number.isInteger(x)&&x>=0&&x<Q[i].o.length))];
  if(!sel.length || sel.length>Q[i].k) return null;
  const conf=[0,1,2].includes(a.conf)?a.conf:null;
  const ok=sel.length===Q[i].k && acertou(i,sel);
  const r={sel, ok, conf, pts:conf===null?0:APOSTA[conf][ok?0:1]};
  if(objetoPuro(a.mv) && Number.isInteger(a.mv.alvo) && a.mv.alvo>=0 && a.mv.alvo<Q[i].o.length && Array.isArray(a.mv.opts) && a.mv.opts.every(x=>Number.isInteger(x)&&x>=0&&x<Q[i].o.length))
    r.mv={alvo:a.mv.alvo, opts:a.mv.opts.slice(0,4), pick:(a.mv.pick===null||a.mv.pick===-1||a.mv.opts.includes(a.mv.pick))?a.mv.pick:null};
  if(objetoPuro(a.da) && Number.isInteger(a.da.o) && a.da.o>=0 && a.da.o<Q[i].o.length) r.da={o:a.da.o, ver:!!a.da.ver};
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
  if(s.day && typeof s.day.d==="string") n.day={d:s.day.d, n:naoNeg(s.day.n)};
  if(s.tr && idsOk(s.tr.fila) && s.tr.fila.length){
    const pos=Math.max(0,Math.min(s.tr.fila.length,s.tr.pos|0));
    let cur=null; const qi=s.tr.fila[pos];
    if(pos<s.tr.fila.length){ const r=sanitizarResposta(qi,s.tr.cur); if(r && r.sel.length===Q[qi].k && r.conf!==null) cur=r; }
    n.tr={fila:s.tr.fila, pos, cur, ok:naoNeg(s.tr.ok), ch:naoNeg(s.tr.ch), tot:naoNeg(s.tr.tot), pts:s.tr.pts|0};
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
    n.dq={fila:s.dq.fila.map(par=>[par[0],par[1]]), pos, cur, ok:naoNeg(s.dq.ok), tot:naoNeg(s.dq.tot)};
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
  if(s.cfg){ if(typeof s.cfg.mv==="boolean") n.cfg.mv=s.cfg.mv; if(typeof s.cfg.da==="boolean") n.cfg.da=s.cfg.da; }
  if(objetoPuro(s.mo)) n.mo={t:naoNeg(s.mo.t), c:Math.min(naoNeg(s.mo.c),naoNeg(s.mo.t))};
  if(num(s.pts)) n.pts=s.pts|0;
  if(objetoPuro(s.cal)) for(const k of [0,1,2]) if(objetoPuro(s.cal[k])) n.cal[k]={t:naoNeg(s.cal[k].t), c:Math.min(naoNeg(s.cal[k].c),naoNeg(s.cal[k].t))};
  if(objetoPuro(s.rl)) n.rl={best:naoNeg(s.rl.best), runs:naoNeg(s.rl.runs), last:naoNeg(s.rl.last)};
  for(const k in (s.cv||{})) if(C.some(c=>c.id===k)) n.cv[k]=true;
  if(num(s.lv)) n.lv=Math.max(0,Math.min(CARGOS.length-1,s.lv|0));
  if(typeof s.nome==="string") n.nome=s.nome.slice(0,30);
  if(s.am && idsOk(s.am.ids) && s.am.ids.length){
    const sel={}; for(const k in (objetoPuro(s.am.sel)?s.am.sel:{})){ const i=+k; if(s.am.ids.includes(i)&&Array.isArray(s.am.sel[k])) sel[i]=[...new Set(s.am.sel[k].filter(x=>Number.isInteger(x)&&x>=0&&x<Q[i].o.length))].slice(0,Q[i].k); }
    n.am={ids:s.am.ids, pos:Math.max(0,Math.min(s.am.pos|0,s.am.ids.length-1)), sel, ini:num(s.am.ini)?s.am.ini:Date.now(), de:typeof s.am.de==="string"?s.am.de.slice(0,30):"", fim:objetoPuro(s.am.fim)&&num(s.am.fim.t)?{t:s.am.fim.t}:null};
  }
  if(resultadoOk(s.amr)) n.amr={i:s.amr.i,r:s.amr.r,t:num(s.amr.t)?s.amr.t:0,n:typeof s.amr.n==="string"?s.amr.n.slice(0,30):""};
  if(resultadoOk(s.amEu)) n.amEu={i:s.amEu.i,r:s.amEu.r,t:num(s.amEu.t)?s.amEu.t:0,n:typeof s.amEu.n==="string"?s.amEu.n.slice(0,30):""};
  if(typeof s.amDesafio==="string" && s.amDesafio.length<400) n.amDesafio=s.amDesafio;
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
const temProgresso = x => Object.keys(x.ans).length>0 || Object.keys(x.card).length>0 || x.pts!==0 || x.ph.length>0 || Object.keys(x.cv).length>0 || Object.values(x.mi).some(m=>m.fins>0||m.pos>0);
function carregar(){
  try{ const bruto=localStorage.getItem(KEY), obj=JSON.parse(bruto||"null");
    if(objetoPuro(obj) && obj.v===3){ const v3=limpar(obj); if(v3) return v3; }
    else if(objetoPuro(obj) && Number.isFinite(obj.v) && obj.v>3){
      try{ localStorage.setItem(KEY+"_backup_v"+obj.v, bruto); }catch(e){}
      msg="Encontrei um progresso de uma versão mais nova do site e guardei uma cópia de segurança sem apagá-lo.";
    }
  }catch(e){}
  try{ const v2=JSON.parse(localStorage.getItem(OLD)||"null");
    if(!objetoPuro(v2) || ![undefined,2].includes(v2.v)) return null;
    const n=limpar(v2); if(!n) return null;
    for(const i in n.ans){ const ok=n.ans[i].ok; n.card[i]={box:ok?1:0, due:Date.now()+(ok?DIA:0), n:1, ch:0, er:ok?0:1}; }
    msg="Trouxe as respostas da versão anterior para a revisão espaçada."; return n; }catch(e){ return null; }
}

/* ---------- Avisos, cartas e carreira ---------- */
let avisoT=null;
function aviso(txt){ const t=$("toast"); if(!t) return; t.innerHTML=`<svg class="tsel" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg><span>${txt}</span>`; t.classList.add("on"); clearTimeout(avisoT); avisoT=setTimeout(()=>t.classList.remove("on"),4200); }
const cartaLivre = c => c.q.every(i=>st.card[i] && st.card[i].box>=2);
function novasCartas(){
  const novas=C.filter(c=>!st.cv[c.id] && cartaLivre(c));
  novas.forEach(c=>st.cv[c.id]=true);
  return novas;
}
function stats(){
  const d=Object.values(st.card).filter(c=>c.box>=3).length;
  const mi=M.filter(m=>st.mi[m.id] && st.mi[m.id].fins>0).length;
  const pv=Math.max(0,...st.ph.map(h=>h.pct)), pvc=Math.max(0,...st.ph.filter(h=>h.tipo==="c").map(h=>h.pct));
  return {d,mi,pv,pvc};
}
function reqs(k){
  const r=CARGOS[k], s=stats(), out=[];
  if(r.d) out.push([`${r.d} questões dominadas`, s.d>=r.d, `${s.d}/${r.d}`]);
  if(r.mi) out.push([`${r.mi} ${r.mi>1?"missões concluídas":"missão concluída"}`, s.mi>=r.mi, `${s.mi}/${r.mi}`]);
  if(r.pv) out.push([`Nota ${r.pv}% ou mais em ${r.pvc?"uma prova completa":"uma prova"}`, (r.pvc?s.pvc:s.pv)>=r.pv, `${r.pvc?s.pvc:s.pv}%`]);
  return out;
}
const cargoAtual = () => { let k=0; for(let j=1;j<CARGOS.length;j++){ if(reqs(j).every(r=>r[1])) k=j; else break; } return k; };
function checar(){
  const novas=novasCartas(), k=cargoAtual(); let txt=[];
  if(novas.length) txt.push(`Nova carta: <b>${novas.map(c=>c.n).join(", ")}</b>`);
  if(k>st.lv){ st.lv=k; txt.push(`Promoção: você agora é <b>${CARGOS[k].n}</b>`); }
  if(txt.length){ aviso(txt.join("<br>")); festa(34); }
}

/* ---------- Registro de respostas e apostas ---------- */
function diaNovo(){ if(st.day.d!==hoje()) st.day={d:hoje(), n:0}; }
function cartao(i, ok, conf){
  const now=Date.now(), c=st.card[i]||{box:0,due:0,n:0,ch:0,er:0};
  c.n++;
  if(!ok){ c.box=0; c.er++; c.due=now+INT[0]; }
  else if(conf===2){ c.ch++; c.box=Math.min(c.box,1); c.due=now+INT[0]; }
  else { c.box=Math.min(5, c.box+(conf===0?2:1)); c.due=now+INT[c.box]; }
  st.card[i]=c;
}
function registrar(i, sel, conf){
  const ok = acertou(i,sel);
  const pts = APOSTA[conf][ok?0:1];
  const a = {sel:[...sel], ok, conf, pts};
  st.pts += pts; st.cal[conf].t++; if(ok) st.cal[conf].c++;
  if(ok) st.xp += 10; tocaSequencia();
  if(st.cfg.mv){
    const erradas=[...Q[i].o.keys()].filter(o=>!certo(i,o));
    const alvo = sel.find(o=>!certo(i,o)) ?? erradas[Math.floor(Math.random()*erradas.length)];
    const outras = shuffle(erradas.filter(o=>o!==alvo)).slice(0,2);
    a.mv = {alvo, opts:shuffle([alvo,...outras]), pick:null};
  }
  if(ok && st.cfg.da && DA[i]) a.da = {o:DA[i][0], ver:false};
  st.ans[i]=a; cartao(i, ok, conf);
  anunciar((ok?"Resposta certa. ":"Resposta errada. ")+sinal(pts)+" pontos.");
  if(ok) festa(conf===2?8:22); flutua(pts);
  checar();
  return a;
}

/* ---------- Questão (treino e lista) ---------- */
function questaoHTML(i, a, sel){ return `<div class="qz s${Q[i].s}">`+questaoHTML0(i,a,sel)+`</div>`; }
function questaoHTML0(i, a, sel){
  const q=Q[i], ord=ordem(i), ms=q.k===2;
  const desafio = a && a.mv && a.mv.pick===null;
  let h=`<div class="meta">${secChip(q.s)}<span class="chip">${T[i]}</span><span class="chip">${ms?"Escolha DUAS":"Escolha UMA"}</span>${st.card[i]?`<span class="chip">Nível ${st.card[i].box} de 5</span>`:`<span class="chip">Nova</span>`}</div>
  <div class="q">${q.q}</div>`;
  ord.forEach((o,pos)=>{
    const [txt,ex]=q.o[o], c=certo(i,o), s=sel.includes(o);
    let cls="op"; if(a){ if(c) cls+=" ok"; else if(s) cls+=" no"; } else if(s) cls+=" sel";
    h+=`<button class="${cls}" data-o="${o}" aria-pressed="${sel.includes(o)}" ${a?"disabled":""}><b>${L[pos]}</b><span>${txt}</span></button>`;
    if(a && !desafio) h+=`<div class="ex ${c?"ok":(s?"no":"")}"><strong>${c?"Correta.":"Incorreta."}</strong> ${ex}</div>`;
  });
  if(!a){
    if(sel.length===q.k) h+=`<p class="pq">Quanto você aposta?</p><div class="cf">${CONF.map((t,c)=>`<button class="btn" data-c="${c}"><span>${t}</span><small>${sinal(APOSTA[c][0])} / ${sinal(APOSTA[c][1])}</small></button>`).join("")}</div>`;
    else h+=`<p class="note">${ms?`Marque duas alternativas (${sel.length}/2) e depois aposte.`:"Escolha uma alternativa e depois aposte na sua confiança. Dá para trocar antes de apostar."}</p>`;
    return h;
  }
  const t = a.ok ? (a.conf===2?"Acertou no chute. Conta como lacuna: a questão volta logo.":a.conf===0?"Acertou com segurança.":"Acertou. Volta em alguns dias para consolidar.")
                 : (a.conf===0?"Errou com certeza: sinal de conceito trocado.":"Errou. A questão volta daqui a pouco.");
  h+=`<div class="ver ${a.ok&&a.conf!==2?"ok":"no"}">${selo(a.ok,a.conf)}<span>${t}${Number.isFinite(a.pts)?` <span class="pts ${a.pts>0?"up":a.pts<0?"dn":""}">${sinal(a.pts)} pontos</span>`:""}</span></div>`;
  if(desafio){
    const al=Q[i].o[a.mv.alvo][0];
    h+=`<div class="mv"><p class="pq">Errar com motivo: por que «${al}» não serve aqui?</p>
      ${a.mv.opts.map((o,k)=>`<button class="op" data-m="${o}"><b>${k+1}</b><span>${Q[i].o[o][1]}</span></button>`).join("")}
      <div class="row" style="margin-top:4px"><span class="note">Depois você vê a explicação de todas as alternativas.</span><button class="btn g sm" data-m="-1">Pular</button></div></div>`;
    return h;
  }
  if(a.mv && a.mv.pick!==null && a.mv.pick!==-1) h+=`<p class="note">${a.mv.pick===a.mv.alvo?"Motivo certo.":"Motivo errado: a explicação que você escolheu é de outra alternativa."}</p>`;
  if(a.da){
    const al=Q[i].o[a.da.o][0];
    h+=`<div class="da"><p class="pq">Advogado do diabo</p><p>O que teria que mudar no cenário para «${al}» ser a resposta certa?</p>
      ${a.da.ver?`<p class="dar">${DA[i][1]}</p>`:`<button class="btn g sm" data-da="1">Pensei. Mostrar a resposta</button>`}</div>`;
  }
  const rel = D.filter(d=>{ const tx=q.q+" "+q.o.map(o=>o[0]).join(" "); return tx.includes(d.a)&&tx.includes(d.b); });
  if(rel.length) h+=`<div class="row" style="margin-top:12px">${rel.map(d=>`<button class="btn g sm" data-duelo="${d.id}">Duelo: ${d.a} × ${d.b}</button>`).join("")}</div>`;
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
  document.querySelectorAll(raiz+"[data-m]").forEach(b=>b.onclick=()=>{
    const m=+b.dataset.m; a.mv.pick=m;
    if(m!==-1){ st.mo.t++; if(m===a.mv.alvo) st.mo.c++; }
    salvar(); render();
  });
  document.querySelectorAll(raiz+"[data-da]").forEach(b=>b.onclick=()=>{ a.da.ver=true; salvar(); render(); });
  document.querySelectorAll(raiz+"[data-duelo]").forEach(b=>b.onclick=()=>{ iniciarDuelo([b.dataset.duelo]); aba("d"); });
}
const aguardandoMotivo = a => a && a.mv && a.mv.pick===null;

/* ---------- Treino do dia ---------- */
function pendentes(){ const now=Date.now(); return Object.keys(st.card).map(Number).filter(i=>st.card[i].due<=now).sort((a,b)=>st.card[a].due-st.card[b].due); }
function iniciarTreino(extra, ids){
  diaNovo();
  let fila;
  if(ids) fila=shuffle(ids);
  else {
    const dev=pendentes().slice(0,SESS);
    const vagas=Math.max(0, Math.min(NOVOS-st.day.n, SESS-dev.length));
    const novas=intercalar(shuffle(Q.map((_,i)=>i).filter(i=>!st.card[i]))).slice(0,vagas);
    fila=intercalar(dev.concat(novas));
    if(!fila.length && extra) fila=intercalar(Object.keys(st.card).map(Number).sort((a,b)=>st.card[a].box-st.card[b].box||st.card[a].due-st.card[b].due).slice(0,10));
  }
  st.tr={fila, pos:0, cur:null, ok:0, ch:0, tot:0, pts:0};
  tmp=[]; salvar(); render();
}
function treino(){
  diaNovo();
  const el=$("vt"), tr=st.tr;
  if(!tr || tr.pos>=tr.fila.length){
    const dev=pendentes().length, novasDisp=Math.min(NOVOS-st.day.n, Q.filter((_,i)=>!st.card[i]).length);
    const prox=Object.values(st.card).filter(c=>c.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
    let h=`<div class="card">`;
    h+= tr && tr.tot ? `<h2>Treino concluído</h2><p>${tr.tot} respostas, ${tr.ok} acertos com confiança, ${tr.ch} no chute. Saldo da sessão: <b>${sinal(tr.pts||0)} pontos</b>.</p>` : `<h2>Sua sessão de hoje</h2>`;
    const dom=Object.values(st.card).filter(c=>c.box>=3).length;
    const cartasN=C.filter(c=>st.cv[c.id]).length, missoesN=M.filter(m=>st.mi[m.id]&&st.mi[m.id].fins>0).length;
    const passo = dev ? `Revisar as ${dev} questões vencidas` : (novasDisp>0 ? `Aprender ${Math.max(0,novasDisp)} questões novas` : (prox?`Descansar: a próxima revisão vence ${quando(prox.due)}`:"Treinar as mais fracas"));
    h+=`<div class="jornada">
      <p class="pq">Onde você está</p><p>${dom} de ${Q.length} questões dominadas · cargo de ${CARGOS[st.lv].n} · ${st.pts} pontos.</p>
      <p class="pq">Seu próximo passo de hoje</p><p><b>${passo}.</b></p>
      <p class="pq">O que você já conquistou</p><p>${cartasN} de ${C.length} cartas · ${missoesN} de ${M.length} missões concluídas.</p>
    </div>`;
    h+=heroMandala(st)+`<div class="kp"><div><span class="n">${dev}</span><span class="note">revisões vencidas</span></div><div><span class="n">${Math.max(0,novasDisp)}</span><span class="note">novas hoje (até ${NOVOS})</span></div><div><span class="n">${st.pts}</span><span class="note">pontos · ${CARGOS[st.lv].n}</span></div></div>
    <p class="note">Antes de cada resposta você aposta na sua confiança: certeza vale +3 ou −3, «acho que sim» +2 ou −1, chute +1 ou 0. Erros e chutes voltam na mesma sessão. Acertando com certeza, a questão volta em 3 dias, depois 16 e 35. Acertando com «acho que sim», volta em 1, 3, 7, 16 e 35 dias.</p>`;
    h+= (dev||novasDisp>0) ? `<div class="row"><button class="btn" id="iniTr">Começar treino</button></div>`
       : `<p>Nada pendente agora.${prox?` A próxima revisão vence ${quando(prox.due)}.`:""}</p><div class="row"><button class="btn" id="extTr">Treinar as mais fracas mesmo assim</button></div>`;
    el.innerHTML=h+`</div>`+ferramentas();
    const a=$("iniTr"); if(a) a.onclick=()=>iniciarTreino(false);
    const b=$("extTr"); if(b) b.onclick=()=>iniciarTreino(true);
    ligarFerramentas(); return;
  }
  const i=tr.fila[tr.pos], a=tr.cur;
  el.innerHTML=`<div class="card">${arcadeTreino(tr)}<div class="row" style="margin:0 0 6px"><span class="note">Rodada ${tr.pos+1} de ${tr.fila.length} · +10 XP por acerto</span><button class="btn g sm" id="fimTr">Encerrar treino</button></div>
    <div class="bar"><i style="width:${Math.round(tr.pos/tr.fila.length*100)}%"></i></div>
    ${questaoHTML(i,a,a?a.sel:tmp)}
    ${a&&!aguardandoMotivo(a)?`<div class="row"><span></span><button class="btn" id="proxTr">Próxima →</button></div>`:""}</div>`+ferramentas();
  ligarQuestao(i, conf=>{
    if(tr.cur) return;
    const nova=!st.card[i];
    const r=registrar(i,tmp,conf); tr.cur=r; tr.tot++; tr.pts=(tr.pts||0)+r.pts;
    if(nova) st.day.n++;
    if(r.ok && conf!==2) tr.ok++;
    if(r.ok && conf===2) tr.ch++;
    if(!r.ok || conf===2){ const depois=tr.fila.slice(tr.pos+1).filter(x=>x===i).length; if(depois<2) tr.fila.splice(Math.min(tr.pos+4,tr.fila.length),0,i); }
    tmp=[]; salvar(); render();
  }, a);
  const p=$("proxTr"); if(p) p.onclick=()=>{ tr.pos++; tr.cur=null; tmp=[]; salvar(); render(); window.scrollTo(0,0); };
  $("fimTr").onclick=()=>{ tr.pos=tr.fila.length; tr.cur=null; tmp=[]; salvar(); render(); };
  ligarFerramentas();
}

/* ---------- Modo prova ---------- */
function iniciarProva(tipo){
  const P=PROVAS[tipo]; let ids=[];
  for(const s in P.n) ids=ids.concat(shuffle(Q.map((_,i)=>i).filter(i=>Q[i].s==+s)).slice(0,P.n[s]));
  ids=shuffle(ids); ids.forEach(i=>{ st.ord[i]=shuffle([...Q[i].o.keys()]); });
  st.pv={tipo, ids, sel:{}, mark:{}, pos:0, ini:Date.now(), dur:P.min*MIN, fim:null};
  entArm=false; verTodas=false; salvar(); render();
}
function entregar(porTempo){
  const pv=st.pv; if(!pv || pv.fim) return;
  const sec={}; let ok=0;
  pv.ids.forEach(i=>{ const s=Q[i].s, sel=pv.sel[i]||[], c=acertou(i,sel); sec[s]=sec[s]||[0,0]; sec[s][1]++; if(c){ sec[s][0]++; ok++; }
    else { const k=st.card[i]||{box:0,due:0,n:0,ch:0,er:0}; k.box=0; k.due=Date.now(); k.er++; k.n++; st.card[i]=k; } });
  const pct=Math.round(ok/pv.ids.length*100);
  pv.fim={t:Date.now(), ok, pct, sec, tempo:Math.min(Date.now()-pv.ini, pv.dur), porTempo:!!porTempo}; anunciar(`Prova entregue. ${ok} de ${pv.ids.length} certas, ${pct} por cento.`);
  st.ph.push({t:Date.now(), tipo:pv.tipo, n:pv.ids.length, ok, pct, sec}); st.ph=st.ph.slice(-20);
  entArm=false; checar(); salvar(); render(); window.scrollTo(0,0);
}
function prova(){
  const el=$("vx"), pv=st.pv;
  clearInterval(relogio);
  if(!pv){
    const hist=st.ph.slice(-5).reverse();
    el.innerHTML=`<div class="card"><h2>Simulado com cronômetro</h2>
      <p>Simula o exame: questões sorteadas conforme o peso das seções, cronômetro e nenhum gabarito até você entregar. Dá para marcar questões e revisar antes de entregar.</p>
      <div class="fmt"><span>Completa: 50 questões · 90 min</span><span>Rápida: 28 questões · 50 min</span><span>Sem gabarito até entregar</span><span>Dá para marcar e revisar</span></div>
      <p class="note">As erradas entram na fila do Treino do dia. O Google não divulga nota de corte para esta prova; use a nota por seção para ver onde estudar.</p>
      ${hist.length?`<p>Último resultado: <b>${hist[0].pct}%</b> (${hist[0].ok} de ${hist[0].n}) na prova ${PROVAS[hist[0].tipo]?PROVAS[hist[0].tipo].nome.toLowerCase():""}, em ${new Date(hist[0].t).toLocaleDateString("pt-BR")}.</p>`:`<p class="note">Você ainda não fez nenhuma prova. Comece pela rápida para sentir o formato.</p>`}
      <div class="kp">${Object.entries(PROVAS).map(([k,P])=>`<div><span class="n">${Object.values(P.n).reduce((a,b)=>a+b,0)}</span><span class="note">questões em ${P.min} min</span><div class="row" style="margin-top:10px"><button class="btn" data-pv="${k}">Prova ${P.nome.toLowerCase()}</button></div></div>`).join("")}</div>
      ${hist.length?`<h3>Últimas provas</h3>${hist.map(h=>`<p>${new Date(h.t).toLocaleDateString("pt-BR")} · ${PROVAS[h.tipo]?PROVAS[h.tipo].nome:""}: <b>${h.pct}%</b> (${h.ok} de ${h.n})</p>`).join("")}`:""}</div>`;
    el.querySelectorAll("[data-pv]").forEach(b=>b.onclick=()=>iniciarProva(b.dataset.pv));
    return;
  }
  if(pv.fim) return resultadoProva(el, pv);
  const resta=pv.dur-(Date.now()-pv.ini);
  if(resta<=0) return entregar(true);
  const i=pv.ids[pv.pos], q=Q[i], sel=pv.sel[i]||[], ms=q.k===2;
  const resp=pv.ids.filter(j=>(pv.sel[j]||[]).length===Q[j].k).length;
  el.innerHTML=`<div class="card">
    <div class="row" style="margin:0 0 6px"><span class="note">Questão ${pv.pos+1} de ${pv.ids.length} · ${resp} respondidas</span><span class="tempo" id="tempo">${mmss(resta)}</span></div>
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
      <button class="btn ${entArm?"w":""}" id="pEnt">${entArm?"Toque de novo para entregar":"Entregar prova"}</button>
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
  relogio=setInterval(()=>{ const r=pv.dur-(Date.now()-pv.ini); const e=$("tempo"); if(e) e.textContent=mmss(r); if(r<=0){ clearInterval(relogio); entregar(true); } },1000);
}
function revisaoHTML(i, sel, rotulo){
  const ok=acertou(i,sel);
  return `<div class="card"><div class="meta"><span class="chip ${ok?"":"y"}">${rotulo||(ok?"Certa":"Errada")}</span><span class="chip">${T[i]}</span></div><div class="q">${Q[i].q}</div>
    ${ordem(i).map((o,pos)=>{ const c=certo(i,o), s=sel.includes(o); return `<div class="op ${c?"ok":(s?"no":"")}"><b>${L[pos]}</b><span>${Q[i].o[o][0]}</span></div><div class="ex ${c?"ok":(s?"no":"")}"><strong>${c?"Correta.":"Incorreta."}</strong> ${Q[i].o[o][1]}</div>`; }).join("")}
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
  h+=`<p class="note">${err.length} erradas foram para a fila do Treino do dia.</p>
    <div class="row"><button class="btn" id="novaPv">Nova prova</button><button class="btn g" id="verT">${verTodas?"Mostrar só as erradas":"Mostrar todas as questões"}</button></div></div>`;
  h+=lista.map(i=>revisaoHTML(i, pv.sel[i]||[])).join("");
  el.innerHTML=h;
  $("novaPv").onclick=()=>{ st.pv=null; salvar(); render(); };
  $("verT").onclick=()=>{ verTodas=!verTodas; render(); };
}

/* ---------- Todas as questões ---------- */
function ir(n){ st.idx=Math.max(0,Math.min(Q.length,n)); tmp=[]; msg=""; zeraArm=false; salvar(); if(tab==="q") sincronizarURL("q",false); render(); window.scrollTo(0,0); }
function todas(){
  const el=$("vq"), feitas=Object.keys(st.ans).length;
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
      <div class="row"><button class="btn g" id="abrePainel">Ir para outra questão</button><button class="btn g" id="ant">← Anterior</button><button class="btn" id="verPr">Ver progresso</button></div></div>`+ferramentas()+painel;
  } else {
    const i=st.idx, a=vista[i]||null;
    const posSecao=Q.slice(0,i+1).filter(q=>q.s===Q[i].s).length, totSecao=Q.filter(q=>q.s===Q[i].s).length;
    el.innerHTML=`<div class="card"><div class="row" style="margin:0 0 6px"><span class="note">Questão ${i+1} de ${Q.length} · ${posSecao}ª de ${totSecao} da seção ${Q[i].s} · ${feitas} respondidas · ${st.pts} pontos</span><button class="btn g sm" id="abrePainel" aria-haspopup="dialog" aria-controls="painelQ">Ir para outra questão</button></div>
      ${questaoHTML(i,a,a?a.sel:tmp)}
      <div class="row"><button class="btn g" id="ant" ${i===0?"disabled":""}>← Anterior</button>
      ${a&&!aguardandoMotivo(a)?`<button class="btn g" id="refaz">Refazer</button>`:""}
      <button class="btn" id="prox">${i===Q.length-1?"Terminar →":(a?"Próxima →":"Pular →")}</button></div></div>`+ferramentas()+painel;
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
  on("ant",()=>ir(st.idx-1)); on("prox",()=>ir(st.idx+1)); on("verPr",()=>aba("p"));
  on("refaz",()=>{ delete vista[st.idx]; st.ord[st.idx]=shuffle([...Q[st.idx].o.keys()]); tmp=[]; salvar(); render(); });
  ligarFerramentas();
}

/* ---------- Duelos: pares, relâmpago e amigo ---------- */
function iniciarDuelo(ids){
  let itens=[];
  if(ids){ D.filter(d=>ids.includes(d.id)).forEach(d=>d.p.forEach((_,k)=>itens.push([d.id,k]))); itens=shuffle(itens); }
  else {
    const taxa=d=>{const s=st.du[d.id]; return s&&s.t?s.c/s.t:-1;};
    [...D].sort((a,b)=>taxa(a)-taxa(b)).slice(0,6).forEach(d=>shuffle(d.p.map((_,k)=>k)).slice(0,2).forEach(k=>itens.push([d.id,k])));
    itens=shuffle(itens).slice(0,10);
  }
  st.dq={fila:itens, pos:0, cur:null, ok:0, tot:0}; salvar();
}
const todosPares = () => D.flatMap(d=>d.p.map((_,k)=>[d.id,k]));
function iniciarRelampago(){
  rl={fim:Date.now()+60000, pts:0, combo:0, maxc:0, ok:0, tot:0, fila:shuffle(todosPares()), pos:0, flash:null, acabou:false};
  render();
  clearInterval(rlTimer);
  rlTimer=setInterval(()=>{ const r=rl.fim-Date.now(); const e=$("rlT"); if(e) e.textContent=Math.max(0,Math.ceil(r/1000)); atualizaRl(r); if(r<=0) fimRelampago(); },200);
}
function fimRelampago(){
  clearInterval(rlTimer); if(!rl || rl.acabou) return;
  rl.acabou=true; st.rl.runs++; st.rl.last=rl.pts; const rec=rl.pts>st.rl.best; if(rec) st.rl.best=rl.pts;
  rl.recorde=rec; salvar(); render();
}
function respRelampago(j){
  if(!rl || rl.acabou) return;
  const [id,k]=rl.fila[rl.pos%rl.fila.length], d=D.find(x=>x.id===id), cor=d.p[k][1], ok=j===cor;
  rl.tot++;
  if(ok){ rl.combo++; rl.ok++; rl.maxc=Math.max(rl.maxc,rl.combo); rl.pts+= rl.combo>=6?3:rl.combo>=3?2:1; }
  else { rl.combo=0; rl.fim-=3000; }
  const s=st.du[id]||{c:0,t:0}; s.t++; if(ok) s.c++; st.du[id]=s;
  rl.flash={ok, txt: ok?"":`${cor?d.b:d.a}`}; anunciar(ok?"Certo.":`Errado. Era ${cor?d.b:d.a}.`);
  rl.pos++; render();
}
function novoDesafio(){
  const ids=intercalar(shuffle(Q.map((_,i)=>i))).slice(0,10);
  return cod({v:1, i:ids, n:st.nome||""});
}
function iniciarAmigo(ids, de){
  ids.forEach(i=>{ st.ord[i]=shuffle([...Q[i].o.keys()]); });
  st.am={ids, pos:0, sel:{}, ini:Date.now(), de:de||"", fim:null}; salvar(); render(); window.scrollTo(0,0);
}
async function compartilhar(titulo, texto, url){
  const tudo=`${texto}\n${url}`;
  try{ if(navigator.share){ await navigator.share({title:titulo, text:texto, url}); return "Enviado."; } }catch(e){ if(e && e.name==="AbortError") return ""; }
  try{ await navigator.clipboard.writeText(tudo); return "Link copiado. Cole na conversa com seu amigo."; }catch(e){ return null; }
}
function duelos(){
  const el=$("vd"), dq=st.dq;
  /* desafio de amigo em andamento */
  if(st.am && !st.am.fim) return jogarAmigo(el);
  if(st.am && st.am.fim) return resultadoAmigo(el);
  /* relâmpago */
  if(rl){
    if(rl.acabou){
      el.innerHTML=`<div class="card"><h2>Relâmpago encerrado</h2><div class="big"><span>${rl.pts}</span></div>
        <p>${rl.recorde?"Novo recorde!":`Recorde: ${st.rl.best}`} · ${rl.ok} acertos em ${rl.tot} · maior sequência: ${rl.maxc}</p>
        <div class="row"><button class="btn" id="rlDe">Jogar de novo</button><button class="btn g" id="rlSai">Voltar</button></div></div>`;
      $("rlDe").onclick=iniciarRelampago; $("rlSai").onclick=()=>{ rl=null; render(); };
      return;
    }
    const [id,k]=rl.fila[rl.pos%rl.fila.length], d=D.find(x=>x.id===id), [txt]=d.p[k];
    const mult=rl.combo>=6?3:rl.combo>=3?2:1;
    el.innerHTML=`<div class="card rlz"><div class="row" style="margin:0">${relogioRl(rl.fim-Date.now())}<span class="rlp">${rl.pts} pts${mult>1?` · <b class="combo">${chama()}×${mult}</b>`:""}</span></div>
      <div class="flash ${rl.flash?(rl.flash.ok?"ok":"no"):""}">${rl.flash?(rl.flash.ok?"Certo":`Era ${rl.flash.txt} · −3 s`):"&nbsp;"}</div>
      <div class="q">${txt}</div>
      <div class="duo"><button class="op" data-r="0"><span>${d.a}</span></button><button class="op" data-r="1"><span>${d.b}</span></button></div>
      <p class="note">Sequência de 3 acertos vale ×2; de 6, ×3. Errar zera a sequência e tira 3 segundos.</p></div>`;
    el.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>respRelampago(+b.dataset.r));
    return;
  }
  /* pares em andamento */
  if(dq && dq.pos<dq.fila.length) return jogarPares(el, dq);
  const taxa=d=>{const s=st.du[d.id]; return s&&s.t?Math.round(s.c/s.t*100):null;};
  const listaPares=()=>{
    const t=normTxt(buscaPares.trim());
    const pares=D.filter(d=>!t||normTxt(d.a+" "+d.b+" "+d.r).includes(t));
    if(!pares.length) return `<div class="vazio"><p>Nenhum par encontrado para «${esc(buscaPares)}».</p><button class="btn g sm" id="paresLimpar">Limpar busca</button></div>`;
    return pares.map(d=>{const t2=taxa(d);return `<div class="dp"><div><span class="par"><b>${d.a}</b><i>vs</i><b>${d.b}</b></span><div class="tr"><i style="width:${t2||0}%"></i></div><span class="note">${t2===null?"Ainda não treinado":`${t2}% de acerto em ${st.du[d.id].t}`}</span></div><button class="btn g sm" data-par="${d.id}" aria-label="Treinar: ${esc(d.a)} × ${esc(d.b)}">Treinar: ${d.a} × ${d.b}</button></div>`;}).join("");
  };
  el.innerHTML=`${convite?`<div class="card destaque"><h2>${convite.n?esc(convite.n)+" te desafiou":"Você recebeu um desafio"}</h2><p>10 questões, sem gabarito até o fim. Depois vocês comparam o placar.</p><div class="row"><button class="btn" id="aceita">Aceitar desafio</button><button class="btn g" id="recusa">Agora não</button></div></div>`:""}
    <div class="card" style="padding-bottom:14px"><h2>Três jeitos de duelar</h2>
      <nav class="subabas" aria-label="Seções de Duelos"><a href="#duelo-relampago">Relâmpago</a><a href="#duelo-amigo">Desafio com um amigo</a><a href="#duelo-pares">Pares de serviços</a></nav></div>
    <div class="card" id="duelo-relampago"><h2>Relâmpago: pares contra o relógio</h2><p>60 segundos de duelos seguidos entre serviços parecidos. Sequências multiplicam os pontos.</p>
      <div class="row"><span class="note">Recorde: <b>${st.rl.best}</b>${st.rl.runs?` · última: ${st.rl.last}`:""}</span><button class="btn" id="rlIni">Começar</button></div></div>
    <div class="card" id="duelo-amigo"><h2>Desafio com um amigo</h2><p>Gere 10 questões e mande o link. Vocês respondem as mesmas questões e comparam o resultado.</p>
      <label class="campo">Seu nome no desafio<input id="nome" maxlength="30" value="${esc(st.nome)}" placeholder="Como seu amigo vai te ver"></label>
      <div class="row"><button class="btn" id="criaD">Criar desafio e enviar</button><button class="btn g" id="jogaD">Fazer o meu primeiro</button></div>
      <details style="margin-top:12px"><summary><span>Comparar com o resultado de um amigo</span></summary><textarea id="cmpT" placeholder="Cole aqui a mensagem ou o código que seu amigo mandou" aria-label="Código de resultado do amigo"></textarea><div class="row"><button class="btn g sm" id="cmpOk">Comparar</button></div></details>
      <p class="note" id="amMsg"></p></div>
    <div class="card" id="duelo-pares">${dq&&dq.tot?`<h3>Rodada concluída: ${dq.ok} de ${dq.tot}</h3>`:""}<h2>Pares de serviços parecidos</h2>
      <p class="note">A prova costuma colocar lado a lado serviços parecidos. Escolha entre os dois e veja a regra que os separa.</p>
      <div class="busca-linha"><input type="search" id="buscaPares" placeholder="Buscar par: BigQuery, Cloud SQL…" aria-label="Buscar par de serviços" value="${esc(buscaPares)}"><button class="btn g sm" id="paresLimparTopo" ${buscaPares?"":"hidden"}>Limpar busca</button></div>
      <div class="row" style="margin-top:0"><button class="btn g" id="rap">Rodada com os 10 pares mais fracos</button></div>
      <div id="listaPares">${listaPares()}</div></div>`;
  const ligarPares=()=>{
    el.querySelectorAll("[data-par]").forEach(b=>b.onclick=()=>{ iniciarDuelo([b.dataset.par]); render(); });
    const lc=$("paresLimpar"); if(lc) lc.onclick=()=>{ buscaPares=""; render(); };
  };
  ligarPares();
  $("buscaPares").addEventListener("input",e=>{ buscaPares=e.target.value; $("listaPares").innerHTML=listaPares(); $("paresLimparTopo").hidden=!buscaPares; ligarPares(); });
  $("paresLimparTopo").onclick=()=>{ buscaPares=""; render(); };
  $("rlIni").onclick=iniciarRelampago;
  $("rap").onclick=()=>{ iniciarDuelo(null); render(); };
  $("nome").oninput=e=>{ st.nome=e.target.value.slice(0,30); salvar(); };
  $("criaD").onclick=async()=>{ const c=novoDesafio(), url=SITE+"?duelo="+c;
    const r=await compartilhar("Desafio CDL", `${st.nome||"Um amigo"} te desafiou em 10 questões da certificação Google Cloud Digital Leader.`, url);
    $("amMsg").textContent = r===null ? `Copie e envie este link: ${url}` : r;
    st.amDesafio=c; salvar(); };
  $("jogaD").onclick=()=>{ const c=st.amDesafio||novoDesafio(); st.amDesafio=c; const o=decod(c); if(o) iniciarAmigo(o.i, ""); };
  $("cmpOk").onclick=()=>{ const o=decod($("cmpT").value); if(!resultadoOk(o)){ $("amMsg").textContent="Código de resultado inválido."; return; } st.amr={i:o.i,r:o.r,t:Number.isFinite(o.t)?o.t:0,n:typeof o.n==="string"?o.n.slice(0,30):""}; salvar(); compararAmigo(el, st.amr); };
  const ac=$("aceita"); if(ac) ac.onclick=()=>{ const o=convite; convite=null; limparURL(); iniciarAmigo(o.i, o.n||""); };
  const rc=$("recusa"); if(rc) rc.onclick=()=>{ convite=null; limparURL(); render(); };
}
function limparURL(){ try{ history.replaceState(null,"","/cdl/duelos"); }catch(e){} }
function jogarPares(el, dq){
  const [id,k]=dq.fila[dq.pos], d=D.find(x=>x.id===id), [txt,cor]=d.p[k], cur=dq.cur;
  el.innerHTML=`<div class="card"><div class="row" style="margin:0 0 6px"><span class="note">Situação ${dq.pos+1} de ${dq.fila.length}</span><button class="btn g sm" id="fimDu">Encerrar</button></div>
    <div class="bar"><i style="width:${Math.round(dq.pos/dq.fila.length*100)}%"></i></div>
    <p class="note" style="margin:0">Qual dos dois?</p><div class="q">${txt}</div>
    <div class="duo">${[d.a,d.b].map((n,j)=>`<button class="op ${cur?(j===cor?"ok":(cur.pick===j?"no":"")):""}" data-p="${j}" ${cur?"disabled":""}><span>${n}</span></button>`).join("")}</div>
    ${cur?`<div class="ver ${cur.ok?"ok":"no"}">${cur.ok?"Certo.":"Não."} A resposta é ${cor?d.b:d.a}.</div><div class="ex ok"><strong>Regra:</strong> ${d.r}</div><div class="row"><span></span><button class="btn" id="proxDu">Próxima →</button></div>`:""}</div>`;
  el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{
    const j=+b.dataset.p, ok=j===cor; dq.cur={pick:j,ok}; dq.tot++; if(ok) dq.ok++; anunciar(ok?"Certo.":`Errado. A resposta é ${cor?d.b:d.a}.`);
    const s=st.du[id]||{c:0,t:0}; s.t++; if(ok) s.c++; st.du[id]=s;
    if(!ok) dq.fila.splice(Math.min(dq.pos+3,dq.fila.length),0,[id,k]);
    salvar(); render();
  });
  const p=$("proxDu"); if(p) p.onclick=()=>{ dq.pos++; dq.cur=null; salvar(); render(); };
  $("fimDu").onclick=()=>{ dq.pos=dq.fila.length; dq.cur=null; salvar(); render(); };
}
function jogarAmigo(el){
  const am=st.am, i=am.ids[am.pos], q=Q[i], sel=am.sel[i]||[], ms=q.k===2;
  el.innerHTML=`<div class="card"><div class="row" style="margin:0 0 6px"><span class="note">Desafio${am.de?` de ${esc(am.de)}`:""} · questão ${am.pos+1} de ${am.ids.length}</span><button class="btn g sm" id="amSai">Sair</button></div>
    <div class="bar"><i style="width:${Math.round(am.pos/am.ids.length*100)}%"></i></div>
    <div class="meta"><span class="chip">${ms?"Escolha DUAS":"Escolha UMA"}</span></div>
    <div class="q">${q.q}</div>
    ${ordem(i).map((o,pos)=>`<button class="op ${sel.includes(o)?"sel":""}" data-ao="${o}" aria-pressed="${sel.includes(o)}"><b>${L[pos]}</b><span>${q.o[o][0]}</span></button>`).join("")}
    <div class="row"><span class="note">O gabarito aparece no fim.</span><button class="btn" id="amProx" ${sel.length===q.k?"":"disabled"}>${am.pos===am.ids.length-1?"Ver resultado":"Próxima →"}</button></div></div>`;
  el.querySelectorAll("[data-ao]").forEach(b=>b.onclick=()=>{ const o=+b.dataset.ao; let s=am.sel[i]||[];
    if(ms) s = s.includes(o)? s.filter(x=>x!==o) : (s.length<2?[...s,o]:s); else s=[o];
    am.sel[i]=s; salvar(); render(); });
  $("amProx").onclick=()=>{ if(am.pos<am.ids.length-1){ am.pos++; } else { am.fim={t:Math.round((Date.now()-am.ini)/1000)}; st.amEu={i:am.ids, r:am.ids.map(i=>acertou(i,am.sel[i]||[])?1:0), t:am.fim.t, n:st.nome}; checar(); } salvar(); render(); window.scrollTo(0,0); };
  $("amSai").onclick=()=>{ st.am=null; salvar(); render(); };
}
function resultadoAmigo(el){
  const am=st.am, r=am.ids.map(i=>acertou(i,am.sel[i]||[])?1:0), ok=r.reduce((a,b)=>a+b,0);
  const meu=cod({v:1, i:am.ids, r, t:am.fim.t, n:st.nome||""});
  el.innerHTML=`<div class="card"><h2>Seu resultado</h2><div class="big"><span>${ok}/${am.ids.length}</span></div><p>em ${mmss(am.fim.t*1000)} min${am.de?` · desafio de ${esc(am.de)}`:""}</p>
    <label class="campo">Seu nome no placar<input id="nome2" maxlength="30" value="${esc(st.nome)}" placeholder="Opcional"></label>
    <div class="row"><button class="btn" id="envRes">Enviar meu resultado</button><button class="btn g" id="amNovo">Voltar aos duelos</button></div>
    <details style="margin-top:12px"><summary>Comparar com o resultado de um amigo</summary><textarea id="cmpT2" placeholder="Cole aqui a mensagem ou o código do seu amigo"></textarea><div class="row"><button class="btn g sm" id="cmpOk2">Comparar</button></div></details>
    <p class="note" id="amMsg2"></p></div>`+am.ids.map((i,k)=>revisaoHTML(i, am.sel[i]||[], `Questão ${k+1} · ${r[k]?"certa":"errada"}`)).join("");
  $("nome2").oninput=e=>{ st.nome=e.target.value.slice(0,30); salvar(); };
  $("envRes").onclick=async()=>{ const c=cod({v:1, i:am.ids, r, t:am.fim.t, n:st.nome||""});
    const txt=`Fiz ${ok}/${am.ids.length} no desafio CDL. Cole este código em «Comparar com o resultado de um amigo»: ${c}`;
    let res=null; try{ if(navigator.share){ await navigator.share({title:"Meu resultado no desafio CDL", text:txt}); res="Enviado."; } }catch(e){ res=""; }
    if(res===null){ try{ await navigator.clipboard.writeText(txt); res="Resultado copiado. Cole na conversa com seu amigo."; }catch(e){ res=`Copie e envie: ${c}`; } }
    $("amMsg2").textContent=res; };
  $("amNovo").onclick=()=>{ st.am=null; salvar(); render(); };
  $("cmpOk2").onclick=()=>{ const o=decod($("cmpT2").value); if(!resultadoOk(o)){ $("amMsg2").textContent="Código de resultado inválido."; return; } st.amr={i:o.i,r:o.r,t:Number.isFinite(o.t)?o.t:0,n:typeof o.n==="string"?o.n.slice(0,30):""}; salvar(); compararAmigo(el, st.amr, {i:am.ids, r, t:am.fim.t, n:st.nome}); };
}
function compararAmigo(el, amigo, eu){
  if(!eu) eu=st.amEu;
  if(!eu || eu.i.join()!==amigo.i.join()){
    const m=$("amMsg")||$("amMsg2"); if(m) m.textContent="Para comparar, os dois precisam ter feito o mesmo desafio. Faça primeiro o desafio que seu amigo mandou.";
    return;
  }
  const a=amigo.r.reduce((x,y)=>x+(y?1:0),0), b=eu.r.reduce((x,y)=>x+y,0);
  const v = b>a?"Você venceu":b<a?`${esc(amigo.n||"Seu amigo")} venceu`:(eu.t<amigo.t?"Empate no placar; você foi mais rápido":"Empate");
  el.innerHTML=`<div class="card"><h2>${v}</h2>
    <div class="placar"><div><span class="n">${b}</span><span class="note">${esc(eu.n||"Você")} · ${mmss((eu.t||0)*1000)}</span></div><div><span class="n">${a}</span><span class="note">${esc(amigo.n||"Amigo")} · ${mmss((amigo.t||0)*1000)}</span></div></div>
    ${eu.i.map((i,k)=>`<div class="dp"><div><span class="note">Questão ${k+1} · ${T[i]}</span><p style="margin:2px 0 0">${Q[i].q}</p></div><span class="vs">${eu.r[k]?"✓":"✗"} · ${amigo.r[k]?"✓":"✗"}</span></div>`).join("")}
    <div class="row"><button class="btn g" id="cmpVolta">Voltar aos duelos</button></div></div>`;
  $("cmpVolta").onclick=()=>{ st.am=null; salvar(); render(); };
}

/* ---------- Missões e carreira ---------- */
function carreiraHTML(){
  const k=st.lv, prox=CARGOS[k+1];
  return `<div class="card carreira"><p class="pq">Sua carreira</p><h2>${CARGOS[k].n}</h2>
    ${escada(k)}
    ${prox?`<p class="note">Para virar <b>${prox.n}</b>:</p>${reqs(k+1).map(r=>`<p class="req ${r[1]?"ok":""}">${r[1]?"✓":"○"} ${r[0]} <span class="note">(${r[2]})</span></p>`).join("")}`:`<p>Você chegou ao topo da carreira.</p>`}</div>`;
}
function missoes(){
  const el=$("vm");
  if(!st.mc){
    const feita=m=>{ const s2=st.mi[m.id]; return !!(s2&&s2.fins>0); };
    const travadaDe=m=>m.cargo && st.lv<m.cargo;
    const feitas=M.filter(feita).length;
    const proxima=M.find(m=>!feita(m)&&!travadaDe(m));
    const trilha=`<div class="card"><h2>Sua trilha de missões</h2>
      <p>${feitas} de ${M.length} missões concluídas${proxima?` · próxima: <b>${proxima.nome}</b>`:" · trilha completa"}.</p>
      <div class="tr" style="margin:10px 0 4px"><i style="width:${M.length?feitas/M.length*100:0}%"></i></div>
      <ol class="trilha">${M.map((m,k)=>{ const s2=st.mi[m.id], fim=feita(m), trav=travadaDe(m), prox=proxima&&m.id===proxima.id;
        const estado=fim?"concluída":trav?`liberada no cargo de ${CARGOS[m.cargo].n}`:prox?"próxima missão":(s2&&s2.pos>0?"em andamento":"a fazer");
        return `<li class="${fim?"feita":prox?"proxima":trav?"travada":""}"><span class="passo" aria-hidden="true">${fim?"✓":k+1}</span><div class="tx"><b>${m.nome}</b> <span class="note">· ${estado}</span><br><span class="note">${m.sub}</span></div>${trav?cadeado():""}</li>`; }).join("")}</ol>
      ${proxima?`<div class="destaque-prox"><p class="note" style="margin:0">Próxima missão</p><h3 style="margin:4px 0 6px">${proxima.nome}</h3><p>${proxima.intro}</p><div class="row"><button class="btn" data-mi="${proxima.id}">${st.mi[proxima.id]&&st.mi[proxima.id].pos>0&&!st.mi[proxima.id].falhou?"Continuar a missão":"Começar a missão"}</button></div></div>`:""}
      </div>`;
    el.innerHTML=arcJornada()+carreiraHTML()+trilha.replace('<div class="card"><h2>Sua trilha de missões</h2>','<div class="card trilha-card"><h2>Sua trilha de missões</h2>')+`<div class="card"><h2>Cenários para decidir</h2><p class="note">Uma empresa fictícia atravessa várias seções da prova. Cada decisão abre a próxima situação. As missões não mexem na revisão espaçada, mas contam para a sua carreira.</p></div>`+
    M.map(m=>{ const s2=st.mi[m.id]; const fim=s2&&s2.pos>=m.p.length; const travada=travadaDe(m);
      return `<div class="card ${travada?"trava":""}"><div class="mhead">${logo(m.id)}<h3>${m.nome}</h3></div><p class="note" style="margin:2px 0 8px">${m.sub}</p><p>${m.intro}</p>
      <p class="note">${m.p.length} decisões · seções ${[...new Set(m.p.map(x=>x.s))].sort().join(", ")}${m.vidas?` · ${m.vidas} erros tolerados`:""}${s2&&s2.fins?` · melhor resultado: ${s2.best} de ${m.p.length}`:""}</p>
      <div class="row">${travada?`<span class="note">Liberada no cargo de ${CARGOS[m.cargo].n}.</span>`:`<button class="btn" data-mi="${m.id}" aria-label="${s2&&s2.pos>0&&!fim&&!s2.falhou?"Continuar":"Começar"}: ${esc(m.nome)}">${s2&&s2.pos>0&&!fim&&!s2.falhou?"Continuar":"Começar"}: ${m.nome}</button>`}</div></div>`; }).join("");
    const gt=el.querySelector("[data-go-t]"); if(gt) gt.onclick=()=>{ msg=""; aba("t"); };
  el.querySelectorAll("[data-mi]").forEach(b=>b.onclick=()=>{ const id=b.dataset.mi, m=M.find(x=>x.id===id), s2=st.mi[id];
      if(!s2 || s2.pos>=m.p.length || s2.falhou) st.mi[id]={pos:0, resp:[], ord:m.p.map(p2=>shuffle([...p2.o.keys()])), fins:s2?s2.fins:0, best:s2?s2.best:0, vidas:m.vidas||0, falhou:false};
      st.mc=id; salvar(); render(); window.scrollTo(0,0); });
    return;
  }
  const m=M.find(x=>x.id===st.mc), s=st.mi[st.mc];
  if(!s.ord || s.ord.length!==m.p.length) s.ord=m.p.map(p=>shuffle([...p.o.keys()]));
  const refazer=()=>{ st.mi[m.id]={pos:0, resp:[], ord:m.p.map(p=>shuffle([...p.o.keys()])), fins:s.fins, best:s.best, vidas:m.vidas||0, falhou:false}; salvar(); render(); window.scrollTo(0,0); };
  if(s.falhou){
    el.innerHTML=`<div class="card"><h2>${m.nome}: a diretoria encerrou o projeto</h2><p>Foram ${m.vidas} decisões erradas. A missão não conta para a carreira, mas você pode tentar de novo.</p>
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
    s.pos++; if(s.pos>=m.p.length){ if(!s.fins) st.xp+=100; s.fins++; s.best=Math.max(s.best, s.resp.filter(x=>x===0).length); checar(); } salvar(); render(); window.scrollTo(0,0); };
  $("miSair").onclick=()=>{ st.mc=null; salvar(); render(); };
}

/* ---------- Cartas ---------- */
function cartas(){
  const el=$("vc"), livres=C.filter(c=>st.cv[c.id]).length;
  const cartaHTML=c=>{ const ok=st.cv[c.id]; const feitas=c.q.filter(i=>st.card[i]&&st.card[i].box>=2).length;
    return ok?`<div class="carta s${c.s}"><div class="cband">${ico(c.s,26)}<span>Revelada</span></div><span class="rarity" data-rarity="${raridade(c)}">${raridade(c)}</span><h3>${c.n}</h3>
      <p><span class="rot">Poder</span>${c.poder}</p><p><span class="rot">Fraqueza</span>${c.fraq}</p><p><span class="rot">Rival</span>${c.rival}</p></div>`
    :`<div class="carta off s${c.s}"><div class="cband">${ico(c.s,26)}<span>Bloqueada</span>${cadeado()}</div><h3>${c.n}</h3><p class="note">${feitas} de ${c.q.length} ${c.q.length===1?"questão aprendida":"questões aprendidas"}</p><button class="btn g sm" data-ct="${c.id}" aria-label="Treinar para revelar: ${esc(c.n)}">Treinar: ${c.n}</button></div>`; };
  const grupos=()=>{
    const t=normTxt(buscaCartas.trim());
    const filtradas=C.filter(c=>{ if(!t) return true;
      const texto=st.cv[c.id] ? (c.n+" "+c.poder+" "+c.fraq+" "+c.rival+" "+S[c.s]) : (c.n+" "+S[c.s]);
      return normTxt(texto).includes(t); });
    if(!filtradas.length) return `<div class="vazio"><p>Nenhuma carta encontrada para «${esc(buscaCartas)}».</p><button class="btn g sm" id="cartasLimpar">Limpar busca</button></div>`;
    return Object.keys(S).map(sec=>{
      const doGrupo=filtradas.filter(c=>c.s==+sec).sort((a,b)=>((st.cv[b.id]?1:0)-(st.cv[a.id]?1:0))||a.n.localeCompare(b.n,"pt-BR"));
      if(!doGrupo.length) return "";
      const reveladas=doGrupo.filter(c=>st.cv[c.id]).length;
      return `<h3 class="grupo-h s${sec}"><span class="sech">${ico(+sec,18)}<b>Seção ${sec}: ${S[sec]}</b></span> <span class="note">${reveladas} de ${doGrupo.length} reveladas</span></h3><div class="album" style="padding-top:8px">${doGrupo.map(cartaHTML).join("")}</div>`;
    }).join("");
  };
  el.innerHTML=`<div class="card"><p class="kicker">Coleção</p><div class="collection-head"><span class="collection-count">${livres} <small>de ${C.length} cartas</small></span></div>
    <p class="lede">Colecionáveis com raridade: comum, rara, épica e lendária. As silhuetas mostram o que ainda falta caçar, e como.</p>
    <div class="d-rarity-legend"><span class="chip">Comum</span><span class="chip xp">Rara</span><span class="chip" style="color:var(--violet)">Épica</span><span class="chip hot">Lendária</span></div>
    <div class="tr" style="margin:10px 0 6px"><i style="width:${livres/C.length*100}%"></i></div>
    <p class="note">Cada carta é um serviço ou conceito. Ela se revela quando você acerta com confiança todas as questões ligadas a ela. A carta mostra quando usar, quando não usar e com quem ele costuma ser confundido.</p>
    <div class="busca-linha"><input type="search" id="buscaCartas" placeholder="Buscar carta: BigQuery, IAM…" aria-label="Buscar carta" value="${esc(buscaCartas)}"><button class="btn g sm" id="cartasLimparTopo" ${buscaCartas?"":"hidden"}>Limpar busca</button></div></div>
    <div id="gruposCartas">${grupos()}</div>`;
  const ligar=()=>{
    el.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>{ const c=C.find(x=>x.id===b.dataset.ct); iniciarTreino(false, c.q); aba("t"); window.scrollTo(0,0); });
    const lc=$("cartasLimpar"); if(lc) lc.onclick=()=>{ buscaCartas=""; render(); };
  };
  ligar();
  $("buscaCartas").addEventListener("input",e=>{ buscaCartas=e.target.value; $("gruposCartas").innerHTML=grupos(); $("cartasLimparTopo").hidden=!buscaCartas; ligar(); });
  $("cartasLimparTopo").onclick=()=>{ buscaCartas=""; render(); };
}

/* ---------- Progresso ---------- */
function progresso(){
  const cs=st.card, ids=Object.keys(cs).map(Number);
  const dom=ids.filter(i=>cs[i].box>=3).length, apr=ids.length-dom, nov=Q.length-ids.length;
  const cegos=Object.keys(st.ans).map(Number).filter(i=>!st.ans[i].ok&&st.ans[i].conf===0);
  const chutes=ids.filter(i=>cs[i].ch>0&&cs[i].box<3);
  const cal=k=>st.cal[k].t?Math.round(st.cal[k].c/st.cal[k].t*100):null;
  let h=carreiraHTML()+`<div class="card"><h2>Seu domínio por seção</h2>`+`
    <div class="kp"><div><span class="n">${dom}</span><span class="note">dominadas</span></div><div><span class="n">${apr}</span><span class="note">aprendendo</span></div><div><span class="n">${nov}</span><span class="note">não vistas</span></div><div><span class="n">${st.pts}</span><span class="note">pontos</span></div>
    <div><span class="n">${C.filter(c=>st.cv[c.id]).length}/${C.length}</span><span class="note">cartas</span></div>
    ${st.ph.length?`<div><span class="n">${st.ph[st.ph.length-1].pct}%</span><span class="note">última prova</span></div>`:""}</div>
    <h3>Sua calibração</h3><p class="note">Quanto você acerta em cada nível de aposta. O ideal é «certeza» perto de 100% e «chute» bem abaixo.</p>
    ${CONF.map((t,k)=>{ const p=cal(k); return `<div class="rs"><span>${t}</span><span>${p===null?"—":p+"%"} <span class="note">em ${st.cal[k].t}</span></span><div class="tr"><i style="width:${p||0}%"></i></div></div>`; }).join("")}
    ${cal(0)!==null&&st.cal[0].t>=5&&cal(0)<80?`<p class="note">Você erra ${100-cal(0)}% das vezes em que diz ter certeza. Na prova, desconfie das respostas que parecem óbvias.</p>`:""}
    ${st.mo.t?`<p class="note">Errar com motivo: ${Math.round(st.mo.c/st.mo.t*100)}% de motivos certos em ${st.mo.t}.</p>`:""}</div>`;
  const secoesHTML=()=>{
    const busca=normTxt(buscaTemas.trim());
    let achou=false;
    const html=Object.keys(S).map(sec=>{
      const qs=Q.map((_,i)=>i).filter(i=>Q[i].s==+sec), d=qs.filter(i=>cs[i]&&cs[i].box>=3).length;
      const temas=[...new Set(qs.map(i=>T[i]))]
        .filter(t=>!busca||normTxt(t+" "+S[sec]+" "+qs.filter(i=>T[i]===t).map(i=>Q[i].q+" "+Q[i].o.map(o=>o[0]).join(" ")).join(" ")).includes(busca))
        .map(t=>{ const ti=qs.filter(i=>T[i]===t), td=ti.filter(i=>cs[i]&&cs[i].box>=3).length, ta=ti.filter(i=>cs[i]&&cs[i].box<3).length;
          const naoVistas=ti.length-td-ta;
          const fraqueza=1-(td+ta*0.5)/ti.length;
          return {t,ti,td,ta,naoVistas,fraqueza,fraco:ti.some(i=>cs[i]&&cs[i].box===0)}; })
        .sort((a,b)=>b.fraqueza-a.fraqueza||b.naoVistas-a.naoVistas||a.t.localeCompare(b.t,"pt-BR"));
      if(!temas.length) return "";
      achou=true;
      return `<details class="grupo s${sec}" open><summary><span class="sech">${ico(+sec,20)}<b>Seção ${sec}: ${S[sec]}</b> <span class="note peso">(peso ${W[sec]})</span></span><span class="note">${d}/${qs.length} dominadas</span></summary>`+
      temas.map(({t,ti,td,ta,fraco})=>
        `<div class="dp"><div><span>${t}</span>${fraco?` <span class="chip y">atenção</span>`:""}<div class="tr st"><i style="width:${td/ti.length*100}%"></i><i class="b" style="width:${ta/ti.length*100}%"></i></div><span class="note">${td} de ${ti.length} dominadas</span></div><button class="btn g sm" data-tema="${esc(t)}" aria-label="Treinar: ${esc(t)}">Treinar: ${t}</button></div>`).join("")+`</details>`;
    }).join("");
    if(!achou) return `<div class="vazio"><p>Nenhum tópico encontrado para «${esc(buscaTemas)}».</p><button class="btn g sm" id="temasLimpar">Limpar busca</button></div>`;
    return html+`<p class="note" style="margin-top:12px"><span class="lg y"></span>dominadas <span class="lg b"></span>aprendendo <span class="lg"></span>não vistas · tópicos ordenados do mais fraco para o mais forte</p>`;
  };
  h+=`<div class="card"><h3>O que estudar agora</h3><p class="note">Tópicos ordenados por fraqueza, do menor domínio para o maior. Recolha uma seção pelo título.</p>
    <div class="busca-linha"><input type="search" id="buscaTemas" placeholder="Buscar tópico: BigQuery, segurança…" aria-label="Buscar tópico" value="${esc(buscaTemas)}"><button class="btn g sm" id="temasLimparTopo" ${buscaTemas?"":"hidden"}>Limpar busca</button></div>
    <div id="secoesProgresso">${secoesHTML()}</div></div>`;
  const lista=(t,arr,dica)=>arr.length?`<div class="card"><h3>${t}</h3><p class="note">${dica}</p>${arr.map(i=>`<div class="gi"><p><b>Q${i+1}.</b> ${Q[i].q}</p><p class="at">Correta: ${Q[i].o.slice(0,Q[i].k).map(o=>o[0]).join(" e ")}</p><button class="btn g sm" data-go="${i}" style="margin-top:6px">Abrir questão</button></div>`).join("")}</div>`:"";
  h+=lista("Pontos cegos: erros com certeza",cegos,"Você tinha certeza e errou. São os conceitos trocados, os mais perigosos na prova.");
  h+=lista("Acertos no chute",chutes,"Acertou sem saber. Ainda contam como lacuna.");
  const fr=D.filter(d=>st.du[d.id]&&st.du[d.id].t).sort((a,b)=>st.du[a.id].c/st.du[a.id].t-st.du[b.id].c/st.du[b.id].t).slice(0,3);
  if(fr.length) h+=`<div class="card"><h3>Pares que você mais confunde</h3>${fr.map(d=>`<p>${d.a} × ${d.b}: ${Math.round(st.du[d.id].c/st.du[d.id].t*100)}%</p>`).join("")}</div>`;
  h+=dadosHTML();
  $("vp").innerHTML=h;
  ligarFerramentas();
  $("vp").querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{ aba("q"); ir(+b.dataset.go); });
  const ligarTemas=()=>{
    $("vp").querySelectorAll("[data-tema]").forEach(b=>b.onclick=()=>{ const t=b.dataset.tema; iniciarTreino(false, Q.map((_,i)=>i).filter(i=>T[i]===t)); aba("t"); window.scrollTo(0,0); });
    const lc=$("temasLimpar"); if(lc) lc.onclick=()=>{ buscaTemas=""; render(); };
  };
  ligarTemas();
  $("buscaTemas").addEventListener("input",e=>{ buscaTemas=e.target.value; $("secoesProgresso").innerHTML=secoesHTML(); $("temasLimparTopo").hidden=!buscaTemas; ligarTemas(); });
  $("temasLimparTopo").onclick=()=>{ buscaTemas=""; render(); };
}

/* ---------- Copiar, colar, recomeçar, opções ---------- */
function ferramentas(){
  return `<div class="card"><h3>Opções do treino</h3><div class="row" style="margin-top:0">
    <label class="sw"><input type="checkbox" id="mvOn" ${st.cfg.mv?"checked":""}> Errar com motivo</label>
    <label class="sw"><input type="checkbox" id="daOn" ${st.cfg.da?"checked":""}> Advogado do diabo</label></div>
    <p class="note" role="status">${msg||"O progresso fica salvo neste navegador. Copiar, colar e apagar ficam em Progresso, em «Progresso e dados»."}</p></div>`;
}
function dadosHTML(){
  return `<div class="card"><h3>Progresso e dados</h3>
    <p class="note">Copie o progresso para levar a outro aparelho, cole um progresso copiado ou apague tudo e recomece.</p>
    <div class="row" style="margin-top:0">
    <button class="btn g sm" id="copiar">Copiar progresso</button>
    <button class="btn g sm" id="abrirImp">Colar progresso</button></div>
    <div id="imp" class="hide" style="margin-top:10px"><textarea id="impT" placeholder="Cole aqui o texto copiado em outro aparelho" aria-label="Texto do progresso copiado"></textarea><div class="row"><button class="btn" id="impOk">Carregar progresso</button></div></div>
    <div class="row"><button class="btn sm perigo" id="zera">${zeraArm?"Toque de novo para apagar tudo":"Recomeçar do zero"}</button></div>
    <p class="note" role="status">${msg||"Apagar remove respostas, cartas, missões e pontos deste navegador."}</p></div>`;
}
function ligarFerramentas(){
  const raiz=document.querySelector(".view:not(.hide)")||document;
  const q=id=>raiz.querySelector("#"+id);
  const on=(id,f)=>{const e=q(id); if(e) e.onclick=f;};
  const mv=q("mvOn"); if(mv) mv.onchange=()=>{ st.cfg.mv=mv.checked; salvar(); };
  const da=q("daOn"); if(da) da.onchange=()=>{ st.cfg.da=da.checked; salvar(); };
  on("zera",()=>{ if(!zeraArm){ zeraArm=true; render(); return; }
    st=novo(); vista={}; tmp=[]; try{localStorage.removeItem(KEY); localStorage.removeItem(OLD);}catch(e){} zeraArm=false; msg="Progresso apagado."; render(); });
  on("copiar",async()=>{ const t=JSON.stringify(st);
    try{ await navigator.clipboard.writeText(t); msg="Progresso copiado. No outro aparelho, use «Colar progresso»."; render(); }
    catch(e){ msg="Não deu para copiar automaticamente. Copie o texto abaixo."; render(); const imp=document.querySelector(".view:not(.hide) #imp"); if(imp){ imp.classList.remove("hide"); const tx=imp.querySelector("textarea"); tx.value=t; tx.select(); } } });
  on("abrirImp",()=>{ const imp=q("imp"); if(imp) imp.classList.toggle("hide"); });
  on("impOk",()=>{ const texto=q("impT").value;
    let n=(impArm&&impPendente)?impPendente:null;
    if(!n){ try{ n=validarImportacao(JSON.parse(texto)); }catch(e){} }
    const reabrir=()=>{ const imp=document.querySelector(".view:not(.hide) #imp"); if(imp){ imp.classList.remove("hide"); const tx=imp.querySelector("textarea"); if(tx) tx.value=texto; } };
    if(!n){ impArm=false; impPendente=null; msg="Texto de progresso inválido: nada foi alterado. Cole o texto completo copiado em «Copiar progresso»."; render(); reabrir(); return; }
    if(temProgresso(st) && !impArm){
      impArm=true; impPendente=n;
      msg=`Isso substitui seu progresso atual (${Object.keys(st.ans).length} respostas, ${st.pts} pontos) pelo colado (${Object.keys(n.ans).length} respostas, ${n.pts} pontos). Toque de novo em «Carregar progresso» para confirmar.`;
      render(); reabrir();
      const b=document.querySelector(".view:not(.hide) #impOk"); if(b) b.textContent="Confirmar e substituir meu progresso";
      return;
    }
    impArm=false; impPendente=null; st=n; vista={}; for(const i in st.ans) vista[i]=st.ans[i];
    novasCartas(); st.lv=Math.max(st.lv,cargoAtual());
    salvar(); msg="Progresso carregado."; render(); });
}

/* ---------- Glossário ---------- */
const ALIASES_GLOSSARIO = {
  "GKE":"GKE (Google Kubernetes Engine)",
  "Google Kubernetes Engine (GKE)":"GKE (Google Kubernetes Engine)",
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
      if(!alvo[0].toLowerCase().includes(g[0].toLowerCase().replace(/\s*\(.*?\)/,""))){
        alvo[3]=[alvo[3],`Também aparece como «${g[0]}».`].filter(Boolean).join(" ");
      }
      if(g[2] && g[2].length>alvo[2].length && !alvo[2].includes(g[2])) alvo[2]=g[2];
      else if(g[2] && !alvo[2].includes(g[2]) && !alvo[3].includes(g[2])) alvo[3]=[alvo[3],g[2]].filter(Boolean).join(" ");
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
  const it=termos.filter(g=>(!filtro||g[1]===filtro)&&(!t||normTxt(g[0]+" "+g[2]+" "+g[3]).includes(t)));
  if(!it.length){
    $("gl").innerHTML=`<p class="note">0 de ${termos.length} termos</p><div class="vazio"><p>Nenhum termo encontrado para «${esc($("busca").value.trim())}»${filtro?` na seção ${filtro}`:""}. Confira a grafia ou limpe a busca para ver o glossário inteiro.</p><button class="btn g sm" id="glLimpar">Limpar busca</button></div>`;
    $("glLimpar").onclick=()=>{ $("busca").value=""; filtro=0; glossario(); $("busca").focus(); };
    return;
  }
  const grupos=Object.keys(S).map(sec=>{
    const doGrupo=it.filter(g=>g[1]===+sec).sort((a,b)=>a[0].localeCompare(b[0],"pt-BR"));
    if(!doGrupo.length) return "";
    return `<h3 class="grupo-h s${sec}"><span class="sech">${ico(+sec,18)}<b>Seção ${sec}: ${S[sec]}</b></span> <span class="note">${doGrupo.length} ${doGrupo.length===1?"termo":"termos"}</span></h3>`+
      doGrupo.map(g=>`<div class="gi"><h3>${g[0]}</h3><p>${g[2]}</p>${g[3]?`<p class="at">Atenção: ${g[3]}</p>`:""}</div>`).join("");
  }).join("");
  $("gl").innerHTML=`<p class="note">${it.length} de ${termos.length} termos</p>`+grupos;
}


/* ---------- Início (layout Arcade) ---------- */
function raridade(c){ if(!st.cv[c.id]) return null; const b=Math.min(...c.q.map(i=>st.card[i]?st.card[i].box:0)); return b>=5?"Lendária":b>=4?"Épica":b>=3?"Rara":"Comum"; }
function secaoStats(){ return Object.keys(S).map(s=>{ const qs=Q.map((_,i)=>i).filter(i=>Q[i].s==+s), d=qs.filter(i=>st.card[i]&&st.card[i].box>=3).length, acertos=qs.filter(i=>st.ans[i]&&st.ans[i].ok).length;
  return {s:+s, n:S[s], qs:qs.length, d, xp:acertos*10, pct:qs.length?Math.round(d/qs.length*100):0}; }); }
function arcadeTreino(tr){ const sec=Q[tr.fila[Math.min(tr.pos,tr.fila.length-1)]].s, on=Math.round(tr.pos/tr.fila.length*10);
  return `<div class="arc-treino"><span class="c-battle-tag">Batalha rápida · ${esc(S[sec])}</span><div class="c-timer" aria-hidden="true">${Array.from({length:10},(_,j)=>`<span class="${j<on?"on":""}"></span>`).join("")}</div></div>`; }
function arcJornada(){
  const feita=m=>!!(st.mi[m.id]&&st.mi[m.id].fins>0), trav=m=>m.cargo&&st.lv<m.cargo;
  const prox=M.find(m=>!feita(m)&&!trav(m));
  const secs=secaoStats(), fraca=secs.filter(x=>x.pct<100).sort((a,b)=>a.pct-b.pct)[0]||secs[0];
  const fases=M.map((m,k)=>{ const fim=feita(m), t=trav(m), cur=prox&&m.id===prox.id, sec=m.p[0].s;
    const cls=fim?"done":cur?"current":t?"locked":"";
    const meta=fim?"Vencida":t?`Bloqueada · liberada no cargo de ${esc(CARGOS[m.cargo].n)}`:cur?"Próxima missão":"A fazer";
    return `<li class="${cls} s${sec}"><span class="c-node">${fim?"✓":k+1}</span><div><div class="c-phase-name">Missão ${k+1} · ${esc(m.nome)}</div><div class="c-phase-meta">${meta}</div></div><span class="c-reward">${fim?"+100 XP":t?"":"+100 XP"}</span></li>`; }).join("");
  const poder=secs.map(x=>`<div class="domain-item s${x.s}"><div class="domain-head"><span class="domain-dot"></span><span class="domain-name">${esc(x.n)}</span><span class="domain-pct">${x.pct}%</span></div><div class="domain-track"><div class="domain-fill" style="width:${x.pct}%"></div></div></div>`).join("");
  return `<div class="card arc-jornada"><p class="kicker">Campanha</p><h2 class="screen-title">Suas missões no mapa</h2>
    <p class="lede">Missões como fases, poder por seção em barras brilhantes e o chefão da semana identificado com recompensa.</p>
    <ol class="c-map">${fases}</ol>
    <h3 class="section-head">Poder por seção</h3><div class="domain-list">${poder}</div>
    <div class="card weak-card"><p class="kicker">Chefão da semana</p><h3>${esc(fraca.n)}, ${fraca.pct}% de poder</h3>
      <p>O elo mais fraco da campanha. Derrote 10 questões desta seção e leve o bônus de recuperação.</p>
      <button class="btn" data-go-t>Enfrentar agora</button></div></div>`;
}
function inicio(){
  const el=$("vi"), k=st.lv, dom=Object.keys(st.card).filter(i=>st.card[i].box>=3).length;
  const base=xpNivel(k), prox=xpNivel(k+1), pct=Math.max(0,Math.min(100,Math.round((st.xp-base)/(prox-base)*100)));
  const secs=secaoStats(), fraca=secs.filter(x=>x.pct<100).sort((a,b)=>a.pct-b.pct)[0]||secs[0];
  const cv=C.filter(c=>st.cv[c.id]), ult=cv[cv.length-1];
  el.innerHTML=`
    <p class="kicker">Google Cloud Digital Leader · modo campanha</p>
    <h2 class="screen-title">Pronto para a próxima fase${st.nome?", "+esc(st.nome):""}?</h2>
    <div class="c-hud">
      <div class="c-hud-card"><div class="hud-label">Nível</div><div class="hud-value hud-lvl">${k+1}</div><div class="hud-sub">${esc(CARGOS[k].n)}</div></div>
      <div class="c-hud-card"><div class="hud-label">XP total</div><div class="hud-value hud-xp">${st.xp}</div><div class="hud-sub">${prox>st.xp?`Faltam ${prox-st.xp} XP`:"Nível máximo"}</div></div>
      <div class="c-hud-card"><div class="hud-label">Sequência</div><div class="hud-value hud-flame">${st.sq.n} ${st.sq.n===1?"dia":"dias"}</div><div class="hud-sub">Recorde: ${st.sq.best}</div></div>
    </div>
    <div class="c-xp-track" role="img" aria-label="${pct}% para o próximo nível"><div class="c-xp-fill" style="width:${pct}%"></div></div>
    <div class="card next-step">
      <p class="kicker">Missão do dia</p>
      <h3>Fase atual: ${esc(fraca.n)}</h3>
      <p>Seu ponto mais fraco virou a fase do dia. ${fraca.qs-fraca.d} de ${fraca.qs} questões desta seção ainda não estão dominadas.</p>
      <div class="meta"><span class="chip">10 questões</span><span class="chip hot">Até 100 XP</span></div>
      <button class="btn" data-go-t>Entrar na fase</button>
    </div>
    <h3 class="section-head">Mapa de fases</h3>
    <ol class="c-map">${secs.map(x=>{ const cls=x.d===x.qs?"done":(x.s===fraca.s?"current":""); return `<li class="${cls} s${x.s}"><span class="c-node">${x.d===x.qs?ico(x.s,22):x.s}</span><div><div class="c-phase-name">${esc(x.n)}</div><div class="c-phase-meta">${x.d} de ${x.qs} dominadas${x.d===x.qs?" · fase vencida":""}</div></div><span class="c-reward">+${x.xp} XP</span></li>`; }).join("")}</ol>
    <div class="wins-line">
      ${ult?`<span>Carta ${esc(ult.n)} na coleção</span>`:""}
      <span>${st.sq.best} ${st.sq.best===1?"dia":"dias"} de sequência no recorde</span>
      <span>${dom} de ${Q.length} questões dominadas</span>
    </div>`;
  el.querySelector("[data-go-t]").onclick=()=>{ msg=""; aba("t"); };
}

/* ---------- Abas e rotas ---------- */
const ABAS = ["i","t","x","q","d","m","c","p","g"];
const SUB = ["t","x","q","d","m","p"];
const GRUPO_DE = {i:"i",t:"t",x:"t",q:"t",d:"t",m:"j",p:"j",c:"c",g:null};
const PRIMEIRA = {i:"i",t:"t",j:"m",c:"c"};
const ROTAS = {i:"inicio",t:"treino",x:"prova",q:"questoes",d:"duelos",m:"missoes",c:"cartas",p:"progresso",g:"glossario"};
const ROTA_TAB = Object.fromEntries(Object.entries(ROTAS).map(([k,v])=>[v,k]));
function caminho(x){ return "/cdl/"+ROTAS[x]+(x==="q"&&st.idx<Q.length?"/"+(st.idx+1):""); }
function sincronizarURL(x, substituir){
  try{ const c=caminho(x); if(location.pathname!==c) history[substituir?"replaceState":"pushState"]({aba:x},"",c); }catch(e){}
}
function descritorFoco(){
  const e=document.activeElement;
  if(!e||e===document.body) return null;
  if(e.id) return "#"+CSS.escape(e.id);
  for(const a of ["data-o","data-c","data-po","data-ao","data-mo","data-p","data-r","data-j","data-k","data-par","data-ct","data-tema","data-go","data-mi","data-duelo","data-m","data-da","data-pv","data-f"])
    if(e.hasAttribute(a)) return `[${a}="${CSS.escape(e.getAttribute(a))}"]`;
  return null;
}
function render(){
  const sel=descritorFoco();
  ({i:inicio,t:treino,x:prova,q:todas,d:duelos,m:missoes,c:cartas,p:progresso,g:glossario})[tab]();
  if(sel){ const e=document.querySelector(".view:not(.hide) "+sel)||document.querySelector(sel);
    if(e && !e.disabled && document.activeElement!==e) e.focus({preventScroll:true});
    else if(!e || e.disabled){
      const alvo=document.querySelector(".view:not(.hide) .ver")||document.querySelector(".view:not(.hide) #proxTr,.view:not(.hide) #prox,.view:not(.hide) #miProx,.view:not(.hide) #proxDu");
      if(alvo){ if(!alvo.hasAttribute("tabindex") && alvo.tagName!=="BUTTON") alvo.setAttribute("tabindex","-1"); alvo.focus({preventScroll:true}); }
    } }
}
function atualizarSetasNav(){
  const nav=$("abas"), w=$("navw"); if(!nav||!w) return;
  w.classList.toggle("tem-esq",nav.scrollLeft>4);
  w.classList.toggle("tem-dir",nav.scrollLeft+nav.clientWidth<nav.scrollWidth-4);
}
function aba(x, opcoes){
  const push=!opcoes||opcoes.push!==false;
  if(x!==tab){ tmp=[]; zeraArm=false; entArm=false; }
  if(x!=="x") clearInterval(relogio);
  if(x!=="d" && rl){ clearInterval(rlTimer); rl=null; }
  tab=x;
  ABAS.forEach(k=>{ $("v"+k).classList.toggle("hide",k!==x); const b=$("b"+k); if(b){ b.setAttribute("aria-selected",k===x?"true":"false"); b.tabIndex=k===x?0:-1; } });
  const G=GRUPO_DE[x];
  ["i","t","j","c"].forEach(k=>{ const g=$("g"+k); g.setAttribute("aria-selected",String(G===k)); g.tabIndex=G===k?0:-1; });
  SUB.forEach(k=>{ $("b"+k).hidden = GRUPO_DE[k]!==G; });
  $("abas").classList.toggle("oculta", G!=="t" && G!=="j");
  $("bg").setAttribute("aria-pressed", String(x==="g"));
  if(push) sincronizarURL(x,false);
  try{ $("b"+x).scrollIntoView({block:"nearest",inline:"nearest"}); }catch(e){}
  render();
  requestAnimationFrame(atualizarSetasNav);
}
function rotaAtual(){
  const m=location.pathname.match(/^\/cdl\/([a-z]+)(?:\/(\d+))?\/?$/);
  if(!m||!ROTA_TAB[m[1]]) return null;
  return {tab:ROTA_TAB[m[1]], questao:m[2]?Math.max(0,Math.min(Q.length-1,+m[2]-1)):null};
}
ABAS.forEach(k=>{ const b=$("b"+k); if(b) b.onclick=()=>{ msg=""; aba(k); }; });
["i","t","j","c"].forEach(k=>$("g"+k).onclick=()=>{ msg=""; aba(PRIMEIRA[k]); });
$("bg").onclick=()=>{ msg=""; aba("g"); };
$("abas").addEventListener("keydown",e=>{
  if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return;
  e.preventDefault();
  const vis=SUB.filter(k=>GRUPO_DE[k]===GRUPO_DE[tab]); let j=Math.max(0,vis.indexOf(tab));
  if(e.key==="ArrowRight") j=(j+1)%vis.length;
  if(e.key==="ArrowLeft") j=(j-1+vis.length)%vis.length;
  if(e.key==="Home") j=0;
  if(e.key==="End") j=vis.length-1;
  msg=""; aba(vis[j]); $("b"+vis[j]).focus();
});
$("navEsq").onclick=()=>$("abas").scrollBy({left:-220,behavior:"smooth"});
$("navDir").onclick=()=>$("abas").scrollBy({left:220,behavior:"smooth"});
$("abas").addEventListener("scroll",atualizarSetasNav,{passive:true});
addEventListener("resize",atualizarSetasNav);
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
  if(e.target.closest && e.target.closest("#abas")) return;
  if(tab==="d" && rl && !rl.acabou){ if(e.key==="1"||e.key==="ArrowLeft") respRelampago(0); if(e.key==="2"||e.key==="ArrowRight") respRelampago(1); return; }
  if(tab==="q"){ if(e.key==="ArrowLeft") ir(st.idx-1); if(e.key==="ArrowRight") ir(st.idx+1); }
  if(tab==="x" && st.pv && !st.pv.fim){ const pv=st.pv; if(e.key==="ArrowLeft"&&pv.pos>0){ pv.pos--; salvar(); render(); } if(e.key==="ArrowRight"&&pv.pos<pv.ids.length-1){ pv.pos++; salvar(); render(); } }
});

const salvo=carregar(); if(salvo) st=salvo;
for(const i in st.ans) vista[i]=st.ans[i];
novasCartas(); { const k=cargoAtual(); if(k>st.lv) st.lv=k; }
try{ const p=new URLSearchParams(location.search).get("duelo"); if(p){ const o=decod(p); if(o && idsOk(o.i) && o.i.length<=20) convite=o; } }catch(e){}
const rota=rotaAtual();
if(convite){ if(st.am && st.am.fim) st.am=null; aba("d",{push:false}); sincronizarURL("d",true); }
else if(rota){ if(rota.tab==="q"&&rota.questao!==null){ st.idx=rota.questao; salvar(); } aba(rota.tab,{push:false}); sincronizarURL(rota.tab,true); }
else if(st.pv && !st.pv.fim){ msg="Você tem uma prova em andamento na aba Prova."; aba("x",{push:false}); sincronizarURL("x",true); }
else { if(st.tr && st.tr.pos<st.tr.fila.length && !msg) msg="Continuando o treino de onde você parou."; const andando=st.tr && st.tr.pos<st.tr.fila.length; aba(andando?"t":"i",{push:false}); sincronizarURL(andando?"t":"i",true); }
}
