/* Fără răspunsuri în banca elevului. Activitatea și nr. de catalog fixează setul. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Cap1=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Ce este fizica? Corpuri și stări fizice','Fenomene fizice','Mărimi fizice și unități de măsură','Proprietăți fizice'];
const solids=['lingură din oțel','cub din lemn','riglă din plastic','piatră','bilă din sticlă','nasture din plastic','cărămidă','creion din lemn'];
const liquids=['apă','ulei','suc limpede','lapte'];
const gases=['aer dintr-un balon','aer dintr-o minge','aer dintr-un recipient închis','aer dintr-o pungă umflată'];
const tests=['două foi de hârtie de aceeași mărime, una plată și una mototolită, lăsate de la aceeași înălțime','două mingi de aceeași mărime, lăsate de la înălțimi diferite pe același covoraș','două jucării identice, împinse la fel pe carton și pe o suprafață netedă','două cuburi de gheață identice, unul pe o farfurie metalică și unul pe o farfurie din plastic, în aceeași cameră'];
const mech=['un cărucior pornește','o frunză cade','o roată se rotește','o minge se rostogolește','un sertar se deschide','un leagăn oscilează','o jucărie alunecă','un burete este comprimat'];
const therm=['un cub de gheață se topește','apa dintr-o ceașcă se răcește','o băltoacă se evaporă','apa îngheață'];
const other=['o lanternă luminează o oglindă','un magnet atrage o agrafă de fier','o riglă frecată atrage hârtie','se formează o umbră'];
const materials=['lemn','plastic','sticlă','metal'];
const shapes=['cilindrică','cubică','sferică','paralelipipedică'];
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>4)throw new RangeError('Lecția sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8);let tasks=[];
if(lesson===1){
 const s=solids[i],l=liquids[j],g=gases[j];const a=10+i,b=a+3+j,t=12+n;
 tasks=[`Identifică starea de agregare pentru fiecare: ${s}; ${l} dintr-un pahar; ${g}.`,`Descrie forma și volumul corpului solid (${s}). Ce se întâmplă cu forma lichidului (${l}) dacă este turnat în alt vas, fără pierderi?`,`Propune o observație pentru situația: ${tests[j]}. Precizează ce modifici, ce păstrezi și ce urmărești.`,`Două bețe au lungimile de ${a} cm și ${b} cm. Care este mai lung și cu câți centimetri?`,`O observație durează ${t} s, iar repetarea ei durează ${t+5} s. Cât timp durează cele două observații în total?`,`Explică de ce gazul (${g}) ocupă spațiul disponibil, iar un solid își păstrează forma. Folosește noțiunile de formă și volum.`];
}
if(lesson===2){
 const a=18+i,b=a+4+j,x=5+n,y=x+8+j;
 tasks=[`Identifică fenomenul fizic și categoria lui în fiecare situație: ${mech[i]}; ${therm[j]}; ${other[j]}.`,`Pentru situația „${mech[i]}”, precizează corpul, starea inițială și ce proprietate se modifică.`,`Explică de ce „${therm[j]}” este un fenomen fizic. Ce se schimbă? Se obține o substanță nouă?`,`Un lichid se încălzește de la ${a} °C la ${b} °C. Cu câte grade Celsius s-a modificat temperatura?`,`Un cărucior parcurge ${x} cm, apoi încă ${y} cm în același sens. Calculează distanța totală.`,`Descrie o observație sigură pentru „${other[j]}”. Precizează o schimbare observabilă și categoria fenomenului.`];
}
if(lesson===3){
 const a=110+5*n,b=300+25*n,c=1+n/10,d=250+20*n,t=2+j;
 const ro=x=>String(Number(x.toFixed(3))).replace('.',',');
 tasks=[`Exprimă în SI: ${a} cm; ${b} mm.`,`Exprimă în SI: ${ro(c)} km; ${d} g.`,`Transformă ${t} min și ${10+i} s în secunde.`,`O cutie are lungimea de ${80+n} cm, iar alta ${ro(1+j/10)} m. Exprimă ambele lungimi în metri. Calculează lungimea totală.`,`Transformă ${200+10*n} cm² în m² și ${100+5*n} cm³ în m³.`,`Alege instrumentul potrivit și simbolul unității SI pentru lungime, masă și durată. Scrie apoi complet rezultatul măsurării lungimii unui caiet: ${15+i} cm, în metri.`];
}
if(lesson===4){
 const a=12+i,b=a+3+j,c=a+1,ma=45+n,mb=ma+20,mc=ma+10;
 tasks=[`Trei corpuri: A – ${materials[j]}, formă ${shapes[j]}, lungime ${a} cm, masă ${ma} g; B – ${materials[(j+1)%4]}, formă ${shapes[(j+1)%4]}, lungime ${b} cm, masă ${mb} g; C – ${materials[j]}, formă ${shapes[j]}, lungime ${c} cm, masă ${mc} g. Grupează corpurile după material, apoi după formă.`,`Ordonează A (${a} cm), B (${b} cm), C (${c} cm) în ordine crescătoare a lungimilor. Cu cât este mai lung B decât A?`,`Exprimă în kilograme masele A = ${ma} g și B = ${mb} g. Calculează masa lor totală în SI.`,`Două recipiente identice conțin ${40+n} mL și ${70+n+j} mL de apă. Care conține un volum mai mare și cu câți mL?`,`Un obiect are lungimea ${100+5*n} mm, altul ${15+j} cm. Exprimă ambele în metri, apoi compară-le. Precizează dacă sunt egale.`,`Pentru corpul A din prima cerință, identifică o proprietate observabilă și două proprietăți măsurabile. Numește instrumentele cu care le-ai măsura.`];
}
return {lesson,n,title:titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
