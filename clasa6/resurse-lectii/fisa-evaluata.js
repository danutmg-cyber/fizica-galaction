(()=>{'use strict';
const $=s=>document.querySelector(s),form=$('#identification'),sheet=$('#sheet'),status=$('#status'),kind=document.body.dataset.kind,ev=window.FisaEvaluare,parse=window.TestVI.parseNumber;
let lesson=Number(document.body.dataset.lesson),source,pdf,group,key,session=null;
if(kind==='culegere'){
 source=window.CulegereFisa;pdf=window.RecapPdf;const params=new URLSearchParams(location.search);key=params.get('antrenament');let index=key===null?-1:source.trainingKeys.indexOf(key);lesson=key===null?Number(params.get('capitol')||'1'):index<0?0:7+index;
 const chapter=lesson>=7?{title:source.trainingTitles[lesson-7]}:window.CulegereVI.chapters.find(c=>c.id===lesson);
 if(!chapter?.title){status.textContent='Capitol nevalid. Revino la cuprinsul culegerii.';form.hidden=true;return}
 group=chapter.title;$('#sheet-chapter').textContent=group;$('#sheet-return').href=lesson>=7?'index.html#antrenament':'index.html#capitol-'+lesson;
}else if(kind==='recap'||kind==='final'){source=window.Recap6;pdf=window.RecapPdf}
else{source=window['Cap'+kind.replace('cap','')];pdf=window.Cap1Pdf}
if(!source||!pdf||!ev){status.textContent='Fișa nu a putut fi inițializată. Reîncarcă pagina.';form.hidden=true;return}
const el=(tag,txt,cls)=>{let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
const option=(text,val)=>{const o=el('option',text);o.value=String(val);return o};
const message=s=>status.textContent=s;
const answers=()=>session.fields.map(row=>row.map(f=>f.value));
const notes=()=>session.notes.map(n=>n.value);
const grades=()=>ev.grade(session.tasks,answers(),session.marks,parse);
function renderTasks(){
 const container=$('#tasks');container.replaceChildren();session.fields=[];session.notes=[];session.feedback=[];session.prints=[];session.marks=session.tasks.map(t=>t.parts.map(()=>null));
 for(const [i,t] of session.tasks.entries()){
  const box=el('article',undefined,'task');let title=el('h3',(i+1)+'. '+t.q,'fisa-task-title');box.append(title,el('p',ev.points(t.max)+' p','fisa-available'));
  const fields=[];
  for(const [j,p] of t.parts.entries()){
   const row=el('div',undefined,'fisa-field'),id='answer-'+i+'-'+j,lab=el('label',p.label+(p.kind==='number'&&p.unit?' ('+p.unit+')':'')+' · '+ev.points(p.max)+' p');lab.htmlFor=id;row.append(lab);
   let inp;
   if(p.kind==='choice'){inp=el('select');inp.append(option('Alege răspunsul',''),...p.options.map((o,k)=>option(o,k)))}
   else if(p.kind==='open'){inp=el('textarea');inp.rows=3;inp.maxLength=4000}
   else{const line=el('div',undefined,'fisa-number-row');inp=el('input');inp.type='text';inp.inputMode='decimal';inp.autocomplete='off';inp.maxLength=120;
    const comma=el('button',',','fisa-comma');comma.type='button';comma.setAttribute('aria-label','Introdu virgulă');comma.onclick=()=>{let a=inp.selectionStart??inp.value.length,b=inp.selectionEnd??a;inp.value=inp.value.slice(0,a)+','+inp.value.slice(b);inp.focus();inp.setSelectionRange(a+1,a+1)};line.append(inp,comma);row.append(line);session.buttons.push(comma)}
   inp.id=id;if(p.kind!=='number')row.append(inp);fields.push(inp);box.append(row)
  }
  const note=el('textarea');note.id='notes-'+i;note.rows=2;note.maxLength=4000;note.className='fisa-note';note.setAttribute('aria-label','Calcule / raționament');const work=el('details',undefined,'fisa-work');work.append(el('summary','Calcule / raționament (opțional)'),note);if(t.parts.some(p=>p.kind==='number'))box.append(work);
  const feedback=el('div',undefined,'fisa-feedback');feedback.hidden=true;box.append(feedback);
  const printed=el('div',undefined,'print-copy fisa-report-copy');box.append(printed);container.append(box);
  session.fields.push(fields);session.notes.push(note);session.feedback.push(feedback);session.prints.push(printed)
 }
}
function updateScores(){
 const g=grades();session.grade=g;$('#evaluation-summary').hidden=false;
 $('#evaluation-summary').textContent=(g.pending?'Punctaj în curs: '+ev.points(1000+g.automatic+g.self)+' p · '+g.pending+' răspunsuri de autoevaluat.':'Punctaj final formativ: '+ev.points(g.total)+' / 100 p')+' · 10 p din oficiu. Automat: '+ev.points(g.automatic)+' / '+ev.points(g.autoMax)+' p'+(g.selfMax?' · Autoevaluat: '+ev.points(g.self)+' / '+ev.points(g.selfMax)+' p':'')+'.';
 for(const [i,r] of g.rows.entries()){
  session.scores[i].textContent=r.earned===null?'Punctaj în curs / '+ev.points(r.max)+' p':ev.points(r.earned)+' / '+ev.points(r.max)+' p';
  for(const [j,p] of r.pieces.entries())session.partScores[i][j].textContent=p.earned===null?'De autoevaluat':ev.points(p.earned)+' / '+ev.points(p.max)+' p'+(p.method==='automat'?(p.earned===p.max?' · Corect':' · Incorect / necompletat'):' · Autoevaluat');
 }
 $('#pdf').disabled=g.pending!==0;$('#print').disabled=g.pending!==0;copyPrint();
 message(g.pending?'Compară explicațiile cu baremul și completează autoevaluarea.':'Evaluare finalizată. Salvează PDF-ul cu punctaj și răspunsuri corecte.');
}
function evaluate(){
 if(!session||session.submitted)return;
 const filled=answers().flat().filter(x=>String(x).trim()).length,all=session.tasks.reduce((n,t)=>n+t.parts.length,0);
 if(!confirm(filled<all?'Există răspunsuri necompletate. Predai fișa? După predare răspunsurile nu mai pot fi modificate.':'Predai fișa? După predare răspunsurile nu mai pot fi modificate.'))return;
 session.submitted=true;session.fields.flat().concat(session.notes,session.buttons).forEach(f=>f.disabled=true);$('#evaluate').hidden=true;session.scores=[];session.partScores=[];
 for(const [i,t] of session.tasks.entries()){
  const block=session.feedback[i];block.hidden=false;const score=el('strong');session.scores.push(score);block.append(score);
  const sub=[];for(const [j,p] of t.parts.entries()){
   const line=el('p');line.append(el('span',p.label+': '),el('strong',''));let result=line.children[1];sub.push(result);block.append(line);
   if(p.kind==='open'&&session.fields[i][j].value.trim()){
    const lab=el('label','Compară răspunsul tău cu modelul:');const select=el('select');select.id='self-'+i+'-'+j;lab.htmlFor=select.id;select.append(option('Alege punctajul justificat',''),option('Incorect sau incomplet esențial – 0%','0'),option('Parțial corect – 50%','0.5'),option('Corect sau formulare echivalentă – 100%','1'));select.onchange=()=>{session.marks[i][j]=select.value===''?null:Number(select.value);updateScores()};block.append(lab,select,el('p','Model: '+p.expected,'fisa-key'))
   }
  }
  session.partScores.push(sub);block.append(el('p','Răspuns corect / model: '+t.key,'fisa-key'));
 }
 updateScores();$('#evaluation-summary').focus()
}
function answerTexts(){
 const g=grades(),memo=notes();
 return g.rows.map((r,i)=>r.pieces.map(p=>p.label+(p.unit?' ('+p.unit+')':'')+': '+(p.raw.trim()?p.raw:'—')).join('\n')+(memo[i].trim()?'\nCalcule / raționament: '+memo[i]:''))
}
function copyPrint(){
 if(!session)return;let g=session.submitted?grades():null,aa=g?answerTexts():answers().map(r=>r.join('\n'));
 for(const [i,p] of session.prints.entries())p.textContent=(aa[i]||'____________________________')+(g&&g.total!==null?'\n'+ev.report(g).rows[i].score+'\nRăspuns corect / model: '+session.tasks[i].key+'\n'+ev.report(g).rows[i].details:'')
}
form.addEventListener('submit',e=>{e.preventDefault();if(session)return;const surname=$('#surname').value.trim(),given=$('#given').value.trim(),className=$('#className').value.trim(),catalog=$('#catalog').value.trim();
 if(!surname||!given||!className){message('Completează numele, prenumele și clasa.');return}
 if(!source.validCatalog(catalog)){message('Numărul din catalog trebuie să fie întreg, între 1 și 32.');$('#catalog').focus();return}
 try{const variant=source.generate(lesson,catalog),tasks=ev.build(kind,lesson,variant,window.FisaBareme,window.CulegereVI);session={variant,tasks,identity:{surname,given,className,catalog:variant.n,date:new Date().toLocaleDateString('ro-RO')},buttons:[],submitted:false};renderTasks()}catch(err){console.error(err);session=null;message('Baremul nu poate fi încărcat. Reîncarcă pagina.');return}
 form.querySelectorAll('input,button').forEach(e=>e.disabled=true);$('#identity-text').textContent=surname+' '+given+' · Clasa '+className+' · Nr. catalog '+session.variant.n+' · Varianta '+session.variant.n+' / 32 · '+session.identity.date;
 $('#evaluate').hidden=false;$('#pdf').disabled=true;$('#print').disabled=true;$('#evaluation-summary').hidden=true;sheet.hidden=false;message('Varianta '+session.variant.n+' a fost generată.');session.fields[0][0].focus()
});
$('#evaluate').onclick=evaluate;
$('#reset').onclick=()=>{if(!session)return;if((session.submitted||answers().flat().some(x=>x.trim())||notes().some(x=>x.trim()))&&!confirm('Închei sesiunea? Răspunsurile și punctajul neexportate vor fi șterse.'))return;session=null;sheet.hidden=true;$('#tasks').replaceChildren();form.reset();form.querySelectorAll('input,button').forEach(e=>e.disabled=false);message('Sesiunea a fost încheiată.');$('#surname').focus()};
$('#print').onclick=()=>{if(!session?.submitted||grades().total===null)return;copyPrint();window.print()};window.addEventListener('beforeprint',copyPrint);
$('#pdf').onclick=async()=>{if(!session?.submitted||grades().total===null)return;const button=$('#pdf'),active=session;button.disabled=true;try{
 const ch=kind.startsWith('cap')?Number(kind.slice(3)):lesson,id={...session.identity},data={title:session.variant.title,ch,n:lesson,tasks:session.variant.tasks,evaluation:ev.report(grades())};if(kind==='culegere'){data.kind='culegere';if(lesson>=7)data.group=group}
 const prefix=kind==='culegere'?'culegere-VI-'+(lesson>=7?'antrenament-'+key:'cap'+lesson):kind==='recap'||kind==='final'?'recapitulare-VI-'+(lesson===7?'finala':'cap'+lesson):'fisa-VI-'+kind+'-L'+lesson;
 const filename=(prefix+'-V'+id.catalog+'-'+id.className+'-'+id.surname+'-'+id.given+'.pdf').replace(/[\\/:*?"<>|]/g,'_');
 const state=await pdf.save(pdf.make(data,id,answerTexts()),filename);if(session===active)message(state==='cancelled'?'Salvarea a fost anulată.':'PDF-ul este pregătit pentru salvare.')
 }catch(err){console.error(err);if(session===active)message('PDF-ul nu a putut fi creat. Folosește Tipărește / Salvează ca PDF.')}finally{if(session===active)button.disabled=grades().total===null}};
})();
