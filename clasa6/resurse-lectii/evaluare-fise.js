/* Evaluare formativă a fișelor: 10 p oficiu + 90 p pe criterii.
   Corectare automată doar pentru rezultate obiective; formulările libere se autoevaluează explicit. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FisaEvaluare=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const points=x=>(x/100).toLocaleString('ro-RO',{maximumFractionDigits:2});
const ro=x=>String(Number(x)).replace('.',',');
const split=(total,n)=>Array.from({length:n},(_,i)=>Math.floor(total/n)+(i<total%n?1:0));
const units=new Set(['','m','s','kg','m³','K','N','cm','A','m²','e','kg/m³','°C','m/s','°','m/s²','%','electroni','cm³','V','becuri','mL','mm','fire','km','min','km/h','N/m','N/kg','K/min','poli N','poli S','poli total','molecule','atomi de H','atomi de O','elemente','probe','miezuri','învelișuri','mA','corpuri','°F']);
const num='[+−-]?[0-9]+(?:[,.][0-9]+)?(?:e[+−-]?[0-9]+)?';
const value=x=>Number(x.replace('−','-').replace(',','.'));
function numericPart(text){
 let s=text.trim().replace(/\.$/,'');const pm=s.match(new RegExp('^\\(('+num+')\\s*±\\s*('+num+')\\)\\s*(.+)$','i'));
 if(pm&&units.has(pm[3]))return [makeNum(pm[1],pm[3],'Valoarea medie'),makeNum(pm[2],pm[3],'Eroarea absolută')];
 const m=s.match(new RegExp('^(?:(total|L\\s*=)\\s*)?('+num+')\\s*(.*)$','i'));if(!m)return null;
 let unit=m[3].trim(),label=m[1]?'Total / valoare cerută':'';
 if(m[1]?.startsWith('L'))label='Lungimea';
 if(unit==='(factor)'){unit='';label='Factorul';}
 else if(unit==='e total'){unit='e';label='Sarcina totală'}
 else if(unit.includes('(')){const x=unit.match(/^(.*?)\s*\(([^)]+)\)$/);if(x){unit=x[1].trim();label=/^(pozitiv|negativ)$/i.test(x[2])?'Sarcina':x[2]}}
 if(!units.has(unit))return null;
 return [makeNum(m[2],unit,label)]
}
function makeNum(raw,unit,label){const n=value(raw);if(!Number.isFinite(n))throw Error('Barem numeric nevalid');return {kind:'number',value:n,unit,label,expected:raw.replace('−','-')+(unit?' '+unit:''),approx:(raw.split(/[,.]/)[1]||'').length>8}}
function parseKey(key){
 const parts=[];let free=[];
 for(const raw of key.split(';')){const text=raw.trim();if(!text)continue;
  // Grafic MRU: abscisa este furnizată în enunț; evaluăm ordonata, nu timpul.
  const g=text.match(new RegExp('^t\\s*=\\s*('+num+')\\s*s:\\s*x\\s*=\\s*('+num+')\\s*m\\.?$'));
  if(g){parts.push(makeNum(g[2],'m','Poziția la t = '+g[1]+' s'));continue}
  const parsed=numericPart(text);if(parsed)parts.push(...parsed);else free.push(text)
 }
 if(free.length)parts.push({kind:'open',label:parts.length?'Explicație / celelalte cerințe':'Răspuns redactat',expected:free.join('; ')});
 return parts.length?parts:[{kind:'open',label:'Răspuns redactat',expected:key}]
}
function build(kind,lesson,variant,baremes,bank){
 const keys=kind==='culegere'?null:baremes?.[kind]?.[lesson]?.[variant.n];if(kind!=='culegere'&&(!keys||keys.length!==variant.tasks.length))throw Error('Baremul nu corespunde variantei.');
 const amounts=split(9000,variant.tasks.length);
 return variant.tasks.map((t,i)=>{
  let parts,key;
  if(kind==='culegere'){
   const v=bank.problems.find(p=>p.id===t.problemId)?.variants[t.variant-1];if(!v)throw Error('Baremul culegerii nu corespunde variantei.');
   parts=v.fields.map(f=>f.kind==='choice'?{kind:'choice',label:f.label,options:[...f.options],answer:f.answer,expected:f.options[f.answer],solution:f.solution}:{kind:'number',label:f.label,value:f.value,unit:f.unit,expected:ro(f.value)+(f.unit?' '+f.unit:''),solution:f.solution});
   key=parts.map(p=>p.label+': '+p.expected+(p.solution?' – '+p.solution:'')).join('\n')
  }else{key=keys[i];parts=parseKey(key)}
  let sub=split(amounts[i],parts.length),countNum=parts.filter(p=>p.kind==='number').length,idx=0;
  parts=parts.map((p,j)=>({...p,label:p.label||(countNum>1?'Rezultat numeric '+(++idx):'Rezultat numeric'),max:sub[j]}));
  return {q:t.q,key,parts,max:amounts[i]}
 })
}
function correctNum(p,raw,parse){
 const x=parse(raw,p.unit);if(x===null||p.value===0&&x!==0||p.value!==0&&x===0)return false;
 if(Math.abs(x-p.value)<=Math.max(1e-12,Math.abs(p.value)*1e-10))return true;
 if(p.approx&&x!==0){for(let d=2;d<=12;d++){let rounded=Math.round((p.value+Math.sign(p.value)*1e-13)*10**d)/10**d;if(rounded!==0&&Math.abs(rounded-p.value)<=Math.abs(p.value)*.005&&Math.abs(x-rounded)<=Math.max(1e-12,Math.abs(rounded)*1e-10))return true}}
 return false
}
function grade(tasks,responses,marks,parse){
 let automatic=0,autoMax=0,self=0,selfMax=0,pending=0;
 const rows=tasks.map((task,i)=>{
  const pieces=task.parts.map((part,j)=>{
   const raw=String(responses[i]?.[j]??'');let earned,method='automat';
   if(part.kind==='open'){method='autoevaluare';selfMax+=part.max;const m=marks[i]?.[j];if(!raw.trim())earned=0;else if(![0,0.5,1].includes(m)){earned=null;pending++}else earned=Math.round(part.max*m);self+=earned??0}
   else{autoMax+=part.max;const ok=part.kind==='choice'?/^[0-9]+$/.test(raw)&&Number(raw)===part.answer:correctNum(part,raw,parse);earned=ok?part.max:0;automatic+=earned;}
   const displayed=part.kind==='choice'?(part.options[Number(raw)]&&raw!==''?part.options[Number(raw)]:'' ):raw;
   return {...part,raw:displayed,earned,method}
  });
  return {q:task.q,key:task.key,max:task.max,earned:pieces.some(p=>p.earned===null)?null:pieces.reduce((t,p)=>t+p.earned,0),pieces}
 });
 return {rows,automatic,autoMax,self,selfMax,pending,total:pending?null:1000+automatic+self}
}
function report(g){if(g.total===null)throw Error('Autoevaluare incompletă');
 return {summary:'Punctaj final formativ: '+points(g.total)+' / 100 p · 10 p din oficiu. Automat: '+points(g.automatic)+' / '+points(g.autoMax)+' p'+(g.selfMax?'; autoevaluat: '+points(g.self)+' / '+points(g.selfMax)+' p.':' .'),rows:g.rows.map(r=>({score:'Punctaj cerință: '+points(r.earned)+' / '+points(r.max)+' p',key:r.key,details:r.pieces.map(p=>p.label+': '+points(p.earned)+' / '+points(p.max)+' p ('+p.method+')').join('; ')}))}
}
return Object.freeze({points,parseKey,build,grade,report,correctNum});
});
