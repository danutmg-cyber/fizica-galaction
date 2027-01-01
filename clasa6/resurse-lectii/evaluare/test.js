/* Flux local, fără stocare nominală și fără soluții în DOM înainte de predare. */
(()=>{'use strict';
const $=id=>document.getElementById(id),api=window.TestVI,test=Number(document.body.dataset.test),entry=$('entry'),work=$('work'),report=$('report'),form=$('identity'),picker=$('picker'),box=$('question'),modal=$('confirm-submit');
let session=null,done=null,idx=0,outside=false;
const mk=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const fmtTime=ms=>new Date(ms).toLocaleString('ro-RO');
function active(){return session!==null&&done===null}
function filled(){return session.answers.filter(x=>x.trim()!=='').length}
function sync(){
 const q=picker.options;for(let i=0;i<q.length;i++)q[i].textContent=(i+1)+' / 18 · '+(session.answers[i].trim()?'completat':'necompletat');
 picker.value=String(idx);$('prev').disabled=idx===0;$('next').disabled=idx===17;$('progress').textContent='Răspunsuri completate: '+filled()+' / 18';
}
function setAnswer(val){if(!active())return;session.answers[idx]=val;sync()}
function render(focus=false){
 if(!active())return;const item=session.variant.items[idx];box.replaceChildren();
 const q=mk('p','Subiectul '+['I','II','III'][Math.floor(idx/6)]+' · Item '+(idx+1)+' / 18 · 0,50 p','question-title');
 const prompt=mk('h2',item.q,'question-prompt');prompt.id='prompt';prompt.tabIndex=-1;box.append(q,prompt);
 if(item.kind==='choice'){
  const group=mk('div',undefined,'choices');group.setAttribute('role','group');group.setAttribute('aria-labelledby','prompt');
  item.options.forEach((v,k)=>{const label=mk('label',undefined,'choice'),inp=mk('input');inp.type='radio';inp.name='answer';inp.value=String(k);inp.checked=session.answers[idx]===String(k);inp.addEventListener('change',()=>setAnswer(inp.value));label.append(inp,mk('span',v));group.append(label)});box.append(group);
 }else{
  const row=mk('div',undefined,'number-row'),input=mk('input');input.type='text';input.inputMode='decimal';input.id='numeric';input.autocomplete='off';input.maxLength=120;input.value=session.answers[idx];input.setAttribute('aria-label','Răspuns numeric');input.addEventListener('input',()=>setAnswer(input.value));
  row.append(input,mk('span',item.unit||'(fără unitate)'));
  for(const [text,token,desc] of [[',',',','Introduce virgulă'],['−','-','Introduce minus'],['×10^','×10^','Introduce notație științifică']]){
   const btn=mk('button',text);btn.type='button';btn.setAttribute('aria-label',desc);btn.onclick=()=>{let start=input.selectionStart??input.value.length,end=input.selectionEnd??start;input.value=(input.value.slice(0,start)+token+input.value.slice(end)).slice(0,120);setAnswer(input.value);input.focus();input.setSelectionRange(Math.min(start+token.length,input.value.length),Math.min(start+token.length,input.value.length))};row.append(btn);
  }
  box.append(row,mk('p','Scrie valoarea în unitatea indicată, cu sau fără simbolul acelei unități.','notice'));
 }
 sync();if(focus)prompt.focus();
}
form.addEventListener('submit',e=>{
 e.preventDefault();if(session)return;
 const student=$('student').value.trim(),cl=$('className').value.trim(),catalog=$('catalog').value.trim();
 if(!student||!cl){$('entry-status').textContent='Completează numele și prenumele, respectiv clasa.';return}
 if(!api.validCatalog(catalog)){$('entry-status').textContent='Numărul din catalog trebuie să fie întreg între 1 și 32.';$('catalog').focus();return}
 const variant=api.generate(test,catalog,cl);
 session={student,className:variant.className,catalog:variant.n,variant,answers:Array(18).fill(''),start:Date.now(),integrity:$('integrity').checked,leaves:0,blocked:0};
 done=null;idx=0;outside=false;picker.replaceChildren();for(let i=0;i<18;i++){const o=mk('option');o.value=String(i);picker.append(o)}
 $('entry-status').textContent='';$('session-label').textContent=student+' · '+variant.className+' · Catalog '+variant.n+' · Varianta '+variant.n+'/32';entry.hidden=true;work.hidden=false;report.hidden=true;$('warning').textContent='';render(true)
});
$('prev').onclick=()=>{if(active()&&idx>0){idx--;render(true)}};
$('next').onclick=()=>{if(active()&&idx<17){idx++;render(true)}};
picker.onchange=()=>{if(active()){idx=Number(picker.value);render(true)}};
$('submit').onclick=()=>{if(active()){$('missing').textContent=filled()===18?'Toate cele 18 cerințe au răspuns.':'Ai '+(18-filled())+' cerințe necompletate. Acestea primesc 0 puncte.';if(typeof modal.showModal==='function')modal.showModal();else if(confirm($('missing').textContent+' Predai testul?'))finish()}};
$('continue').onclick=()=>modal.close();
$('confirm').onclick=()=>{if(modal.open)modal.close();finish()};
function finish(){
 if(!active())return;const result=api.grade(session.variant,session.answers);done={...result,end:Date.now()};
 work.hidden=true;report.hidden=false;
 $('report-title').textContent='Rezultat – '+session.variant.title;$('report-title').tabIndex=-1;$('report-title').focus();
 $('report-identity').textContent=session.student+' · Clasa '+session.className+' · Nr. catalog '+session.catalog+' · Varianta '+session.catalog+'/32';
 $('report-time').textContent='Început: '+fmtTime(session.start)+' · Predare: '+fmtTime(done.end)+' · Durată: '+Math.max(0,Math.round((done.end-session.start)/1000))+' s';
 $('score').textContent=done.score+' / 100 p · Nota '+(done.score/10).toLocaleString('ro-RO');
 $('report-extra').textContent='10 p din oficiu. '+(session.integrity?'Mod anticopiere activ: '+session.leaves+' părăsiri ale filei/ferestrei, '+session.blocked+' acțiuni blocate. Aceste evenimente nu dovedesc copierea și nu modifică punctajul.':'Mod anticopiere inactiv.');
 const list=$('results');list.replaceChildren();
 for(const r of done.rows){
  const n=mk('article',undefined,'report-item'),v=r.item,answer=v.kind==='choice'&&/^[0-9]+$/.test(r.raw)?v.options[Number(r.raw)]??r.raw:r.raw;
  n.append(mk('p',v.id+'. '+v.q));if(v.kind==='choice')n.append(mk('p','Opțiuni: '+v.options.join(' | ')));n.append(mk('p','Răspuns: '+(answer.trim()||'Necompletat')),mk('p','Barem: '+api.displayAnswer(v)+' · '+v.explain),mk('p',r.points+' / 5 p',r.correct?'good':'bad'));list.append(n);
 }
 $('pdf-status').textContent='';
}
$('pdf').onclick=async()=>{if(!done)return;const button=$('pdf');button.disabled=true;const snapshot=session,graded=done;try{
 const file=window.TestPdf.make(snapshot,graded,api),name=('test-VI-'+test+'-V'+snapshot.catalog+'-'+snapshot.className+'-'+snapshot.student+'.pdf').replace(/[\\/:*?"<>|]/g,'_');
 const state=await window.TestPdf.save(file,name);if(session===snapshot)$('pdf-status').textContent=state==='cancelled'?'Salvarea a fost anulată.':'PDF-ul este pregătit pentru salvare.';
 }catch(err){console.error(err);if(session===snapshot)$('pdf-status').textContent='PDF-ul nu a putut fi creat. Folosește Tipărește / Salvează ca PDF.'}finally{button.disabled=false}};
$('print').onclick=()=>{if(done)window.print()};
$('reset').onclick=()=>{if(!done||!confirm('Închei sesiunea? Raportul nesalvat va fi șters.'))return;session=null;done=null;idx=0;outside=false;box.replaceChildren();$('results').replaceChildren();picker.replaceChildren();for(const id of ['report-identity','report-time','report-extra','score','session-label','pdf-status','warning'])$(id).textContent='';form.reset();report.hidden=true;work.hidden=true;entry.hidden=false;$('student').focus()};
for(const event of ['copy','cut','paste'])document.addEventListener(event,e=>{if(active()&&session.integrity){e.preventDefault();session.blocked++;$('warning').textContent='Acțiune blocată de modul anticopiere. Poți continua testul.'}});
function leave(){if(active()&&session.integrity&&!outside){outside=true;session.leaves++}}
function back(){if(active()&&session.integrity&&outside&&!document.hidden&&document.hasFocus()){outside=false;$('warning').textContent='Ai revenit în test. Evenimentul este consemnat, fără penalizare automată.'}}
document.addEventListener('visibilitychange',()=>document.hidden?leave():back());window.addEventListener('blur',leave);window.addEventListener('focus',back);
window.addEventListener('beforeunload',e=>{if(active()||done){e.preventDefault();e.returnValue=''}});
})();
