/* Progres local, validare numerică, o singură încercare evaluată per exercițiu. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JocMotor=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const key=mode=>'fizica-clasa6-joc-v2-'+mode;
const clean=p=>{
 if(!p||!Number.isInteger(p.passed)||p.passed<0||p.passed>5)return {passed:0,best:[0,0,0,0,0]};
 const best=Array.from({length:5},(_,i)=>i<p.passed?12:Number.isInteger(p.best?.[i])&&p.best[i]>=0&&p.best[i]<=12?p.best[i]:0);
 return {passed:p.passed,best}
};
function load(storage,mode){try{return clean(JSON.parse(storage.getItem(key(mode))))}catch{return clean(null)}}
function save(storage,mode,p){try{storage.setItem(key(mode),JSON.stringify(clean(p)));return true}catch{return false}}
function reset(storage,mode){try{storage.removeItem(key(mode));return true}catch{return false}}
function start(bank,mode,level,p,rng=Math.random,previous=[]){
 if(!bank.levels[mode]||!Number.isInteger(level)||level<1||level>Math.min(5,p.passed+1))throw RangeError('Nivel blocat.');
 return {mode,level,questions:bank.build(mode,level,rng,previous),index:0,correct:0,wrong:[],checked:false,finished:false,answer:null}
}
function verify(run,raw,parse){
 if(run.finished||run.checked)return null;
 const q=run.questions[run.index],x=parse(raw,q.unit);
 if(x===null)return {valid:false};
 const ok=x===q.answer||(x!==0&&q.answer!==0&&Math.abs(x-q.answer)<=Math.max(1e-12,Math.abs(q.answer)*1e-10));
 run.checked=true;run.answer={raw:String(raw),ok};if(ok)run.correct++;else run.wrong.push({question:q,raw:String(raw)});
 return {valid:true,ok}
}
function next(run,p){
 if(!run.checked||run.finished)return false;
 if(run.index+1<run.questions.length){run.index++;run.checked=false;run.answer=null;return true}
 run.finished=true;const best=[...p.best];best[run.level-1]=Math.max(best[run.level-1],run.correct);
 return {passed:run.correct===run.questions.length?Math.max(p.passed,run.level):p.passed,best}
}
return Object.freeze({key,clean,load,save,reset,start,verify,next});
});
(function(){
'use strict';
if(typeof document==='undefined')return;
const bank=window.JocBanca,m=window.JocMotor,mode=document.body.dataset.game,parse=window.TestVI.parseNumber;
if(!bank.names[mode])return;
const $=id=>document.getElementById(id),el=(tag,txt,cls)=>{let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
let storage;try{storage=window.localStorage}catch{storage=null}
let p=m.load(storage,mode),run=null,previous=[];
function screen(name){for(const id of ['levels','play','result'])$(id).hidden=id!==name;$(name).focus()}
function title(){document.title=bank.names[mode]+' · Jocuri · Clasa a VI-a';$('game-title').textContent=bank.names[mode]}
function showLevels(){
 $('saved-progress').textContent=p.passed+' din 5 niveluri promovate';
 $('overall-progress').value=p.passed;
 const list=$('level-list');list.replaceChildren();
 bank.levels[mode].forEach(([name],i)=>{
  let n=i+1,done=n<=p.passed,locked=n>p.passed+1,row=el('button',undefined,'level');row.type='button';row.disabled=locked;row.setAttribute('aria-label','Nivelul '+n+' – '+name+(locked?', blocat':done?', promovat':''));
  row.append(el('span',String(n),'level-number'));
  const info=el('span',undefined,'level-name');info.append(el('strong',name),el('small',done?'Promovat · Repetă':locked?'Blocat':'Cel mai bun: '+p.best[i]+'/12'));row.append(info,el('span',locked?'—':done?'✓':'→','level-state'));
  row.onclick=()=>begin(n);list.append(row)
 });
 $('reset-progress').hidden=p.passed===0&&!p.best.some(Boolean);screen('levels')
}
function begin(level){run=m.start(bank,mode,level,p,Math.random,previous);previous=run.questions;screen('play');showQuestion()}
function showQuestion(){
 const q=run.questions[run.index];$('round-title').textContent='Nivelul '+run.level+' · '+bank.levels[mode][run.level-1][0];
 $('question-count').textContent='Exercițiul '+(run.index+1)+' / 12';$('score').textContent=run.correct+' corecte';
 $('round-progress').value=run.index;$('topic').textContent=q.topic;$('statement').textContent=q.q;$('unit').textContent=q.unit;
 $('answer').value='';$('answer').disabled=false;$('comma').disabled=false;$('check').hidden=false;$('continue').hidden=true;$('feedback').replaceChildren();$('feedback').className='feedback';$('answer').focus()
}
function submit(e){
 e.preventDefault();if(!run||run.checked||run.finished)return;
 const q=run.questions[run.index],a=m.verify(run,$('answer').value,parse),fb=$('feedback');
 if(!a||!a.valid){fb.textContent='Scrie o valoare numerică validă, cu virgulă sau punct.';fb.className='feedback bad';$('answer').focus();return}
 $('answer').disabled=true;$('comma').disabled=true;$('check').hidden=true;$('continue').hidden=false;$('score').textContent=run.correct+' corecte';$('round-progress').value=run.index+1;
 fb.className='feedback '+(a.ok?'good':'bad');fb.replaceChildren(el('strong',a.ok?'Corect!':'Rezultatul corect: '+bank.fmt(q.answer)+' '+q.unit),el('p',q.solution));$('continue').focus()
}
function advance(){
 const result=m.next(run,p);if(!result)return;
 if(result===true){showQuestion();return}
 p=result;const saved=m.save(storage,mode,p);$('storage-status').textContent=saved?'Progres salvat pe acest dispozitiv.':'Progres disponibil în această sesiune; stocarea locală nu este accesibilă.';
 const passed=run.correct===12;
 $('result-title').textContent=passed?(run.level===5?'Ai promovat toate nivelurile!':'Nivel promovat!'):'Mai exersează acest nivel';
 $('result-score').textContent=run.correct+' / 12';$('result-message').textContent=passed?'Ai rezolvat corect toate cerințele din prima încercare.':'Pentru promovare sunt necesare 12 răspunsuri corecte din 12. Reia cu alte valori.';
 const review=$('review');review.replaceChildren();if(run.wrong.length){
  review.append(el('h3','Exerciții de revăzut'));
  for(const w of run.wrong){let a=el('article',undefined,'wrong-item');a.append(el('strong',w.question.q),el('p','Răspunsul tău: '+w.raw),el('p',w.question.solution));review.append(a)}
 }
 $('next-level').hidden=!passed||run.level===5;$('retry').textContent=passed?'Repetă nivelul':'Reîncearcă nivelul';screen('result')
}
$('answer-form').addEventListener('submit',submit);$('continue').onclick=advance;
$('comma').onclick=()=>{const a=$('answer'),s=a.selectionStart??a.value.length,e=a.selectionEnd??s;a.value=a.value.slice(0,s)+','+a.value.slice(e);a.focus();a.setSelectionRange(s+1,s+1)};
$('answer').oninput=()=>{if(run&&!run.checked){$('feedback').replaceChildren();$('feedback').className='feedback'}};
$('leave-round').onclick=()=>{if(!run||run.finished||confirm('Închei această rundă? Rezultatul ei nu va fi salvat.')){run=null;showLevels()}};
$('result-menu').onclick=()=>{run=null;showLevels()};$('retry').onclick=()=>begin(run.level);$('next-level').onclick=()=>{if(run.correct===12&&run.level<5)begin(run.level+1)};
$('reset-progress').onclick=()=>{if(confirm('Ștergi progresul acestui joc de pe dispozitiv?')){m.reset(storage,mode);p=m.clean(null);run=null;previous=[];showLevels()}};
title();showLevels()
})();
