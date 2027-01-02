/* Variante individualizate – 32 per lecție; numai enunțurile sunt livrate elevilor. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Cap6=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Surse de lumină și corpuri luminate','Propagarea rectilinie a luminii. Viteza luminii','Formarea umbrei','Eclipsele (extindere)','Reflexia și refracția luminii'];
const materials=['sticlă curată','carton gros','sticlă mată','folie transparentă întinsă','placă de lemn','hârtie de calc','apă limpede','placă de metal'];
const objects=['Soarele','o carte iluminată','un LED aprins','Luna','un licurici luminos','o oglindă luminată','o stea','un perete luminat'];
const ro=x=>String(Number(x.toFixed(5))).replace('.',',');
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32;}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>5)throw new RangeError('Lecția sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8),a=i+2,b=j+2;let tasks=[];
switch(lesson){
case 1:tasks=[
 'Clasifică următorul corp: '+objects[i]+'. Este sursă de lumină ori corp luminat? Explică.',
 'Clasifică materialul '+materials[i]+' ca transparent, translucid sau opac, în condiții obișnuite de observare.',
 'Diametrul unei surse luminoase este '+(2+n)+' mm. Transformă în SI.',
 'Distanța sursă–obiect este '+(50+10*n)+' cm. Transformă în SI.',
 'Un corp luminos are diametrul '+a+' mm și se află la '+(100*b)+' mm de obiect. Calculează raportul diametru/distanță în procente. Când este util modelul punctiform?',
 'Într-un desen, '+(10+n)+' corpuri sunt vizibile. Dintre ele, '+b+' emit lumină proprie, celelalte sunt luminate. Câte corpuri sunt luminate?'];break;
case 2:tasks=[
 'Desenează un fascicul '+['paralel','divergent','convergent','divergent'][j]+'. Marchează sensul razelor și descrie forma.',
 'Folosește c = 300 000 km/s. Transformă viteza luminii în m/s.',
 'Cu c aproximativă, calculează în km distanța parcursă de lumină în '+a+' s în vid.',
 'Lumina străbate '+(30000*n)+' km în vid. Calculează timpul în secunde, cu c aproximativă.',
 'Un impuls luminos ajunge la o oglindă aflată la '+(150000*b)+' km și se întoarce. Calculează timpul total, în vid, în secunde.',
 'Prin propagare rectilinie explică de ce imaginea din camera obscură este răsturnată. Desenează două raze.'];break;
case 3:tasks=[
 'Explică formarea umbrei și a penumbrei. Indică tipul sursei pentru fiecare model.',
 'Sursă punctiformă, obiect și ecran paralele: obiectul are înălțimea '+a+' cm. Distanța sursă–obiect este '+(10*b)+' cm, obiect–ecran '+(20*b)+' cm. Află distanța sursă–ecran în SI.',
 'Pentru montajul anterior calculează factorul de mărire și înălțimea umbrei în cm.',
 'Un obiect de '+(a+1)+' cm produce, cu sursă punctiformă, o umbră de '+((a+1)*b)+' cm. Calculează factorul de mărire.',
 'Într-un montaj cu sursă punctiformă, h = '+a+' cm, H = '+(a*(b+1))+' cm, distanța sursă–obiect x₁ = '+(5*n+10)+' cm. Calculează distanța obiect–ecran x₂ în cm.',
 'Sursa punctiformă și ecranul rămân fixe; obiectul se apropie de sursă. Explică modificarea umbrei.'];break;
case 4:tasks=[
 'Desenează alinierea corpurilor pentru o eclipsă de '+(j%2?'Lună':'Soare')+'. Etichetează corpurile și direcția luminii.',
 'Explică diferența dintre o eclipsă totală și parțială de '+(j%2?'Lună':'Soare')+'.',
 'Într-un exercițiu, o fază a eclipsei durează '+(30+n)+' min. Exprimă durata în secunde.',
 'O secvență cu '+(a+2)+' imagini succesive este realizată din '+b+' în '+b+' minute. Calculează timpul dintre prima și ultima fotografie, în minute.',
 'O fază dintr-un exemplu durează '+b+' min și '+(10+i*5)+' s. Calculează durata în SI.',
 'Explică de ce nu avem eclipsă în fiecare lună și cum poate un elev studia o eclipsă solară fără a privi direct Soarele.'];break;
case 5:tasks=[
 'O rază cade pe oglindă cu unghiul de incidență '+(10+2*n)+'°. Determină unghiul de reflexie și unghiul dintre semidreptele incidentă și reflectată, de la punctul de incidență.',
 'O rază formează '+(15+5*i)+'° cu suprafața oglinzii. Calculează unghiul de incidență și de reflexie.',
 'Un obiect se află la '+(10+n)+' cm de oglinda plană. Calculează distanța obiect–imagine în SI.',
 'Distanța obiect–imagine în oglindă plană este '+(20+4*n)+' cm. Determină distanța obiect–oglindă în cm.',
 'La incidență oblică cu transmitere, lumina trece '+(j%2?'din apă în aer':'din aer în apă')+'. Precizează dacă raza se apropie sau se depărtează de normală și explică ce se întâmplă cu viteza.',
 'Precizează condițiile reflexiei totale. Explică de ce lumina la incidență normală nu își schimbă direcția când trece din aer în apă.'];break;
}
return {lesson,n,title:titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
