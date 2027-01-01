/* 32 variante per lecție, deterministe; soluțiile nu sunt incluse. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Cap5=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Magneți și poli magnetici','Magnetismul terestru. Busola','Structura atomică a substanței','Electrizarea și sarcina electrică','Fulgerul și curentul electric','Generatoare, consumatori și circuite','Conductoare și izolatoare electrice','Circuitul electric simplu și simbolurile lui','Becuri în serie și în paralel','Protecția împotriva electrocutării'];
const ro=x=>String(Number(x.toFixed(5))).replace('.',',');
const magnets=['agrafe din oțel','riglă din plastic','folie de aluminiu','cui din fier','creion din lemn','fir de cupru','șaibă din fier','pahar din sticlă'];
const poles=['N și N','N și S','S și N','S și S'];
const uses=['busolă','închidere magnetică','magnet de frigider','separator magnetic'];
const surroundings=['un cui din fier','o agrafă de fier','un magnet bară','un instrument din oțel','o riglă din plastic','o bucată de carton','un creion de lemn uscat','un pahar de sticlă'];
const chargeCases=['un balon frecat de material textil','o riglă din plastic frecată de stofă','un corp cu sarcină pozitivă apropiat de unul neutru','un corp negativ apropiat de alt corp negativ','două corpuri cu sarcină pozitivă','un corp pozitiv apropiat de unul negativ','o baghetă electrizată pusă în contact cu un electroscop neutru','un corp negativ apropiat de unul neutru'];
const weather=['descărcare între nori','descărcare în interiorul unui nor','descărcare nor–sol','un trăsnet în apropierea unui copac izolat'];
const consumers=['bec','motor electric','sonerie electrică','LED într-un modul didactic','rezistor de încălzire','buzer','lanternă','ventilator electric'];
const sources=['baterie','acumulator','celulă fotovoltaică','generator acționat mecanic'];
const materials=['cupru','aluminiu','fier','grafit','plastic uscat','sticlă uscată','lemn uscat','ceramică uscată'];
const otherMaterials=['fier','cupru','plastic uscat','sticlă uscată'];
const risks=['un cablu deteriorat lângă un aparat','un conductor căzut pe drum','o priză spartă','un aparat cu urme de deteriorare','o persoană posibil aflată sub tensiune','o instalație electrică improvizată','o sursă cu conductoare neizolate','un aparat electric lângă apă'];
const storms=['într-un câmp deschis','lângă un copac izolat','pe malul unui lac','în apropierea unui stâlp înalt'];
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32;}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>10)throw new RangeError('Lecția sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8),a=i+2,b=j+2;let tasks=[];
switch(lesson){
case 1:tasks=[
 `Un magnet este apropiat de obiectul următor: ${magnets[i]}. Este de așteptat o atracție vizibilă? Motivează.`,
 `Doi magneți au față în față polii ${poles[j]}. Descrie interacțiunea și desenează sensurile forțelor.`,
 `Într-un model, ${a} fragmente magnetizate provin dintr-un magnet bară. Câți poli N și S sunt în total? Explică de ce polii nu se izolează.`,
 'O agrafă de fier este atrasă de un magnet. Explică dacă această observație dovedește că agrafa este magnet permanent.',
 `Descrie rolul magnetului în exemplul: ${uses[j]}.`,
 'Compară acțiunea unui magnet în apropierea polilor și a zonei centrale. Propune o observație sigură cu agrafe de fier, fără magneți puternici.'];break;
case 2:tasks=[
 `O busolă este așezată lângă ${surroundings[i]}. Explică dacă acest obiect poate perturba indicația.`,
 `Un elev rotește carcasa busolei cu ${45*b}°. Cum se modifică acul față de câmpul terestru dacă nu există perturbări?`,
 `Calculează unghiul mai mic dintre nord și ${['est','sud','vest','nord-est'][j]}.`,
 'Precizează sensul convențional al liniilor de câmp în exteriorul magnetului și cum se orientează acul magnetic local.',
 'De ce capătul N al acului indică aproximativ nordul geografic? Explică diferența dintre nordul indicat de busolă și cel geografic.',
 `Un elev se află la ${10+n} m de un reper fix. Explică de ce direcția indicată de busolă nu este suficientă singură pentru a cunoaște poziția exactă a elevului.`];break;
case 3:tasks=[
 `Un atom neutru are ${a+b} protoni. Câți electroni are?`,
 `Un atom neutru cu ${a+b} protoni pierde un electron. Determină numărul de electroni și sarcina totală în unități elementare e.`,
 `Un atom neutru cu ${a+b} protoni primește un electron. Determină numărul de electroni și sarcina totală în e.`,
 `Un ion are ${a+2} protoni și ${a+1} electroni. Determină semnul și sarcina totală în e.`,
 `Câte molecule H₂O sunt reprezentate de un grup de ${3*(n+2)} atomi, dacă toate moleculele sunt complete?`,
 `Câți atomi de hidrogen și de oxigen conțin ${n+2} molecule H₂O?`];break;
case 4:tasks=[
 `Analizează situația: ${chargeCases[i]}. Explică electrizarea, interacțiunea sau evidențierea sarcinii, după caz.`,
 `Un corp inițial neutru primește ${n+3} electroni. Scrie sarcina în unități elementare e.`,
 `Un corp inițial neutru pierde ${n+b} electroni. Scrie sarcina în e.`,
 `Corpul A cedează corpului B ${n+a} electroni; ambele sunt inițial neutre. Calculează sarcinile finale în e și suma lor.`,
 `Un corp are sarcina −${a+b+2}e și pierde ${b} electroni. Determină sarcina finală în e.`,
 `Un corp are sarcina +${a+b+2}e și primește ${b} electroni. Determină sarcina finală în e.`];break;
case 5:tasks=[
 `Identifică fenomenul și explică natura lui: ${weather[j]}.`,
 `Într-un circuit virtual cu un ${consumers[i]}, întrerupătorul se deschide. Ce se întâmplă cu mișcarea ordonată și cu funcționarea consumatorului?`,
 'Desenează sensul convențional al curentului și sensul electronilor pe circuitul exterior al unei baterii, închis printr-un bec.',
 'Care este rolul paratrăsnetului și de ce nu face sigură șederea în aer liber pe furtună?',
 `Un elev aude tunet în timp ce se află ${storms[j]}. Ce decizie trebuie să ia?`,
 `Pentru un consumator de tip ${consumers[i]} într-un circuit didactic, numește condițiile necesare existenței curentului continuu.`];break;
case 6:tasks=[
 `Într-un montaj didactic, sursa este ${sources[j]} și consumatorul este ${consumers[i]}. Precizează rolul fiecăruia.`,
 `Desenează un circuit simplu cu o sursă, ${b} becuri în serie și un întrerupător. Câte legături simple, câte un fir între două borne, sunt necesare pentru o singură buclă?`,
 'La circuitul din cerința precedentă se adaugă un bec în serie. Câte legături simple are noua buclă?',
 `Circuitul are o cale întreruptă. Poate funcționa consumatorul (${consumers[i]})? Explică.`,
 `Într-un circuit cu 1 sursă, ${a} becuri și 1 întrerupător, toate în aceeași buclă, numără elementele (fără fire).`,
 `Explică de ce generatorul nu creează electronii din conductoarele metalice și ce transformă consumatorul ${consumers[i]}.`];break;
case 7:tasks=[
 `Într-un montaj virtual cu baterie și bec, o probă din ${materials[i]} ocupă locul de testare. Clasifică materialul și prezice starea becului (model ideal).`,
 `Compară materialele ${materials[i]} și ${otherMaterials[j]} în același montaj virtual. Precizează dacă fiecare conduce.`,
 `Din lista: cupru, aluminiu, plastic uscat, ceramică uscată, ${materials[i]}, numără probele conductoare (fiecare poziție reprezintă o probă separată).`,
 `Un cablu are ${b} fire metalice, fiecare cu înveliș din plastic. Câte miezuri conductoare și câte învelișuri izolatoare există?`,
 'Explică de ce umezeala poate modifica comportarea unui material izolator, folosind exemplul lemnului uscat față de cel ud.',
 `Într-un test virtual cu proba ${otherMaterials[j]}, explică de ce nu este permisă repetarea experimentului la priză sau pe corpul uman.`];break;
case 8:tasks=[
 `Transformă ${100+25*n} mA în A.`,
 `Transformă ${2000+100*n} mV în V.`,
 `Transformă ${ro((10+n)/100)} A în mA.`,
 `Între 0 și ${b} A există 20 de intervale egale. Determină diviziunea în A și indicația la a ${a}-a diviziune după zero.`,
 `Un voltmetru indică ${ro((10+n)/10)} V și un ampermetru ${100+10*n} mA. Exprimă ambele valori în SI.`,
 `Desenează o schemă cu baterie, întrerupător și ${b} becuri în serie. Adaugă un ampermetru în calea principală și un voltmetru la bornele primului bec. Precizează rolul instrumentelor.`];break;
case 9:tasks=[
 `Un circuit are ${a+b} becuri în serie. Unul întrerupe calea. Câte becuri rămân aprinse? Explică.`,
 `Același număr (${a+b}) de becuri se grupează în paralel, câte unul pe ramură. Se întrerup ${b} ramuri. Câte becuri rămân aprinse?`,
 `Într-un circuit în serie, intensitatea prin primul bec este ${100+10*n} mA. Ce intensitate are curentul prin ultimul bec, în SI?`,
 `Două ramuri paralele au curenții de ${100+10*n} mA, respectiv ${50+5*n} mA. Calculează intensitatea prin sursă în SI.`,
 `Într-un circuit cu ${b} ramuri paralele, prin fiecare trec ${100+10*n} mA. Calculează intensitatea prin sursă în SI.`,
 `Desenează două scheme cu ${b} becuri identice: serie și paralel. Explică de ce întreruperea ramurii unui bec are efecte diferite și în ce condiții comparăm luminozitățile.`];break;
case 10:tasks=[
 `Observi ${risks[i]}. Descrie răspunsul sigur, fără a interveni asupra instalației.`,
 `Începe furtuna în timp ce te afli ${storms[j]}. Precizează ce faci și ce eviți.`,
 `O siguranță didactică are intensitatea nominală ${100+10*n} mA. Transformă valoarea în A. Explică ce protejează siguranța.`,
 `Într-un model didactic, intensitatea măsurată este ${200+10*n} mA, iar valoarea nominală este ${100+5*n} mA. Calculează depășirea în SI, fără a deduce timpul de declanșare.`,
 `Un coleg susține că o siguranță de ${b} A face sigură atingerea conductorului. Corectează afirmația.`,
 'Un accident electric este observat la distanță. Precizează numărul de urgență și de ce nu atingem persoana posibil încă în contact cu sursa.'];break;
}
return {lesson,n,title:titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
