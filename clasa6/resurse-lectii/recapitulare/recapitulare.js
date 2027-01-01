/* Suplimentul de autoevaluare; navigarea și verificarea numerică rămân în motorul lecțiilor. */
(()=>{'use strict';
const forms=[...document.querySelectorAll('form[data-result],form[data-choice]')],score=document.querySelector('#self-score');
const marks=new Map();
function update(){
 const correct=[...marks.values()].filter(Boolean).length;
 score.textContent='Verificate: '+marks.size+' din '+forms.length+' · corecte: '+correct+'. Poți reveni și corecta orice răspuns.';
}
for(const form of forms){
 const choice=form.hasAttribute('data-choice'),input=form.querySelector(choice?'select':'input'),out=form.querySelector('output');
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(choice){
   if(input.value===''){out.textContent='Alege un răspuns.';out.classList.add('bad');marks.delete(form);update();return}
   const ok=input.value===form.dataset.choice;
   out.textContent=ok?'Corect.':'Mai încearcă.';out.classList.toggle('bad',!ok);marks.set(form,ok);
  }else{
   const raw=input.value.trim().replace('−','-'),valid=/^[+-]?(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(raw);
   if(valid)marks.set(form,Math.abs(Number(raw.replace(',','.'))-Number(form.dataset.result))<=1e-8);else marks.delete(form);
  }
  update();
 });
 input.addEventListener('input',()=>{marks.delete(form);if(choice){out.textContent='';out.classList.remove('bad')}update()});
}
update();
})();
