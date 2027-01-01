(()=>{'use strict';
const $=s=>document.querySelector(s), form=$('#identification'),sheet=$('#sheet'),lesson=Number(document.body.dataset.lesson),status=$('#status');
let session=null;
function el(tag,txt){let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e}
function answers(){return [...sheet.querySelectorAll('textarea')].map(e=>e.value)}
function message(s){status.textContent=s}
function ready(){return session!==null}
function copyPrint(){if(!ready())return;answers().forEach((a,i)=>$('#copy-'+i).textContent=a||'____________________________');}
form.addEventListener('submit',e=>{e.preventDefault();if(ready())return;const surname=$('#surname').value.trim(),given=$('#given').value.trim(),className=$('#className').value.trim(),catalog=$('#catalog').value.trim();
if(!surname||!given||!className){message('Completează numele, prenumele și clasa.');return}
if(!Cap1.validCatalog(catalog)){message('Numărul din catalog trebuie să fie întreg, între 1 și 32.');$('#catalog').focus();return}
const variant=Cap1.generate(lesson,catalog);session={variant,identity:{surname,given,className,catalog:variant.n,date:new Date().toLocaleDateString('ro-RO')}};form.querySelectorAll('input,button').forEach(e=>e.disabled=true);$('#identity-text').textContent=surname+' '+given+' · Clasa '+className+' · Nr. catalog '+variant.n+' · Varianta '+variant.n+' / 32 · '+session.identity.date;
const tasks=$('#tasks');tasks.replaceChildren();variant.tasks.forEach((t,i)=>{const box=el('div');box.className='task';const label=el('label',(i+1)+'. '+t.q);label.htmlFor='answer-'+i;const ans=el('textarea');ans.id='answer-'+i;ans.rows=3;ans.maxLength=4000;ans.autocomplete='off';const printed=el('div');printed.id='copy-'+i;printed.className='print-copy';box.append(label,ans,printed);tasks.append(box)});
sheet.hidden=false;message('Varianta '+variant.n+' a fost generată. Răspunsurile rămân doar în această sesiune.');$('#answer-0').focus();
});
$('#reset').onclick=()=>{if(!ready())return;if(answers().some(x=>x.trim())&&!confirm('Închei sesiunea? Răspunsurile neexportate vor fi șterse.'))return;session=null;sheet.hidden=true;$('#tasks').replaceChildren();form.reset();form.querySelectorAll('input,button').forEach(e=>e.disabled=false);message('Sesiunea a fost încheiată.');$('#surname').focus()};
$('#print').onclick=()=>{if(!ready())return;copyPrint();window.print()};window.addEventListener('beforeprint',copyPrint);
$('#pdf').onclick=async()=>{if(!ready())return;const button=$('#pdf');button.disabled=true;try{const data={title:session.variant.title,ch:1,n:lesson,tasks:session.variant.tasks},id={...session.identity};const blob=Cap1Pdf.make(data,id,answers());const filename=('fisa-VI-cap1-L'+lesson+'-V'+id.catalog+'-'+id.className+'-'+id.surname+'-'+id.given+'.pdf').replace(/[\\/:*?"<>|]/g,'_');const state=await Cap1Pdf.save(blob,filename);message(state==='cancelled'?'Salvarea a fost anulată.':'PDF-ul este pregătit pentru salvare.');}catch(err){message('PDF-ul nu a putut fi creat. Folosește Tipărește / Salvează ca PDF.');console.error(err)}finally{button.disabled=false}};
})();
