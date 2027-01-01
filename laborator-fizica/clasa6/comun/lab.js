/* Laborator local: 8 etape, citiri efectuate de elev, fără completarea automată a tabelelor. */
(()=>{'use strict';
const $=id=>document.getElementById(id),api=window.LabVI,instruments=window.LabInstrumente,id=Number(document.body.dataset.lab),stages=[...document.querySelectorAll('[data-stage]')],names=['Identificare','Instructaj','Materiale','Pregătire și predicție','Măsurări','Calcule','Interpretare','Raport'];
let s=null,stage=0,trial=0,renderToken=0,animating=false;
const mk=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const status=x=>$('status').textContent=x;
const fmt=ms=>new Date(ms).toLocaleString('ro-RO');
const safeNum=(x)=>api.number(x)!==null;
const trialCorrect=k=>!!s?.measured[k]&&s.v.trials[k].readings.every((r,l)=>api.correct(s.measure[k][l],r.value));
const firstIncomplete=()=>s.v.trials.findIndex((_,k)=>!trialCorrect(k));
const canSelect=k=>{const first=firstIncomplete();return Number.isInteger(k)&&k>=0&&k<s.v.trials.length&&(first<0||k<=first)};
function changeTrial(k){
 if(!s||animating||!canSelect(k)){$('trial-picker').value=String(trial);return}
 trial=k;renderTrial();status('');
}
function setZoom(value){
 const allowed=['1','1.5','2','3','4'],zoom=allowed.includes(String(value))?String(value):'1',d=$('diagram');
 // Păstrăm centrul zonei vizibile la schimbarea măririi, fără a altera desenul.
 const x=d.scrollWidth?(d.scrollLeft+d.clientWidth/2)/d.scrollWidth:0,y=d.scrollHeight?(d.scrollTop+d.clientHeight/2)/d.scrollHeight:0;
 d.setAttribute('data-zoom',zoom);$('instrument-zoom').value=zoom;
 if(d.scrollWidth>d.clientWidth)d.scrollLeft=Math.max(0,x*d.scrollWidth-d.clientWidth/2);
 if(d.scrollHeight>d.clientHeight)d.scrollTop=Math.max(0,y*d.scrollHeight-d.clientHeight/2);
}
$('instrument-zoom').onchange=()=>setZoom($('instrument-zoom').value);
function go(n){
 renderToken++;animating=false;stage=n;stages.forEach((x,k)=>x.hidden=k!==n);
 $('nav').hidden=n===0||n===7;$('progress').textContent='Etapa '+(n+1)+' din 8 · '+names[n];$('back').disabled=n<=1;$('next').disabled=false;$('next').textContent=n===6?'Finalizează':'Continuă →';status('');
 if(n===4)renderTrial();if(n===5)renderCalc();if(n===6)renderConcepts();if(n===7)renderReport();
 const heading=stages[n].querySelector('h2');heading.tabIndex=-1;heading.focus();stages[n].scrollIntoView({block:'start'});
}
function options(container,q,tag,current,onchange){
 container.replaceChildren();q.options.forEach((val,index)=>{const label=mk('label',undefined,'pick'),inp=mk('input');inp.type='radio';inp.name=tag;inp.value=String(index);inp.checked=current===String(index);inp.onchange=()=>onchange(inp.value);label.append(inp,mk('span',val));container.append(label)});
}
function field(container,label,unit,value,oninput,id,validator){
 const wrap=mk('div'),lab=mk('label',label+(unit?' ('+unit+')':'')),row=mk('div',undefined,'field'),input=mk('input');lab.htmlFor=id;input.type='text';input.inputMode='decimal';input.maxLength=80;input.autocomplete='off';input.id=id;input.value=value;input.setAttribute('aria-label',label+(unit?' în '+unit:''));let feedback;
 function validate(){if(!validator)return;const raw=input.value.trim(),ok=validator(raw);feedback.textContent=!raw?'':ok?'✓ Citire corectă.':safeNum(raw)?'Citire incorectă. Verifică gradația.':'Introdu o valoare numerică.';
  feedback.setAttribute('data-state',!raw?'empty':ok?'correct':'incorrect');if(raw)input.setAttribute('aria-invalid',String(!ok));else input.removeAttribute('aria-invalid')}
 function changed(){validate();oninput(input.value)}
 input.oninput=changed;
 const b=mk('button',',');b.type='button';b.setAttribute('aria-label','Introduce virgulă');b.onclick=()=>insert(',');const minus=mk('button','−');minus.type='button';minus.setAttribute('aria-label','Introduce semn minus');minus.onclick=()=>insert('-');
 function insert(token){const pos=input.selectionStart??input.value.length,end=input.selectionEnd??pos;input.value=(input.value.slice(0,pos)+token+input.value.slice(end)).slice(0,80);changed();input.focus();input.setSelectionRange(Math.min(pos+1,input.value.length),Math.min(pos+1,input.value.length))}
 row.append(input,b,minus);wrap.append(lab,row);if(validator){feedback=mk('p','','reading-feedback');feedback.id=id+'-feedback';feedback.setAttribute('role','status');input.setAttribute('aria-describedby',feedback.id);wrap.append(feedback);validate()}container.append(wrap);return input
}
$('identity').addEventListener('submit',e=>{
 e.preventDefault();if(s)return;
 const student=$('student').value.trim(),cl=$('className').value.trim(),n=$('catalog').value.trim();
 if(!student||!cl){$('id-status').textContent='Completează numele și prenumele, respectiv clasa.';return}
 if(!api.validCatalog(n)){$('id-status').textContent='Catalogul trebuie să fie un număr întreg între 1 și 32.';$('catalog').focus();return}
 const v=api.generate(id,n,cl),start=Date.now();s={v,student,className:v.className,catalog:v.n,start,reportId:'VI-L'+id+'-V'+v.n+'-'+start.toString(36)+'-'+Math.random().toString(36).slice(2,7),
  safety:false,equipment:[],prediction:'',settings:v.trials.map(()=>v.range.min),measured:v.trials.map(()=>false),measure:v.trials.map(t=>t.readings.map(()=>'')),attempts:v.trials.map(()=>0),
  calc:v.calculations.map(()=>''),concept:v.concepts.map(()=>''),conclusion:'',report:null};
 trial=0;setZoom('1');$('id-status').textContent='';$('session-label').textContent=student+' · Clasa '+s.className+' · Catalog '+v.n+' · Varianta '+v.n+'/32';$('session-label').hidden=false;
 $('safety-text').textContent=v.safety;$('safe').checked=false;$('goal').textContent=v.goal;$('formula').textContent=v.formula;$('calc-formula').textContent=v.formula;
 const needed=v.equipment.split('; ').map(x=>x.trim()),distractors=['Termometru digital','Busolă magnetică','Ruletă de 10 m','Cronometru de rezervă','Oglindă plană de rezervă','Balanță electronică'].filter(x=>!needed.some(y=>x.toLowerCase().includes(y.toLowerCase())||y.toLowerCase().includes(x.toLowerCase()))).slice(0,2);
 // Distractors are plausible equipment for other experiments, not required for this protocol.
 s.required=needed;s.equipment=[];const all=needed.concat(distractors),shift=v.seed%all.length,ordered=all.slice(shift).concat(all.slice(0,shift));
 $('equipment').replaceChildren();ordered.forEach(val=>{const label=mk('label',undefined,'pick'),inp=mk('input');inp.type='checkbox';inp.value=val;inp.onchange=()=>{if(inp.checked)s.equipment.push(val);else s.equipment=s.equipment.filter(x=>x!==val)};label.append(inp,mk('span',val));$('equipment').append(label)});
 $('prediction-prompt').textContent=v.prediction.q;options($('prediction'),v.prediction,'prediction','',value=>s.prediction=value);
 $('prepare-text').textContent='Instrumente: '+v.instrument+'. Vei efectua '+v.trials.length+' măsurări. Reglează montajul conform fiecărei instrucțiuni, apoi transcrie citirile fără unitate. Treci la măsurarea următoare numai după ce toate citirile sunt corecte.';
 $('trial-picker').replaceChildren();v.trials.forEach((_,k)=>{let o=mk('option','Măsurarea '+(k+1));o.value=String(k);$('trial-picker').append(o)});
 $('trial-picker').value='0';$('conclusion').value='';go(1);
});
$('safe').onchange=()=>{if(s)s.safety=$('safe').checked};
$('back').onclick=()=>{if(stage>1&&!s.report){go(stage-1)}};
$('next').onclick=()=>{
 if(!s||s.report)return;
 if(stage===1&&!s.safety){status('Confirmă că ai citit regulile.');return}
 if(stage===2&&(s.equipment.length!==s.required.length||!s.required.every(x=>s.equipment.includes(x)))){status('Alege numai materialele necesare protocolului.');return}
 if(stage===3&&s.prediction===''){status('Alege predicția înainte de măsurare.');return}
 if(stage===4){const missing=firstIncomplete();if(animating||missing>=0){if(!animating){trial=missing;renderTrial()}status('Completează și corectează toate citirile înainte de calcule.');return}}
 if(stage===5&&!s.calc.every(safeNum)){status('Completează toate calculele cu valori numerice; folosește unitățile indicate.');return}
 if(stage===6){if(s.concept.some(x=>x==='')||!s.conclusion.trim()){status('Răspunde la întrebări și scrie concluzia proprie.');return}
  if(!confirm('Finalizezi laboratorul? Datele nu mai pot fi modificate după evaluare.'))return;
  s.report={...api.score(s.v,s.measure,s.calc,s.concept),end:Date.now()};go(7);return;}
 go(stage+1)
};
$('blank-pdf').onclick=()=>savePDF(false);
function renderScene(p=0,measured=false){const scene=instruments.draw(s.v,trial,s.settings[trial],p,measured);$('diagram').innerHTML=scene.svg;$('diagram-caption').textContent=scene.caption}
function renderTrial(){
 if(!s)return;renderToken++;animating=false;const v=s.v,t=v.trials[trial],range=v.range;
 $('trial-picker').value=String(trial);
 $('instruction').textContent=t.instruction;$('setup-label').textContent=v.setupLabel;
 const control=$('setup-control');control.replaceChildren();let input;
 if(range.options){input=mk('select');range.options.forEach((x,k)=>{let o=mk('option',x);o.value=String(k);input.append(o)})}
 else{input=mk('input');input.type='range';input.min=String(range.min);input.max=String(range.max);input.step=String(range.step)}
 input.id='setting';input.value=String(s.settings[trial]);input.setAttribute('aria-label',v.setupLabel);input.oninput=()=>{if(animating)return;s.settings[trial]=Number(input.value);s.measured[trial]=false;s.measure[trial]=t.readings.map(()=>'');updateSetup();renderScene(0,false);renderReadings();status('')};control.append(input);
 function updateSetup(){$('setting-value').textContent=range.options?range.options[s.settings[trial]]:api.ro(s.settings[trial]);$('measure').disabled=animating||s.settings[trial]!==t.setup;$('measure').textContent=s.measured[trial]?'Repetă măsurarea':'Efectuează măsurarea';$('trial-status').textContent=s.settings[trial]===t.setup?'Montaj pregătit.':'Reglează montajul conform instrucțiunii.'}
 function renderReadings(){const fields=$('readings');fields.replaceChildren();if(s.measured[trial]){t.readings.forEach((r,k)=>field(fields,r.label,r.unit,s.measure[trial][k],v=>{s.measure[trial][k]=v;updateProgress()},'r'+k,raw=>api.correct(raw,r.value)));}updateProgress()}
 updateSetup();renderScene(s.measured[trial]?1:0,s.measured[trial]);renderReadings();
 $('measure').onclick=()=>{
  if(animating||s.settings[trial]!==t.setup)return;animating=true;const token=++renderToken;s.measured[trial]=false;s.measure[trial]=t.readings.map(()=>'');s.attempts[trial]++;input.disabled=true;updateSetup();renderReadings();$('trial-status').textContent='Se efectuează măsurarea…';
  const timed=['perioada','viteza','volum','densitate','elastic'].includes(v.mode),duration=v.mode==='perioada'?2000:timed?800:0,begin=performance.now();
  function frame(now){if(token!==renderToken)return;const p=duration?Math.min(1,(now-begin)/duration):1;renderScene(p,p===1);if(p<1)requestAnimationFrame(frame);else{animating=false;s.measured[trial]=true;input.disabled=false;updateSetup();$('trial-status').textContent='Citește instrumentele și transcrie indicațiile.';renderReadings()}}
  requestAnimationFrame(frame)
 };
}
function updateProgress(){
 if(!s)return;const count=s.v.trials.filter((_,k)=>trialCorrect(k)).length,all=s.v.trials.length,complete=trialCorrect(trial);
 $('measure-progress').textContent='Măsurări validate: '+count+' / '+all+(count===all?' · Poți continua la calcule.':' · Corectează toate citirile pentru a continua.');
 const picker=$('trial-picker');picker.disabled=animating;
 for(let k=0;k<all;k++){const o=picker.options[k];o.textContent='Măsurarea '+(k+1)+' · '+(trialCorrect(k)?'validată':canSelect(k)?'nevalidată':'blocată');o.disabled=!canSelect(k)}
 $('trial-prev').disabled=animating||trial===0;$('trial-next').disabled=animating||!complete||!canSelect(trial+1);
 if(stage===4)$('next').disabled=animating||count!==all;
}
$('trial-picker').onchange=()=>changeTrial(Number($('trial-picker').value));
$('trial-prev').onclick=()=>changeTrial(trial-1);
$('trial-next').onclick=()=>{if(s&&trialCorrect(trial))changeTrial(trial+1)};
function renderCalc(){
 const table=$('observations');table.replaceChildren();let head=mk('thead'),row=mk('tr');row.append(mk('th','Măsurarea'),mk('th','Citirile tale'));head.append(row);let tbody=mk('tbody');
 s.v.trials.forEach((t,k)=>{let r=mk('tr');r.append(mk('td',String(k+1)),mk('td',t.readings.map((rd,l)=>rd.label+': '+s.measure[k][l]+' '+rd.unit).join(' · ')));tbody.append(r)});table.append(head,tbody);
 const fields=$('calculations');fields.replaceChildren();s.v.calculations.forEach((q,k)=>field(fields,q.q,q.unit,s.calc[k],x=>s.calc[k]=x,'c'+k));
}
function renderConcepts(){
 const container=$('concepts');container.replaceChildren();s.v.concepts.forEach((q,k)=>{const div=mk('div'),choices=mk('div');div.append(mk('h3',q.q),choices);options(choices,q,'mc'+k,s.concept[k],x=>s.concept[k]=x);container.append(div)});
 $('conclusion').value=s.conclusion;$('conclusion').oninput=()=>s.conclusion=$('conclusion').value;
}
function renderReport(){
 const r=s.report,v=s.v;$('report-title').textContent='Raport – '+v.title;$('report-id').textContent=s.reportId+' · '+s.student+' · Clasa '+s.className+' · Nr. catalog '+s.catalog+' · Varianta '+v.n+'/32';
 $('report-time').textContent='Început: '+fmt(s.start)+' · Final: '+fmt(r.end);$('score').textContent=api.ro(r.score)+' / 100 p · Nota '+api.ro(r.score/10);
 $('report-meta').textContent='10 p din oficiu; citiri 30 p, calcule 40 p, întrebări 20 p. Concluzia proprie este destinată profesorului, fără corectare automată. Date simulate.';
 const out=$('report-content');out.replaceChildren();out.append(mk('h3','Scop și pregătire'),mk('p',v.goal),mk('p','Materiale: '+v.equipment),mk('p','Instructaj acceptat. Predicție: '+v.prediction.options[Number(s.prediction)]+'. Explicație: '+v.prediction.explain),mk('h3','Măsurări'));
 let index=0;v.trials.forEach((t,k)=>{const item=mk('article',undefined,'item');item.append(mk('p','Măsurarea '+(k+1)+' – '+t.instruction+' Încercări: '+s.attempts[k]));t.readings.forEach((rd,l)=>{const z=r.measures[index++];item.append(mk('p',rd.label+': '+z.raw+' '+rd.unit+' · reper: '+api.ro(rd.value)+' '+rd.unit+' · '+(z.ok?'corect':'incorect')))});out.append(item)});
 out.append(mk('h3','Calcule'),mk('p',v.formula));
 r.calcs.forEach(z=>{let item=mk('article',undefined,'item');item.append(mk('p',z.q.q),mk('p','Răspuns: '+z.raw+' '+z.q.unit+' · reper: '+api.ro(z.q.value)+' '+z.q.unit+' · '+(z.ok?'corect':'incorect')),mk('p',z.q.explain));out.append(item)});
 out.append(mk('h3','Interpretare'));
 r.concepts.forEach(z=>{const item=mk('article',undefined,'item');item.append(mk('p',z.q.q),mk('p','Răspuns: '+z.q.options[Number(z.raw)]+' · corect: '+z.q.options[z.q.answer]+' · '+(z.ok?'corect':'incorect')),mk('p',z.q.explain));out.append(item)});
 out.append(mk('h3','Concluzia elevului'),mk('p',s.conclusion,'report-conclusion'));
}
async function savePDF(report){
 if(!s||report&&!s.report)return;const button=$(report?'report-pdf':'blank-pdf'),snapshot=s;button.disabled=true;
 try{const blob=window.LabPdf.make(snapshot,report,api),filename=('laborator-VI-L'+id+'-V'+s.catalog+'-'+(report?'raport':'fisa')+'-'+s.student+'.pdf').replace(/[\\/:*?"<>|]/g,'_');const state=await window.LabPdf.save(blob,filename);if(s===snapshot)$(report?'pdf-status':'status').textContent=state==='cancelled'?'Salvarea a fost anulată.':'PDF-ul este pregătit pentru salvare.'}
 catch(e){console.error(e);if(s===snapshot)$(report?'pdf-status':'status').textContent='PDF-ul nu a putut fi creat. Încearcă din nou.'}finally{button.disabled=false}
}
$('report-pdf').onclick=()=>savePDF(true);$('print').onclick=()=>{if(s?.report)window.print()};
$('reset').onclick=()=>{if(!s?.report||!confirm('Închei sesiunea? Raportul nesalvat va fi șters.'))return;renderToken++;s=null;trial=0;$('identity').reset();$('session-label').textContent='';$('session-label').hidden=true;$('report-content').replaceChildren();for(const key of ['report-id','report-time','report-meta','score','pdf-status','diagram','observations','readings','calculations','concepts','equipment','prediction','setting-value','trial-status','measure-progress','formula','calc-formula','goal','prepare-text','instruction','prediction-prompt','safety-text'])$(key).textContent='';$('conclusion').value='';go(0)};
window.addEventListener('beforeunload',e=>{if(s){e.preventDefault();e.returnValue=''}});
})();
