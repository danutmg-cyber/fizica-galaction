/* Șase fișe pe capitole și trei fișe de antrenament, fiecare cu 32 variante. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./baza-de-date.js'));else root.CulegereFisa=factory(root.CulegereVI)})(typeof globalThis!=='undefined'?globalThis:this,(bank)=>{
'use strict';
const selected=[
 ['c1-l3-p1','c1-l3-p2','c1-l1-p3','c1-l2-p3','c1-l4-p3','c1-l4-p2'],
 ['c2-l1-p3','c2-l2-p3','c2-l3-p3','c2-l4-p3','c2-l6-p3','c2-l7-p2'],
 ['c3-l4-p2','c3-l5-p3','c3-l6-p2','c3-l10-p3','c3-l13-p3','c3-l15-p3'],
 ['c4-l1-p2','c4-l2-p3','c4-l3-p1','c4-l4-p3','c4-l5-p3','c4-l6-p2'],
 ['c5-l8-p1','c5-l9-p3','c5-l1-p3','c5-l4-p3','c5-l6-p3','c5-l10-p2'],
 ['c6-l2-p1','c6-l3-p3','c6-l1-p2','c6-l4-p2','c6-l5-p1','c6-l5-p3'], 
 ['c1-l3-p4','c1-l3-p6','c1-l3-p7','c2-l2-p4','c2-l3-p4','c2-l3-p5','c3-l4-p4','c3-l4-p5','c3-l10-p4','c3-l10-p5'],
 ['c3-l4-p6','c3-l4-p7','c3-l4-p8','c3-l4-p9','c3-l4-p10','c3-l4-p11','c3-l4-p13','c3-l5-p5'],
 ['c3-l10-p6','c3-l10-p7','c3-l10-p8','c3-l10-p9','c3-l10-p10','c3-l10-p11','c3-l10-p13','c3-l10-p15']
];
const trainingKeys=['unitati','viteza','densitate'],trainingTitles=['Transformări de unități de măsură','Viteză, distanță și timp','Densitate, masă și volum'];
const validCatalog=x=>/^[1-9]\d?$/.test(String(x).trim())&&Number(x)>=1&&Number(x)<=32;
function generate(ch,n){
 if(!Number.isInteger(ch)||ch<1||ch>9||!validCatalog(n))throw RangeError('Capitolul sau numărul de catalog nu este valid.');
 n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8);
 const tasks=selected[ch-1].map((id,k)=>{
  const p=bank.problems.find(p=>p.id===id);if(!p)throw Error('Problemă lipsă: '+id);
  const vi=(k===0?i:k===1?i+j:i+2*j+k)%p.variants.length,v=p.variants[vi];
  const fields=v.fields.map(f=>f.kind==='choice'?'Opțiuni: '+f.options.join(' / '):f.label+(f.unit?' ('+f.unit+')':' (fără unitate)')).join('; ');
  return {q:v.text+' '+fields+'.',problemId:p.id,variant:vi+1}
 });
 return {n,lesson:ch,title:ch<=6?'Fișă din culegere – '+bank.chapters[ch-1].title:'Fișă de antrenament – '+trainingTitles[ch-7],tasks}
}
return Object.freeze({validCatalog,generate,selected,trainingKeys,trainingTitles});
});
