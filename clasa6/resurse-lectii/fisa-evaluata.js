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
// Ciornă locală, izolată la fila de browser și la fișa curentă; expiră după 8 ore de inactivitate.
const draftKey='fizica-VI-fisa-v3:'+kind+':'+lesson,ttl=8*60*60*1000;
let storage=null,storageFailed=false;
try{storage=window.sessionStorage||null;if(!storage)storageFailed=true}catch{storageFailed=true}
const message=s=>status.textContent=s+(storageFailed?' Salvarea temporară nu este disponibilă; evită reîncărcarea paginii.':'');
function clearDraft(){try{storage?.removeItem(draftKey)}catch{storageFailed=true}}
function fingerprint(tasks){let hash=2166136261;for(const c of JSON.stringify(tasks)){hash=Math.imul(hash^c.charCodeAt(0),16777619)}return String(hash>>>0)}
function validMatrix(data,tasks,check){return Array.isArray(data)&&data.length===tasks.length&&data.every((row,i)=>Array.isArray(row)&&row.length===tasks[i].parts.length&&row.every(check))}
function saveDraft(){
 if(!session||!storage)return;
 try{storage.setItem(draftKey,JSON.stringify({version:3,at:Date.now(),identity:session.identity,fingerprint:session.fingerprint,responses:answers(),notes:notes(),submitted:session.submitted,marks:session.marks,initial:session.initial||null,revision:session.revision||0}))}
 catch{storageFailed=true;clearDraft();message('Ciorna nu a putut fi salvată.')}
}
function readDraft(){
 if(!storage)return null;
 try{const raw=storage.getItem(draftKey);if(!raw)return null;const d=JSON.parse(raw);
  if(d.version!==3||!Number.isFinite(d.at)||Date.now()-d.at>ttl||d.at>Date.now()+60000){clearDraft();return null}return d
 }catch{clearDraft();return null}
}
const answers=()=>session.fields.map(row=>row.map(f=>f.value));
const notes=()=>session.notes.map(n=>n.value);
const grades=()=>ev.grade(session.tasks,answers(),session.marks,parse);
const initialGrade=()=>session.initial?ev.grade(session.tasks,session.initial.responses,session.initial.marks,parse):null;
const reportFor=g=>ev.report(g,initialGrade());
function answerChanged(i,j){
 if(!session)return;if(!session.submitted){saveDraft();return}
 if(session.tasks[i].parts[j].kind==='open'){
  session.marks[i][j]=null;const control=session.selfControls[i][j];
  if(control)control.select.value='';
 }
 session.revision++;updateScores();
}
function focusPending(g){
 for(const [i,row] of g.rows.entries())for(const [j,p] of row.pieces.entries())if(p.earned===null){
  const control=session.selfControls[i][j];if(control){
   message('Completează autoevaluarea cerinței '+(i+1)+' pentru a putea salva PDF-ul.');
   control.select.scrollIntoView?.({block:'center',behavior:'smooth'});control.select.focus();return;
  }
 }
}
function renderTasks(){
 const container=$('#tasks');container.replaceChildren();session.fields=[];session.notes=[];session.feedback=[];session.prints=[];session.marks=session.tasks.map(t=>t.parts.map(()=>null));
 for(const [i,t] of session.tasks.entries()){
  const box=el('article',undefined,'task');let title=el('h3',(i+1)+'. '+t.q,'fisa-task-title');box.append(title,el('p',ev.points(t.max)+' p','fisa-available'));
  const fields=[];
  for(const [j,p] of t.parts.entries()){
   const row=el('div',undefined,'fisa-field'+(t.parts.length>1?' fisa-subraspuns':'')),id='answer-'+i+'-'+j,lab=el('label',p.label+(p.kind==='number'&&p.unit?' ('+p.unit+')':'')+' · '+ev.points(p.max)+' p');lab.htmlFor=id;row.append(lab);
   let inp;
   if(p.kind==='choice'){inp=el('select');inp.append(option('Alege răspunsul',''),...p.options.map((o,k)=>option(o,k)))}
   else if(p.kind==='open'){inp=el('textarea');inp.rows=t.parts.length>1?2:3;inp.maxLength=4000}
   else{const line=el('div',undefined,'fisa-number-row');inp=el('input');inp.type='text';inp.inputMode='decimal';inp.autocomplete='off';inp.maxLength=120;
    const comma=el('button',',','fisa-comma');comma.type='button';comma.setAttribute('aria-label','Introdu virgulă');comma.onclick=()=>{let a=inp.selectionStart??inp.value.length,b=inp.selectionEnd??a;inp.value=inp.value.slice(0,a)+','+inp.value.slice(b);inp.focus();inp.setSelectionRange(a+1,a+1);answerChanged(i,j)};line.append(inp,comma);row.append(line);session.buttons.push(comma)}
   inp.id=id;if(p.kind==='choice')inp.onchange=()=>answerChanged(i,j);else inp.oninput=()=>answerChanged(i,j);if(p.kind!=='number')row.append(inp);fields.push(inp);box.append(row)
  }
  const note=el('textarea');note.id='notes-'+i;note.rows=2;note.maxLength=4000;note.className='fisa-note';note.setAttribute('aria-label','Calcule / raționament');note.oninput=()=>{if(session?.submitted){session.revision++;copyPrint()}saveDraft()};const work=el('details',undefined,'fisa-work');work.append(el('summary','Calcule / raționament (opțional)'),note);if(t.parts.some(p=>p.kind==='number'))box.append(work);
  const feedback=el('div',undefined,'fisa-feedback');feedback.hidden=true;box.append(feedback);
  const printed=el('div',undefined,'print-copy fisa-report-copy');box.append(printed);container.append(box);
  session.fields.push(fields);session.notes.push(note);session.feedback.push(feedback);session.prints.push(printed)
 }
}
function updateScores(){
 const g=grades();session.grade=g;$('#evaluation-summary').hidden=false;
 const pendingText=g.pending===1?'1 răspuns de autoevaluat':g.pending+' răspunsuri de autoevaluat';
 $('#evaluation-summary').textContent=ev.initialSummary(initialGrade())+' '+(g.pending?'Punctaj în curs: '+ev.points(1000+g.automatic+g.self)+' p · '+pendingText+'.':'Punctaj final formativ: '+ev.points(g.total)+' / 100 p.')+' · 10 p din oficiu. Automat: '+ev.points(g.automatic)+' / '+ev.points(g.autoMax)+' p'+(g.selfMax?' · Autoevaluat: '+ev.points(g.self)+' / '+ev.points(g.selfMax)+' p':'')+'. '+(g.pending?'Apasă Salvează PDF pentru a merge la prima autoevaluare necompletată.':'Poți corecta răspunsurile; punctajul se actualizează automat.');
 for(const [i,r] of g.rows.entries()){
  session.scores[i].textContent=r.earned===null?'Punctaj în curs / '+ev.points(r.max)+' p':ev.points(r.earned)+' / '+ev.points(r.max)+' p';
  for(const [j,p] of r.pieces.entries()){
   const control=session.selfControls[i][j],input=session.fields[i][j];
   session.partScores[i][j].textContent=p.earned===null?'De autoevaluat':ev.points(p.earned)+' / '+ev.points(p.max)+' p'+(p.method==='automat'?(p.earned===p.max?' · Corect':' · Incorect / necompletat'):' · Autoevaluat');
   const state=p.earned===null?'pending':p.earned===p.max?'correct':p.earned>0?'partial':'incorrect';
   input.setAttribute('data-result',state);session.partScores[i][j].setAttribute('data-result',state);
   if(control){control.wrap.hidden=!input.value.trim();control.select.value=session.marks[i][j]===null?'':String(session.marks[i][j]);}
  }
 }
 // Butonul este accesibil și la autoevaluare incompletă: conduce la câmpul rămas.
 $('#pdf').disabled=!!session.exporting;$('#print').disabled=false;copyPrint(g);
 saveDraft();message(g.pending?'Corectează răspunsurile și alege punctajul pentru explicațiile redactate.':'Poți corecta răspunsurile greșite. Salvează PDF-ul când ai terminat.');
}
function evaluate(restoring=false){
 if(!session)return;if(session.submitted){updateScores();return}
 const filled=answers().flat().filter(x=>String(x).trim()).length,all=session.tasks.reduce((n,t)=>n+t.parts.length,0);
 if(!restoring&&!confirm(filled<all?'Există răspunsuri necompletate. Verifici fișa acum? Vei putea corecta și completa răspunsurile.':'Verifici fișa? Vei vedea baremul și vei putea corecta răspunsurile.'))return;
 if(!restoring){session.initial={responses:answers(),marks:session.tasks.map(t=>t.parts.map(()=>null))};session.revision=0}
 session.submitted=true;$('#evaluate').hidden=true;session.scores=[];session.partScores=[];session.selfControls=[];
 for(const [i,t] of session.tasks.entries()){
  const block=session.feedback[i];block.hidden=false;const score=el('strong');session.scores.push(score);block.append(score);
  const sub=[],controls=[];for(const [j,p] of t.parts.entries()){
   const line=el('p');line.append(el('span',p.label+': '),el('strong',''));let result=line.children[1];sub.push(result);block.append(line);
   let control=null;
   if(p.kind==='open'){
    const wrap=el('div',undefined,'fisa-self-control'),lab=el('label','Autoevaluează: '+p.label);const select=el('select');select.id='self-'+i+'-'+j;lab.htmlFor=select.id;select.append(option('Alege punctajul justificat (0%, 50%, 100%)',''),option('Incorect sau incomplet esențial – 0%','0'),option('Parțial corect – 50%','0.5'),option('Corect sau formulare echivalentă – 100%','1'));select.onchange=()=>{session.marks[i][j]=select.value===''?null:Number(select.value);
     // Înghețăm prima autoevaluare a răspunsului inițial, nu punctajul răspunsului corectat.
     if(session.initial&&session.initial.marks[i][j]===null&&session.marks[i][j]!==null&&session.initial.responses[i][j].trim()&&session.initial.responses[i][j]===session.fields[i][j].value)session.initial.marks[i][j]=session.marks[i][j];
     session.revision++;updateScores()};wrap.append(lab,select,el('p','Model: '+p.expected,'fisa-key'));block.append(wrap);control={wrap,select};
   }
   controls.push(control);
  }
  session.partScores.push(sub);session.selfControls.push(controls);block.append(el('p','Răspuns corect / model: '+t.key,'fisa-key'));
 }
 updateScores();if(!restoring)$('#evaluation-summary').focus()
}
function answerTexts(g=grades()){
 const memo=notes();
 return g.rows.map((r,i)=>r.pieces.map(p=>p.label+(p.unit?' ('+p.unit+')':'')+': '+(p.raw.trim()?p.raw:'—')).join('\n')+(memo[i].trim()?'\nCalcule / raționament: '+memo[i]:''))
}
function copyPrint(grade){
 if(!session)return;const g=session.submitted?(grade||grades()):null,aa=g?answerTexts(g):answers().map(r=>r.join('\n')),report=g&&g.total!==null?reportFor(g):null;
 for(const [i,p] of session.prints.entries())p.textContent=(aa[i]||'____________________________')+(report?'\n'+report.rows[i].score+'\nRăspuns corect / model: '+session.tasks[i].key+'\n'+report.rows[i].details:'')
}
function start(identity,draft=null){
 const {surname,given,className,catalog}=identity;
 if(!surname||!given||!className){message('Completează numele, prenumele și clasa.');return}
 if(!source.validCatalog(String(catalog))){message('Numărul din catalog trebuie să fie întreg, între 1 și 32.');$('#catalog').focus();return}
 try{const variant=source.generate(lesson,String(catalog)),tasks=ev.build(kind,lesson,variant,window.FisaBareme,window.CulegereVI);session={variant,tasks,fingerprint:fingerprint(tasks),identity:{surname,given,className,catalog:variant.n,date:identity.date||new Date().toLocaleDateString('ro-RO')},buttons:[],submitted:false};if(draft){
   const validString=x=>typeof x==='string'&&x.length<=4000,validMark=x=>[null,0,0.5,1].includes(x),validInitial=x=>x&&validMatrix(x.responses,tasks,validString)&&validMatrix(x.marks,tasks,validMark);
   if(draft.fingerprint!==session.fingerprint||!validMatrix(draft.responses,tasks,validString)||!validMatrix(draft.marks,tasks,validMark)||!Array.isArray(draft.notes)||draft.notes.length!==tasks.length||!draft.notes.every(validString)||typeof draft.submitted!=='boolean'||(draft.submitted&&!validInitial(draft.initial)))throw Error('Ciornă incompatibilă');
  }
  renderTasks()}catch(err){console.error(err);session=null;if(draft){clearDraft();form.reset();message('Ciorna expirată sau incompatibilă a fost eliminată. Poți genera o fișă nouă.')}else message('Baremul nu poate fi încărcat. Reîncarcă pagina.');return}
 form.querySelectorAll('input,button').forEach(e=>e.disabled=true);$('#identity-text').textContent=surname+' '+given+' · Clasa '+className+' · Nr. catalog '+session.variant.n+' · Varianta '+session.variant.n+' / 32 · '+session.identity.date;
 $('#evaluate').hidden=false;$('#pdf').disabled=true;$('#print').disabled=true;$('#evaluation-summary').hidden=true;sheet.hidden=false;
 if(draft){
  for(const [i,row] of session.fields.entries())for(const [j,f] of row.entries())f.value=draft.responses[i][j];
  session.notes.forEach((f,i)=>f.value=draft.notes[i]);session.marks=draft.marks;session.initial=draft.initial;session.revision=Number.isSafeInteger(draft.revision)?draft.revision:0;
  if(draft.submitted)evaluate(true);else{copyPrint();saveDraft()}
  message('Fișa și progresul au fost recuperate din această filă. Poți continua.');
 }else{saveDraft();message('Varianta '+session.variant.n+' a fost generată.'+(storage?' Progresul se păstrează temporar în această filă, până la încheierea sesiunii.':''));session.fields[0][0].focus()}
}
form.addEventListener('submit',e=>{e.preventDefault();if(session)return;start({surname:$('#surname').value.trim(),given:$('#given').value.trim(),className:$('#className').value.trim(),catalog:$('#catalog').value.trim()})});
$('#evaluate').onclick=()=>evaluate();
const draft=readDraft();
if(draft){
 const id=draft.identity;
 if(id&&typeof id.surname==='string'&&id.surname.trim()&&id.surname.length<=80&&typeof id.given==='string'&&id.given.trim()&&id.given.length<=80&&typeof id.className==='string'&&id.className.trim()&&id.className.length<=20&&source.validCatalog(String(id.catalog))&&typeof id.date==='string'&&id.date.length<=30){
  $('#surname').value=id.surname;$('#given').value=id.given;$('#className').value=id.className;$('#catalog').value=String(id.catalog);start(id,draft);
 }else clearDraft()
}
$('#reset').onclick=()=>{if(!session)return;if((session.submitted||answers().flat().some(x=>x.trim())||notes().some(x=>x.trim()))&&!confirm('Închei sesiunea? Ciorna, răspunsurile și punctajul din această filă vor fi șterse. Asigură-te că ai salvat PDF-ul.'))return;clearDraft();session=null;sheet.hidden=true;$('#tasks').replaceChildren();form.reset();form.querySelectorAll('input,button').forEach(e=>e.disabled=false);message('Sesiunea a fost încheiată.');$('#surname').focus()};
$('#print').onclick=()=>{if(!session?.submitted)return;const g=grades();if(g.pending){focusPending(g);return}copyPrint(g);window.print()};window.addEventListener('beforeunload',e=>{if(session&&(session.submitted||answers().flat().some(x=>x.trim())||notes().some(x=>x.trim()))){saveDraft();e.preventDefault();e.returnValue=''}});
window.addEventListener('beforeprint',()=>copyPrint());
$('#pdf').onclick=async()=>{if(!session?.submitted||session.exporting)return;const g=grades();if(g.pending){focusPending(g);return}const button=$('#pdf'),active=session,revision=session.revision;session.exporting=true;button.disabled=true;try{
 const ch=kind.startsWith('cap')?Number(kind.slice(3)):lesson,id={...session.identity},data={title:session.variant.title,ch,n:lesson,tasks:session.variant.tasks,evaluation:reportFor(g)};if(kind==='culegere'){data.kind='culegere';if(lesson>=7)data.group=group}
 const prefix=kind==='culegere'?'culegere-VI-'+(lesson>=7?'antrenament-'+key:'cap'+lesson):kind==='recap'||kind==='final'?'recapitulare-VI-'+(lesson===7?'finala':'cap'+lesson):'fisa-VI-'+kind+'-L'+lesson;
 const filename=(prefix+'-V'+id.catalog+'-'+id.className+'-'+id.surname+'-'+id.given+'.pdf').replace(/[\\/:*?"<>|]/g,'_');
 const state=await pdf.save(pdf.make(data,id,answerTexts(g)),filename);if(session===active)message(state==='cancelled'?'Salvarea a fost anulată.':session.revision!==revision?'PDF-ul reflectă răspunsurile de la momentul salvării. Salvează din nou dacă ai făcut corecturi.':'PDF-ul este pregătit pentru salvare.')
 }catch(err){console.error(err);if(session===active)message('PDF-ul nu a putut fi creat. Folosește Tipărește / Salvează ca PDF.')}finally{if(session===active){session.exporting=false;button.disabled=false}}};
})();
