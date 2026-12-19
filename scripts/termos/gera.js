/* Gera cdl/termos.js. Uso, na raiz do repositório: node scripts/termos/gera.js cdl
   Ajustes manuais (apelidos, definições novas e melhores) ficam em alias.js. */
const fs=require("fs");const dir=process.argv[2];
global.document={readyState:"loading",addEventListener(){},getElementById(){return null},querySelectorAll(){return[]}};global.window=global;
const m={exports:{}};new Function("module",fs.readFileSync(dir+"/dados.js","utf8")+"\n"+fs.readFileSync(dir+"/extra.js","utf8")+"\n;module.exports={Q,G};")(m);const {Q,G}=m.exports;const C=[];
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ()\/-]/g," ").replace(/\s+/g," ").trim();
const parts=s=>{const n=norm(s);const out=[n.replace(/\(.*?\)/g,"").trim()];(n.match(/\((.*?)\)/g)||[]).forEach(p=>p.slice(1,-1).split(/,| ou /).forEach(x=>out.push(x.trim())));return out.filter(x=>x.length>1);};
const DEF={};G.forEach(g=>{if(!DEF[g[0]])DEF[g[0]]=g[2];});C.forEach(c=>{if(!DEF[c.n])DEF[c.n]=c.poder;});
const idx=new Map();G.forEach(g=>parts(g[0]).forEach(p=>{if(!idx.has(p))idx.set(p,g[0])}));C.forEach(c=>parts(c.n).forEach(p=>{if(!idx.has(p))idx.set(p,c.n)}));
const BLOQ=new Set(["data","cloud","nuvem","infrastructure","infraestrutura","security","resources"]);
const keys=[...idx.keys()].filter(k=>k.length>=4&&!BLOQ.has(k));
const wb=(h,n)=>new RegExp("(^| )"+n.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&")+"( |$)").test(h);
const AL=require(__dirname+"/alias.js");
const EXTRA=AL.EXTRA;Object.assign(DEF,EXTRA,AL.MELHOR||{});
const SKIP=new Set(AL.SKIP);
const out=[],log=[];let n=0,t=0;
Q.forEach((q,qi)=>{out.push(q.o.map((o,oi)=>{t++;const a=o[0];let nome=null;
  const ov=AL.POR_Q[qi+":"+a];
  if(ov!==undefined) nome=ov;
  else if(SKIP.has(a)) nome=null;
  else if(AL.ALIAS[a]) nome=AL.ALIAS[a];
  else if(EXTRA[a]) nome=a;
  else{const ps=parts(a);nome=ps.map(p=>idx.get(p)).find(Boolean)||null;
    if(!nome)for(const p of ps){const k=keys.filter(k=>wb(p,k)||wb(k,p)).sort((x,y)=>y.length-x.length)[0];if(k){nome=idx.get(k);break;}}}
  if(nome&&!DEF[nome]){log.push("SEM DEF: "+nome);nome=null;}
  if(nome)n++;log.push(`${qi+1}.${oi} ${a} => ${nome||"-"}`);return nome||0;}));});
const usados=[...new Set(out.flat().filter(Boolean))].sort();
const TD={};usados.forEach(u=>TD[u]=DEF[u]);
fs.writeFileSync(dir+"/termos.js","/* Termo e definição de cada alternativa (gerado a partir do glossário, com revisão manual).\n   TQ[i][o] = nome do termo em TD, ou 0 quando a alternativa não é um termo. */\nconst TD = "+JSON.stringify(TD,null,0).replace(/\",\"/g,"\",\n\"")+";\nconst TQ = "+JSON.stringify(out)+";\n");
fs.writeFileSync("/tmp/gen/log.txt",log.join("\n"));console.log("alternativas",t,"com termo",n,"termos",usados.length);
