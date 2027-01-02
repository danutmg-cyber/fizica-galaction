/* 32 variante deterministe pe lecție, fără soluții în fișa elevului. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Cap2=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Măsurarea directă a lungimii','Măsurarea directă a ariei','Măsurarea directă a volumului','Măsurarea intervalelor de timp','Erori de măsurare și surse de erori','Valoare medie, eroare absolută medie și scrierea rezultatului','Determinarea indirectă a ariei și volumului'];
const ro=x=>String(Number(x.toFixed(4))).replace('.',',');
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>7)throw new RangeError('Lecția sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8);let tasks=[];
switch(lesson){
case 1:tasks=[
 `Transformă ${10+n} cm în m.`,
 `Transformă ${100+3*n} mm în m.`,
 `Capetele unui obiect indică ${ro(1+i/10)} cm și ${ro(5+i/10+n/10)} cm. Calculează lungimea în m.`,
 `Între ${2+j} cm și ${4+j} cm se află 20 de intervale egale. Determină valoarea unei diviziuni în mm și în m.`,
 `Două fire au ${20+n} cm și ${120+5*n} mm. Calculează lungimea totală în SI.`,
 `O bandă de ${4*(10+n)} cm este împărțită în 4 părți egale. Află lungimea unei părți în m.`];break;
case 2:tasks=[
 `Transformă ${30+n} cm² în m².`,
 `Transformă ${150+5*n} mm² în m².`,
 `O suprafață acoperă ${10+n} pătrate întregi și ${2*(j+1)} jumătăți de pătrat, fiecare pătrat având aria 1 cm². Determină aria în SI.`,
 `Numărătoarea indică ${20+n} pătrate a câte 4 mm². Determină aria în SI.`,
 `Două suprafețe au ${30+n} cm² și ${1+j} dm². Calculează aria totală în SI.`,
 `Un teren are ${ro((10+n)/10)} ha. Exprimă aria în m².`];break;
case 3:tasks=[
 `Transformă ${ro((10+n)/10)} L în m³.`,
 `Transformă ${30+n} mL în cm³ și m³.`,
 `Nivelul apei indică ${20+n} mL și, după scufundarea completă, ${35+2*n} mL. Determină volumul solidului în SI.`,
 `Între ${10*j} mL și ${20+10*j} mL sunt 10 intervale egale. Determină diviziunea în mL.`,
 `Într-un vas se toarnă ${ro((10+n)/100)} L de apă și încă ${75+5*n} mL. Calculează volumul total în SI.`,
 `Un vas de 1 L conține ${400+10*n} mL de apă. Calculează volumul disponibil în SI.`];break;
case 4:tasks=[
 `Transformă ${2+j} min și ${10+n} s în secunde.`,
 `Transformă ${ro((5+n)/10)} h în s.`,
 `Un fenomen începe la ${8+n} s și se termină la ${30+2*n} s. Determină durata în SI.`,
 `Un pendul execută ${10+n} oscilații complete în ${(10+n)*(2+j)} s. Calculează perioada.`,
 `Un pendul are perioada ${ro((10+i)/10)} s și execută ${10+n} oscilații. Calculează durata totală.`,
 `O activitate durează 1 h, ${5+j} min și ${n} s. Determină durata în SI.`];break;
case 5:{const ref=20+5*n,err=j+1,sgn=i%2?-1:1;tasks=[
 `Lungimea de referință este ${ref} cm, iar citirea este ${ref+sgn*err} cm. Calculează eroarea absolută în cm și apoi în SI.`,
 `Volumul de referință este ${50+10*j} mL, iar citirea este ${50+10*j+err} mL. Calculează eroarea absolută în SI.`,
 `Durata de referință este ${10*(j+1)} s, iar durata măsurată este ${11*(j+1)} s. Calculează eroarea relativă în procente.`,
 `Aria de referință este ${100+100*j} cm², iar citirea este ${(100+100*j)-(j+1)*(i+1)} cm². Calculează eroarea relativă în procente.`,
 `O riglă indică mereu cu ${err} mm mai mult. Citirea este ${70+n+err} mm. Corectează rezultatul în SI și identifică tipul erorii.`,
 `Un elev notează ${20+n} cm în loc de ${21+n} cm, deși a citit corect. Identifică tipul erorii de transcriere și calculează diferența dintre valorile date (mai mare minus mai mic) în SI.`];break;}
case 6:{const m=10+n,a=(j+1)/10,b=3*a;tasks=[
 `Citiri ale lungimii: ${ro(m-b)} cm; ${m} cm; ${ro(m+b)} cm. Calculează media în SI.`,
 `Pentru citirile ${ro(m-b)} cm; ${m} cm; ${ro(m+b)} cm, calculează abaterile absolute față de medie, în cm.`,
 `Pentru citirile ${ro(m-b)} cm; ${m} cm; ${ro(m+b)} cm, calculează abaterea absolută medie în SI.`,
 `Citiri ale duratei: ${ro(m-b)} s; ${ro(m-a)} s; ${ro(m+a)} s; ${ro(m+b)} s. Calculează media și abaterea absolută medie.`,
 `Scrie rezultatul măsurării lungimii cu media ${m} cm și abaterea medie ${ro(2*a)} cm sub forma (medie ± abatere), în SI.`,
 `Patru citiri ale volumului: ${m*2-2} mL; ${m*2} mL; ${m*2+2} mL; ${m*2} mL. Calculează media și abaterea medie, în SI.`];break;}
case 7:tasks=[
 `Un dreptunghi are lungimea ${10+n} cm și lățimea ${3+j} cm. Calculează aria în SI.`,
 `Un pătrat are latura ${2+i} cm. Calculează aria în SI.`,
 `Un triunghi are baza ${2*(5+n)} cm și înălțimea ${2+j} cm. Calculează aria în SI.`,
 `Un paralelipiped are dimensiunile ${5+n} cm, ${3+j} cm și ${2+i} cm. Calculează volumul în SI.`,
 `Un cub are latura ${2+j} cm. Calculează volumul în SI.`,
 `Un corp scufundat complet ridică nivelul apei de la ${30+n} mL la ${45+2*n} mL. Calculează volumul în SI.`];break;
}
return {lesson,n,title:titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
