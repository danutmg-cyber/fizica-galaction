(()=>{'use strict';
const pages=[...document.querySelectorAll('.page')],picker=document.querySelector('#picker'),prev=[...document.querySelectorAll('[data-prev]')],next=[...document.querySelectorAll('[data-next]')];let current=0,zoom=1;
function show(i,scroll=true){current=Math.max(0,Math.min(pages.length-1,i));pages.forEach((p,n)=>p.hidden=n!==current);picker.value=String(current);document.querySelector('#nextLesson').hidden=current!==pages.length-1;document.querySelector('#counter').textContent='Pagina '+(current+1)+' din '+pages.length;prev.forEach(b=>b.disabled=current===0);next.forEach(b=>b.disabled=current===pages.length-1);if(scroll)pages[current].scrollIntoView({block:'start'});}
picker.addEventListener('change',()=>show(+picker.value));prev.forEach(b=>b.addEventListener('click',()=>show(current-1)));next.forEach(b=>b.addEventListener('click',()=>show(current+1)));
function font(d){zoom=Math.max(.85,Math.min(1.5,Math.round((zoom+d)*100)/100));document.documentElement.style.setProperty('--zoom',zoom)}
document.querySelector('#down').onclick=()=>font(-.1);document.querySelector('#up').onclick=()=>font(.1);
document.querySelector('#board').onclick=e=>{let on=document.body.classList.toggle('board');e.currentTarget.setAttribute('aria-pressed',String(on))};
document.querySelector('#printLesson').onclick=()=>window.print();
document.querySelectorAll('[data-result]').forEach(form=>{const inp=form.querySelector('input'),out=form.querySelector('output'),label=form.querySelector('span')?.textContent?.trim()||'',unit=label.startsWith('(')?'':label;form.addEventListener('submit',e=>{e.preventDefault();const raw=inp.value.trim(),expected=Number(form.dataset.result);
const value=window.TestVI.parseNumber(raw,unit),valid=value!==null;
const ok=valid&&window.TestVI.isCorrect({kind:'number',answer:expected,unit},raw);out.textContent=ok?'Corect.':valid?'Mai încearcă. Verifică unitatea și calculul.':'Scrie o valoare numerică, cu virgulă, punct sau putere a lui 10.';out.classList.toggle('bad',!ok)});inp.addEventListener('input',()=>{out.textContent='';out.classList.remove('bad')})});
const sim=document.querySelector('[data-scene]');
if(sim&&window.LessonScenes){const mode=sim.dataset.scene,cfg=LessonScenes.modes[mode],choice=sim.querySelector('select'),knob=sim.querySelector('[data-knob]'),evolution=sim.querySelector('[data-evolution]'),read=sim.querySelector('[data-read]'),diagram=sim.querySelector('[data-diagram]'),caption=sim.querySelector('[data-caption]');cfg[1].forEach((l,i)=>{let o=document.createElement('option');o.value=i;o.textContent=l;choice.append(o)});if(knob){knob.min=cfg[3];knob.max=cfg[4];knob.value=cfg[5]}
function render(){const p=evolution?+evolution.value/100:(mode==='properties'?1:0),v=knob?+knob.value:cfg[5];const x=LessonScenes.draw(mode,+choice.value,v,p);diagram.innerHTML=x.svg;read.textContent=x.read;caption.textContent=x.cap;if(knob)sim.querySelector('[data-value]').textContent=knob.value}
[choice,knob,evolution].filter(Boolean).forEach(b=>b.addEventListener('input',render));render()}
const options=document.querySelector('.lesson-options');
options.addEventListener('keydown',e=>{if(e.key==='Escape'){options.open=false;options.querySelector('summary').focus()}});
document.addEventListener('click',e=>{if(options.open&&!options.contains(e.target))options.open=false});
document.querySelector('.toolbar').hidden=false;
function byHash(){const id=location.hash.slice(1);return pages.findIndex(p=>p.id===id)}
window.addEventListener('hashchange',()=>{const i=byHash();if(i>=0)show(i)});show(Math.max(0,byHash()),false);
})();
