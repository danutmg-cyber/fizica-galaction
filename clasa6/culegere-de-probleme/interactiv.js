/* Motor de exersare liberă; răspunsurile rămân numai în sesiunea deschisă. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CulegereMotor=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const levels={baza:'Bază',mediu:'Mediu',avansat:'Avansat'};
const fmt=n=>String(Number(n.toFixed(10))).replace('.',',');
function route(bank,hash){
 const h=String(hash).replace(/^#/,'');
 if(!h||h==='acasa'||h==='continut')return {kind:'home'};
 if(h==='antrenament')return {kind:'training'};
 let m=h.match(/^capitol-([1-6])$/);
 if(m)return {kind:'chapter',chapter:bank.chapters.find(c=>c.id===Number(m[1]))};
 m=h.match(/^(c[1-6]-l\d+-p\d+)(?:-v(\d+))?(-a)?$/);
 if(m){let p=bank.problems.find(p=>p.id===m[1]),v=m[2]?Number(m[2]):1;if(p&&(!m[3]||p.priority)&&v>=1&&v<=p.variants.length)return {kind:'problem',problem:p,variant:v,training:!!m[3],chapter:bank.chapters.find(c=>c.id===p.ch)}}
 return {kind:'home',invalid:true}
}
function address(p,v=1,training=false){return '#'+p.id+'-v'+v+(training?'-a':'')}
const groups={unitati:{title:'Transformări de unități de măsură',formula:'1 km = 1000 m; 1 h = 3600 s; 1 m² = 10 000 cm²; 1 m³ = 1 000 000 cm³; 1 L = 1 dm³'},viteza:{title:'Viteză, distanță și timp',formula:'v = d/Δt; d = v·Δt; Δt = d/v; 1 m/s = 3,6 km/h'},densitate:{title:'Densitate, masă și volum',formula:'ρ = m/V; m = ρ·V; V = m/ρ; 1 g/cm³ = 1000 kg/m³'}};
function trainingList(bank,group){return bank.problems.filter(p=>p.priority===group)}
function judge(field,answer,parse){
 const raw=String(answer??'').trim();
 if(!raw)return {ok:false,empty:true,text:'Completează răspunsul.'};
 if(field.kind==='choice'){const ok=/^\d+$/.test(raw)&&Number(raw)===field.answer;return {ok,text:ok?'Corect.':'Mai încearcă.'}}
 const x=parse(raw,field.unit);if(x===null)return {ok:false,text:'Verifică valoarea și unitatea.'};
 // Exact for zero, strict for exact results and explicitly rounded answers; no broad tolerance for tiny quantities.
 const ok=field.value===0?x===0:x!==0&&Math.abs(field.value-x)<=Math.max(1e-12,Math.abs(field.value)*1e-9);
 return {ok,text:ok?'Corect.':'Mai încearcă. Verifică relația, calculul și unitatea.'}
}
function correct(field){return field.kind==='choice'?field.options[field.answer]:fmt(field.value)+(field.unit?' '+field.unit:'')}
function stateKey(p,v){return p.id+'-v'+v}
function state(states,p,v){
 const key=stateKey(p,v);if(!states.has(key))states.set(key,{answers:p.variants[v-1].fields.map(()=>''),checked:false,solved:false,revealed:false});return states.get(key)
}
function solved(states,bank,ch){return bank.problems.filter(p=>p.ch===ch&&p.variants.some((_,k)=>states.get(stateKey(p,k+1))?.solved)).length}
function list(bank,ch,level='all',lesson='all'){return bank.problems.filter(p=>p.ch===ch&&(level==='all'||p.level===level)&&(lesson==='all'||p.lesson===Number(lesson)))}
return Object.freeze({levels,groups,trainingList,fmt,route,address,judge,correct,stateKey,state,solved,list});
});
(function(){
'use strict';
if(typeof document==='undefined')return;
const bank=window.CulegereVI,m=window.CulegereMotor,parse=window.TestVI.parseNumber,$=id=>document.getElementById(id),states=new Map(),filters=new Map();
let current=null,zoom=1,board=false;
const mk=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const link=(text,url,cls)=>{let a=mk('a',text,cls);a.href=url;return a};
const option=(text,value)=>{let o=mk('option',text);o.value=String(value);return o};
const go=h=>{if(location.hash===h)render();else location.hash=h};
function updateZoom(){document.documentElement.style.setProperty('--reading',zoom);$('content').style.fontSize=zoom===1?'':(zoom*100)+'%'}
function updateStatus(r){if(r.training){const items=m.trainingList(bank,r.problem.priority);const done=items.filter(p=>p.variants.some((_,k)=>states.get(m.stateKey(p,k+1))?.solved)).length;$('work-progress').textContent=done+' / '+items.length+' probleme rezolvate în acest antrenament.';return}const done=m.solved(states,bank,r.chapter.id),total=m.list(bank,r.chapter.id).length; $('work-progress').textContent=done+' / '+total+' probleme rezolvate în capitol (în această sesiune).'}
function renderChapter(r){
 const c=r.chapter,f=filters.get(c.id)||{level:'all',lesson:'all'};filters.set(c.id,f);
 $('chapter-title').textContent=c.title;$('chapter-formula').textContent=c.formula;
 $('chapter-recap').href='../'+c.folder+'/recapitulare/index.html';$('chapter-fise').href='../'+c.folder+'/fise-de-lucru/index.html';$('chapter-sheet').href='fisa.html?capitol='+c.id;
 $('topic-filter').replaceChildren(option('Toate lecțiile','all'),...c.lessons.map(l=>option(l.title,l.n)));$('topic-filter').value=f.lesson;$('level-filter').value=f.level;
 const container=$('topic-list');container.replaceChildren();
 function refresh(){
  f.level=$('level-filter').value;f.lesson=$('topic-filter').value;
  const items=m.list(bank,c.id,f.level,f.lesson);container.replaceChildren();
  $('filter-count').textContent=items.length+' probleme · '+m.solved(states,bank,c.id)+' rezolvate în capitol';
  if(!items.length){container.append(mk('p','Nu există probleme pentru această combinație. Alege alt nivel sau altă lecție.'));return}
  for(const l of c.lessons){
   const ps=items.filter(p=>p.lesson===l.n);if(!ps.length)continue;
   const group=mk('section',undefined,'topic-group');group.append(mk('h3',l.title));
   for(const p of ps){const a=link('',m.address(p),'problem-link');a.append(mk('span',p.title),mk('small',m.levels[p.level]+' · '+p.variants.length+' variante'+(p.variants.some((v,i)=>states.get(m.stateKey(p,i+1))?.solved)?' · rezolvată':'')));group.append(a)}
   container.append(group)
  }
 }
 $('topic-filter').onchange=refresh;$('level-filter').onchange=refresh;refresh()
}
function renderTraining(){
 const target=$('training-list');target.replaceChildren();
 for(const [key,g] of Object.entries(m.groups)){
  const items=m.trainingList(bank,key),section=mk('section',undefined,'topic-group');
  const tools=mk('p');const games={unitati:'unitati-de-masura.html',viteza:'viteza.html',densitate:'densitatea.html'};tools.append(link('Fișă de antrenament – 32 variante','fisa.html?antrenament='+key),mk('span',' · '),link('Joc de antrenament – 5 niveluri','../8-jocuri/'+games[key]));
  section.append(mk('h2',g.title),mk('p',g.formula,'formula'),tools);
  for(const p of items){const a=link('',m.address(p,1,true),'problem-link');a.append(mk('span',p.title),mk('small',m.levels[p.level]+' · '+p.variants.length+' variante'));section.append(a)}
  target.append(section)
 }
}
function renderProblem(r){
 const p=r.problem,v=p.variants[r.variant-1],s=m.state(states,p,r.variant),c=r.chapter,items=r.training?m.trainingList(bank,p.priority):m.list(bank,c.id),index=items.findIndex(i=>i.id===p.id);
 $('problem-title').textContent=p.title;$('problem-meta').textContent=(r.training?m.groups[p.priority].title:c.title)+' · '+m.levels[p.level];$('problem-label').textContent='Problema '+(index+1)+' din '+items.length;
 $('back-chapter').href=r.training?'#antrenament':'#capitol-'+c.id;$('back-chapter').textContent=r.training?'← Antrenament':'← Capitolul '+c.id;
 $('associated-lesson').href='../'+c.folder+'/lectii/lectia-'+p.lesson+'.html';
 $('problem-picker').replaceChildren(...items.map((x,k)=>option((k+1)+'/'+items.length+' · '+x.title,x.id)));$('problem-picker').value=p.id;
 $('problem-picker').onchange=()=>go(m.address(items.find(x=>x.id===$('problem-picker').value),1,r.training));
 $('prev-problem').disabled=index===0;$('next-problem').disabled=index===items.length-1;
 $('prev-problem').onclick=()=>{if(index>0)go(m.address(items[index-1],1,r.training))};$('next-problem').onclick=()=>{if(index<items.length-1)go(m.address(items[index+1],1,r.training))};
 $('variant-picker').replaceChildren(...p.variants.map((_,k)=>option('Varianta '+(k+1)+' / '+p.variants.length,k+1)));$('variant-picker').value=String(r.variant);
 $('variant-picker').onchange=()=>go(m.address(p,Number($('variant-picker').value),r.training));
 $('next-variant').onclick=()=>go(m.address(p,r.variant%p.variants.length+1,r.training));
 $('statement').textContent=v.text;
 const diagram=window.CulegereDesene?.draw(p,v);$('diagram').hidden=!diagram;$('diagram').innerHTML=diagram||'';
 const fields=$('fields');fields.replaceChildren();let outputs=[];
 v.fields.forEach((f,k)=>{
  const box=mk('div',undefined,'answer-field'),label=mk('label',f.label+(f.unit?' ('+f.unit+')':'')),id='answer-'+k;label.htmlFor=id;let inp;
  if(f.kind==='choice'){inp=mk('select');inp.append(option('Alege…',''),...f.options.map((o,i)=>option(o,i)));box.append(label,inp)}
  else{inp=mk('input');inp.type='text';inp.inputMode='decimal';inp.autocomplete='off';inp.maxLength=120;
   const row=mk('div',undefined,'field-row');row.append(inp);if(f.unit)row.append(mk('span',f.unit));
   for(const [text,token,desc] of [[',',',','Introduce virgulă'],['−','-','Introduce semn minus']]){
    const b=mk('button',text);b.type='button';b.setAttribute('aria-label',desc);b.onclick=()=>{const a=inp.selectionStart??inp.value.length,z=inp.selectionEnd??a;inp.value=(inp.value.slice(0,a)+token+inp.value.slice(z)).slice(0,120);change();inp.focus();inp.setSelectionRange(a+1,a+1)};row.append(b);
   }box.append(label,row)
  }
  const out=mk('output');out.setAttribute('aria-live','polite');outputs.push(out);box.append(out);fields.append(box);inp.id=id;inp.value=s.answers[k];
  function change(){s.answers[k]=inp.value;s.checked=false;s.solved=false;outputs.forEach(o=>{o.textContent='';o.classList.remove('bad')});$('feedback').textContent='';updateStatus(r)}
  inp.oninput=change;if(f.kind==='choice')inp.onchange=change
 });
 function feedback(){
  let count=0;v.fields.forEach((f,k)=>{let j=m.judge(f,s.answers[k],parse);if(j.ok)count++;outputs[k].textContent=j.text;outputs[k].classList.toggle('bad',!j.ok)});
  s.checked=true;s.solved=count===v.fields.length;$('feedback').textContent=count+' / '+v.fields.length+' răspunsuri corecte.';updateStatus(r)
 }
 $('answer-form').onsubmit=e=>{e.preventDefault();feedback()};
 $('clear-answers').onclick=()=>{s.answers=v.fields.map(()=> '');s.checked=false;s.solved=false;s.revealed=false;renderProblem(r)};
 const sol=$('solution');sol.open=s.revealed;sol.ontoggle=()=>{s.revealed=sol.open};const solBody=$('solution-content');solBody.replaceChildren();
 v.fields.forEach(f=>{let a=mk('article');a.append(mk('p',f.label+': '+m.correct(f)),mk('p',f.solution));solBody.append(a)});
 $('feedback').textContent='';if(s.checked)feedback();updateStatus(r)
}
function render(){
 const hash=location.hash;current=m.route(bank,hash);const home=current.kind==='home';
 document.body.classList.toggle('vi',home);document.body.classList.toggle('book',home);document.body.classList.toggle('board',!home&&board);
 $('home').hidden=!home;$('training-view').hidden=current.kind!=='training';$('chapter-view').hidden=current.kind!=='chapter';$('problem-view').hidden=current.kind!=='problem';$('content').classList.toggle('frame',home);
 $('route-status').textContent=current.invalid?'Adresa problemei nu este validă. Alege un capitol.':'';
 if(current.kind==='training')renderTraining();
 if(current.kind==='chapter')renderChapter(current);
 if(current.kind==='problem')renderProblem(current);
 updateZoom();document.title=(home?'Culegere de probleme':current.kind==='chapter'?current.chapter.title:current.kind==='training'?'Antrenament esențial':current.problem.title)+' · Clasa a VI-a';
 $('content').focus();window.scrollTo(0,0)
}
$('skip-content').onclick=e=>{e.preventDefault();$('content').focus()};
$('font-up').onclick=()=>{zoom=Math.min(1.5,Math.round((zoom+.1)*100)/100);updateZoom()};
$('font-down').onclick=()=>{zoom=Math.max(.85,Math.round((zoom-.1)*100)/100);updateZoom()};
$('board').onclick=()=>{board=!board;document.body.classList.toggle('board',board);$('board').setAttribute('aria-pressed',String(board))};
$('print-problem').onclick=()=>window.print();
$('options').addEventListener('keydown',e=>{if(e.key==='Escape'){$('options').open=false;$('options').querySelector('summary').focus()}});
document.addEventListener('click',e=>{if($('options').open&&!$('options').contains(e.target))$('options').open=false});
window.addEventListener('hashchange',render);render()
})();
