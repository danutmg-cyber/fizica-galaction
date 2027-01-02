(()=>{'use strict';
const pages=[...document.querySelectorAll('.page')],picker=document.querySelector('#picker'),prev=[...document.querySelectorAll('[data-prev]')],next=[...document.querySelectorAll('[data-next]')];let current=0,zoom=1,pauseScene=()=>{};
function show(i,scroll=true){pauseScene();current=Math.max(0,Math.min(pages.length-1,i));pages.forEach((p,n)=>p.hidden=n!==current);picker.value=String(current);document.querySelector('#nextLesson').hidden=current!==pages.length-1;document.querySelector('#counter').textContent='Pagina '+(current+1)+' din '+pages.length;prev.forEach(b=>b.disabled=current===0);next.forEach(b=>b.disabled=current===pages.length-1);if(scroll)pages[current].scrollIntoView({block:'start'});}
picker.addEventListener('change',()=>show(+picker.value));prev.forEach(b=>b.addEventListener('click',()=>show(current-1)));next.forEach(b=>b.addEventListener('click',()=>show(current+1)));
function font(d){zoom=Math.max(.85,Math.min(1.5,Math.round((zoom+d)*100)/100));document.documentElement.style.setProperty('--zoom',zoom)}
document.querySelector('#down').onclick=()=>font(-.1);document.querySelector('#up').onclick=()=>font(.1);
document.querySelector('#board').onclick=e=>{let on=document.body.classList.toggle('board');e.currentTarget.setAttribute('aria-pressed',String(on))};
document.querySelector('#printLesson').onclick=()=>window.print();
document.querySelectorAll('[data-result]').forEach(form=>{const inp=form.querySelector('input'),out=form.querySelector('output'),label=form.querySelector('span')?.textContent?.trim()||'',unit=label.startsWith('(')?'':label;form.addEventListener('submit',e=>{e.preventDefault();const raw=inp.value.trim(),expected=Number(form.dataset.result);
const value=window.TestVI.parseNumber(raw,unit),valid=value!==null;
const ok=valid&&window.TestVI.isCorrect({kind:'number',answer:expected,unit},raw);out.textContent=ok?'Corect.':valid?'Mai încearcă. Verifică unitatea și calculul.':'Scrie o valoare numerică, cu virgulă, punct sau putere a lui 10.';out.classList.toggle('bad',!ok)});inp.addEventListener('input',()=>{out.textContent='';out.classList.remove('bad')})});
const sim=document.querySelector('[data-scene]');
if(sim&&window.LessonScenes){
 const mode=sim.dataset.scene,cfg=LessonScenes.modes[mode],choice=sim.querySelector('select'),knob=sim.querySelector('[data-knob]'),evolution=sim.querySelector('[data-evolution]'),read=sim.querySelector('[data-read]'),diagram=sim.querySelector('[data-diagram]'),caption=sim.querySelector('[data-caption]');
 cfg[1].forEach((l,i)=>{let o=document.createElement('option');o.value=i;o.textContent=l;choice.append(o)});
 if(knob){knob.min=cfg[3];knob.max=cfg[4];knob.value=cfg[5]}
 // Mărirea este locală instrumentului, nu întregii pagini.
 const tools=document.createElement('div');tools.className='scene-tools no-print';
 const zlabel=document.createElement('label');zlabel.textContent='Mărire ';
 const zoomSelect=document.createElement('select');zoomSelect.setAttribute('aria-label','Mărire instrument sau diagramă');
 for(const percent of [100,150,200,300,400]){const o=document.createElement('option');o.value=percent;o.textContent=percent+'%';zoomSelect.append(o)}
 zoomSelect.value='100';zlabel.append(zoomSelect);tools.append(zlabel);
 diagram.classList.add('scene-viewport');diagram.setAttribute('tabindex','0');diagram.setAttribute('aria-label','Diagramă; derulează orizontal la mărire');
 diagram.before(tools);
 zoomSelect.addEventListener('change',()=>{diagram.style.setProperty('--scene-width',zoomSelect.value+'%');diagram.scrollLeft=0});
 // Activitate de măsurare fără dezvăluirea răspunsului; rezultatele rămân în tabel.
 const experiment=sim.querySelector('[data-investigation]'),practice=sim.querySelector('[data-measurement]'),trials=[[2,5,8],[3,7,10],[4,6,9]],trialState=trials.map(()=>({values:[],round:0,series:0}));let scene;
 function state(){return trialState[+choice.value]}
 function trialValue(){const st=state();return 1+(trials[+choice.value][Math.min(st.round,2)]-1+st.series*3)%10}
 function render(){
  const p=evolution?+evolution.value/100:(mode==='properties'?1:0),v=practice?trialValue():knob?+knob.value:cfg[5];
  scene=LessonScenes.draw(mode,+choice.value,v,p);diagram.innerHTML=scene.svg;
  if(read.textContent!==scene.read)read.textContent=scene.read;
  if(caption.textContent!==scene.cap)caption.textContent=scene.cap;
  if(knob)sim.querySelector('[data-value]').textContent=knob.value;
 }
 if(experiment&&LessonScenes.investigation){
  const inp=experiment.querySelector('input'),answerChoice=experiment.querySelector('[data-answer-choice]'),label=experiment.querySelector('[data-prompt]'),unit=experiment.querySelector('[data-unit]'),out=experiment.querySelector('output'),verify=experiment.querySelector('[type=submit]'),advance=experiment.querySelector('[data-advance]'),body=experiment.querySelector('tbody'),count=experiment.querySelector('[data-count]'),eye=sim.querySelector('[data-eye]'),animation=sim.querySelector('[data-animation]'),play=sim.querySelector('[data-play]'),cursor=sim.querySelector('[data-timeline]'),adjust=sim.querySelector('[data-adjust]'),adjustRead=sim.querySelector('[data-adjust-read]');
  const sessions=cfg[1].map(()=>({series:0,index:0,values:[],progress:0,eye:0,adjust:null}));
  const active=()=>sessions[+choice.value];
  const value=()=>cfg[3]+(cfg[5]-cfg[3]+active().series*(LessonScenes.seriesStride??3))%(cfg[4]-cfg[3]+1);
  const steps=()=>LessonScenes.investigation(mode,+choice.value,value());
  const step=()=>steps()[active().index];
  let frame=null,start=null,from=0;
  pauseScene=()=>{if(frame!==null)cancelAnimationFrame(frame);frame=null;start=null;if(play)play.textContent='Redă'};
  function drawTrial(){
   const st=active(),q=step();const p=q.animate?(q.from??0)+st.progress*((q.to??1)-(q.from??0)):(q.position??0);scene=LessonScenes.draw(mode,+choice.value,value(),p,{stage:q.stage,eye:q.eye?st.eye:0,adjust:st.adjust??q.adjust?.initial??0,recorded:st.values});diagram.innerHTML=scene.svg;
   if(read.textContent!==scene.read)read.textContent=scene.read;if(caption.textContent!==scene.cap)caption.textContent=scene.cap;
   if(cursor)cursor.value=String(Math.round(st.progress*100));if(adjustRead)adjustRead.textContent=String(st.adjust??q.adjust?.initial??0)+' g';
  }
  function sync(){
   const st=active(),q=step(),all=steps(),locked=st.values.length>st.index;
   count.textContent='Etapa '+(st.index+1)+' din '+all.length;
   label.textContent=q.label;unit.textContent=q.unit;inp.value=locked?String(st.values[st.index]).replace('.',','):'';inp.readOnly=locked;verify.disabled=locked;advance.disabled=!locked;
   if(answerChoice){const isChoice=!!q.options;inp.hidden=isChoice;inp.required=!isChoice;unit.hidden=isChoice;answerChoice.hidden=!isChoice;answerChoice.required=isChoice;answerChoice.disabled=locked||!isChoice;label.setAttribute('for',isChoice?'alegere-etapa':'citire-etapa');if(isChoice){const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Alege răspunsul';const opts=q.options.map((text,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=text;return o});answerChoice.replaceChildren(placeholder,...opts);answerChoice.value=locked?String(st.values[st.index]):'';}}
   if(eye){eye.parentElement.hidden=!q.eye;eye.value=String(st.eye)}
   if(adjust){adjust.parentElement.hidden=!q.adjust;if(q.adjust){adjust.min=q.adjust.min;adjust.max=q.adjust.max;adjust.step=q.adjust.step;adjust.value=String(st.adjust??q.adjust.initial);adjust.disabled=locked;}}
   if(animation){animation.hidden=!q.animate;if(cursor)cursor.disabled=locked;if(play)play.disabled=locked}
   advance.textContent=locked&&st.index===all.length-1?'Serie nouă':'Continuă';
   out.textContent=locked?(st.index===all.length-1?'Activitate încheiată. Toate etapele sunt validate.':(q.tolerance?'Estimare acceptată, înregistrată.':'Răspuns corect, înregistrat.')):'';
   if(locked&&st.index===all.length-1&&LessonScenes.summary){const summary=LessonScenes.summary(mode,+choice.value,value());if(summary)out.textContent+=' '+summary;}
   body.replaceChildren(...st.values.map((val,i)=>{const tr=document.createElement('tr');for(const v of [all[i].label,all[i].options?all[i].options[val]:String(val).replace('.',',')+(all[i].unit?' '+all[i].unit:'')]){const td=document.createElement('td');td.textContent=v;tr.append(td)}return tr}));
  }
  experiment.querySelector('form').addEventListener('submit',e=>{
   e.preventDefault();const st=active(),q=step();if(st.values.length>st.index)return;
   if(q.eye&&st.eye!==0){out.textContent='Așază ochiul la nivelul meniscului.';return}
   if(q.animate&&st.progress<1){out.textContent='Urmărește evoluția până la momentul final al etapei.';return}
   if(q.adjust&&(st.adjust??q.adjust.initial)!==q.adjust.target){out.textContent='Reglează masele etalon până când balanța este în echilibru.';return}
   const val=q.options?(answerChoice&&/^[0-9]+$/.test(answerChoice.value)?Number(answerChoice.value):null):window.TestVI.parseNumber(inp.value,q.unit),tol=q.tolerance??1e-8;
   if(val===null||Math.abs(val-q.answer)>tol+1e-9||(q.increment&&Math.abs(val/q.increment-Math.round(val/q.increment))>1e-8)){out.textContent=q.tolerance?'Mai încearcă. Estimează la jumătate de pătrat, apoi adună.':(q.options?'Mai încearcă. Observă din nou fenomenul.':'Mai încearcă. Verifică citirea, unitatea sau calculul.');return}
   pauseScene();st.values.push(val);drawTrial();sync();
  });
  advance.addEventListener('click',()=>{const st=active();if(st.values.length<=st.index)return;pauseScene();
   const previous=step();if(st.index<steps().length-1)st.index++;else{st.index=0;st.values=[];st.series++;st.adjust=null}st.progress=previous.animate&&step().animate&&(previous.from??0)===(step().from??0)&&(previous.to??1)===(step().to??1)?1:0;st.eye=0;drawTrial();sync();(step().options&&answerChoice?answerChoice:inp).focus();
  });
  choice.addEventListener('input',()=>{pauseScene();drawTrial();sync()});
  eye?.addEventListener('input',()=>{active().eye=+eye.value;drawTrial()});
  adjust?.addEventListener('input',()=>{active().adjust=+adjust.value;drawTrial()});
  if(play&&cursor){
   function tick(now){const st=active(),q=step();if(start===null)start=now;st.progress=Math.min(1,from+(now-start)/(q.duration*1000));drawTrial();if(st.progress>=1){pauseScene();return}frame=requestAnimationFrame(tick)}
   play.addEventListener('click',()=>{const st=active();if(!step().animate||st.values.length>st.index)return;if(frame!==null){pauseScene();return}if(st.progress>=1)st.progress=0;from=st.progress;start=null;play.textContent='Pauză';frame=requestAnimationFrame(tick)});
   cursor.addEventListener('input',()=>{pauseScene();active().progress=+cursor.value/100;drawTrial()});
   document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseScene()});window.addEventListener('pagehide',pauseScene);
  }
  drawTrial();sync();
 }else if(practice){
  const inp=practice.querySelector('input'),unit=practice.querySelector('[data-unit]'),out=practice.querySelector('output'),verify=practice.querySelector('[type=submit]'),advance=practice.querySelector('[data-advance]'),body=practice.querySelector('tbody'),count=practice.querySelector('[data-count]');
  function sync(){
   const st=state(),complete=st.values.length>st.round;
   unit.textContent=scene.unit;inp.value=complete?String(st.values[st.round]).replace('.',','):'';inp.readOnly=complete;verify.disabled=complete;advance.disabled=!complete;advance.textContent=complete&&st.round===2?'Serie nouă':'Următoarea citire';
   count.textContent='Citirea '+(st.round+1)+' din 3';
   out.textContent=complete?(st.round===2?'Toate cele trei citiri sunt corecte.':'Citire corectă, înregistrată.'):'';
   body.replaceChildren(...st.values.map((val,i)=>{const row=document.createElement('tr');for(const cell of [String(i+1),String(val).replace('.',',')+' '+scene.unit]){const td=document.createElement('td');td.textContent=cell;row.append(td)}return row}));
  }
  practice.querySelector('form').addEventListener('submit',e=>{
   e.preventDefault();const st=state();if(st.values.length>st.round)return;
   const val=window.TestVI.parseNumber(inp.value,scene.unit);
   if(val===null||Math.abs(val-scene.answer)>1e-8){out.textContent='Mai încearcă. Verifică gradația și unitatea.';return}
   st.values.push(scene.answer);sync();
  });
  advance.addEventListener('click',()=>{const st=state();if(st.values.length<=st.round)return;if(st.round<2)st.round++;else{st.round=0;st.values=[];st.series++}render();sync();inp.focus()});
  choice.addEventListener('input',()=>{render();sync()});render();sync();
 }else{
  // Redare la cerere doar pentru scenele modernizate cu evoluție temporală.
  if(evolution&&(mode==='phenomena'||LessonScenes.temporal?.includes(mode))){
   const play=document.createElement('button'),reset=document.createElement('button');play.type=reset.type='button';play.textContent='Redă';reset.textContent='Reia';tools.prepend(play,reset);
   let frame=null,start=null,from=0;
   pauseScene=()=>{if(frame!==null)cancelAnimationFrame(frame);frame=null;start=null;play.textContent='Redă'};
   function tick(now){if(start===null)start=now;const p=Math.min(100,from+(now-start)/60);evolution.value=String(Math.round(p));render();if(p>=100){pauseScene();return}frame=requestAnimationFrame(tick)}
   play.addEventListener('click',()=>{if(frame!==null){pauseScene();return}if(+evolution.value>=100)evolution.value='0';from=+evolution.value;start=null;play.textContent='Pauză';frame=requestAnimationFrame(tick)});
   reset.addEventListener('click',()=>{pauseScene();evolution.value='0';render()});
   evolution.addEventListener('input',pauseScene);knob?.addEventListener('input',pauseScene);choice.addEventListener('input',()=>{pauseScene();evolution.value='0'});
   document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseScene()});window.addEventListener('pagehide',pauseScene);
  }
  [choice,knob,evolution].filter(Boolean).forEach(b=>b.addEventListener('input',render));render();
 }
}
const options=document.querySelector('.lesson-options');
options.addEventListener('keydown',e=>{if(e.key==='Escape'){options.open=false;options.querySelector('summary').focus()}});
document.addEventListener('click',e=>{if(options.open&&!options.contains(e.target))options.open=false});
document.querySelector('.toolbar').hidden=false;
function byHash(){const id=location.hash.slice(1);return pages.findIndex(p=>p.id===id)}
window.addEventListener('hashchange',()=>{const i=byHash();if(i>=0)show(i)});show(Math.max(0,byHash()),false);
})();
