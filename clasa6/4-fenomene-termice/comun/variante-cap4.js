/* 32 de variante per lecție; fără răspunsuri în banca elevului. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Cap4=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Stare termică. Contact și echilibru termic','Temperatura și măsurarea ei','Încălzire, răcire și transmiterea căldurii','Dilatare și contracție','Transformări de stare de agregare','Apa în natură: înghețarea și circuitul apei'];
const ro=x=>String(Number(x.toFixed(5))).replace('.',',');
const situations=['o linguriță metalică în apă călduță','o sticlă cu apă care se răcește în aer','un pahar rece într-o cameră călduță','două vase cu apă la temperaturi diferite, în contact','un cub metalic răcit, așezat pe o masă mai caldă','o cană cu ceai călduț, în cameră','un obiect rece într-un vas cu apă mai caldă','un vas cu apă călduță pus pe un suport rece'];
const heat=['încălzirea unui capăt al unei linguri metalice','încălzirea apei de jos și formarea curenților','primirea energiei de la Soare','încălzirea mânerului metalic al unui vas','circulația aerului încălzit de un calorifer','transferul de energie de la o sursă radiantă prin spațiu','încălzirea unui capăt al unei bare de cupru','ridicarea aerului cald într-o cameră'];
const phases=['topirea gheții','apa care îngheață','apa care se evaporă dintr-o farfurie','fierberea apei la presiune normală','formarea picăturilor de rouă','dispariția treptată a unui solid care trece direct în vapori','formarea brumei direct din vapori','formarea picăturilor pe exteriorul unui pahar rece'];
const examples=['rosturi ale unui pod','spații dintre segmente metalice','un termometru cu lichid','o lamă bimetalică','capacul metalic al unui borcan încălzit moderat','o bară metalică răcită','aerul dintr-un balon încălzit moderat','un fir metalic răcit'];
const cycle=['apa se evaporă de la suprafața unui lac','vaporii condensează în atmosferă','ploaia cade pe sol','apa se scurge spre un râu','apa se infiltrează în sol','apa se evaporă dintr-o baltă','apa din zăpadă se topește primăvara','vaporii formează picături de ceață'];
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32;}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>6)throw new RangeError('Lecția sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8),a=i+2,b=j+2;let tasks=[];
switch(lesson){
case 1:tasks=[
 `Două corpuri au temperaturile ${12+n} °C și ${24+2*n} °C. Calculează diferența de temperatură în K și indică sensul transferului spontan de căldură dacă sunt în contact.`,
 `Un corp se încălzește de la ${15+i} °C la ${15+i+n} °C. Calculează variația în K.`,
 `Un corp se răcește de la ${35+i} °C la ${20+i-j} °C. Cu cât scade temperatura, în K?`,
 `Mase egale de apă la ${12+i} °C și ${32+i+2*j} °C sunt amestecate într-un vas ideal izolat, cu schimbul de căldură cu vasul neglijat. Calculează temperatura de echilibru și variația temperaturii fiecărei mase.`,
 `Explică situația: ${situations[i]}. Numește corpul care primește energie și pe cel care cedează, până la echilibru dacă sistemul este izolat.`,
 `Două corpuri în contact ajung la aceeași temperatură de ${20+n} °C. Calculează diferența temperaturilor în K și explică dacă mai există transfer net de căldură între ele.`];break;
case 2:tasks=[
 `Transformă ${10+n} °C în K (folosește 273,15).`,
 `Transformă −${n} °C în K (folosește 273,15).`,
 `Transformă ${ro(273.15+5+n)} K în °C.`,
 `Între ${10*j} °C și ${10*j+20} °C sunt 10 intervale egale. Determină diviziunea și temperatura la a ${a}-a diviziune după gradația inferioară, în °C.`,
 `Temperatura crește de la −${n} °C la ${10+b} °C. Calculează variația temperaturii în K.`,
 `Transformă ${ro(32+1.8*(5+n))} °F în °C, apoi în K (folosește 273,15).`];break;
case 3:tasks=[
 `Numește mecanismul predominant de transfer în situația: ${heat[i]}. Explică de ce.`,
 `Un corp se răcește de la ${35+i} °C la ${25+i-j} °C. Calculează scăderea în K.`,
 `Un corp se încălzește de la ${12+i} °C la ${25+i+j} °C în ${b} min. Determină creșterea temperaturii în K și durata în SI.`,
 `Două vase cu apă la ${35+i} °C ajung după ${b} min la ${30+i} °C și la ${23+i-j} °C. Calculează scăderile în K și decide care s-a răcit mai puțin.`,
 `Apa se răcește de la ${30+i+2*b} °C la ${30+i} °C în ${b} min. Calculează scăderea medie pe minut, în K/min.`,
 `Un corp la ${20+n} °C cedează căldură unui corp la ${10+i} °C. Explică de ce temperatura nu este același lucru cu energia transferată.`];break;
case 4:tasks=[
 `O bară are lungimea inițială ${500+10*n} mm și finală ${500+10*n+b} mm. Calculează alungirea în SI.`,
 `O piesă se contractă de la ${1000+5*n+b} mm la ${1000+5*n} mm. Calculează micșorarea lungimii în SI.`,
 `O bară are lungimea de ${ro((100+n)/100)} m și se alungește cu ${a} mm. Calculează lungimea finală în SI.`,
 `Într-un model, un corp cu masa ${110+11*n} g își mărește volumul de la ${100+10*n} cm³ la ${110+11*n} cm³. Calculează densitatea inițială și finală în SI.`,
 `Un rost are lățimea ${15+n} mm. O piesă se dilată cu ${b} mm spre rost, cealaltă fiind fixă. Calculează lățimea rămasă în SI.`,
 `Explică legătura dintre modificarea temperaturii și dimensiuni în exemplul: ${examples[i]}. Precizează dacă masa se modifică fără pierderi de substanță.`];break;
case 5:tasks=[
 `Identifică transformarea de stare: ${phases[i]}. Precizează stările inițială și finală și dacă substanța primește sau cedează căldură.`,
 `Într-un model la presiune normală, topirea gheții începe la minutul ${b} și se încheie la minutul ${b+n}. Calculează durata în secunde și precizează temperatura în timpul topirii.`,
 `Gheața se încălzește de la −${n} °C la 0 °C. Determină creșterea în K.`,
 `După evaporare, masa apei rămase este ${100+n} g față de ${130+2*n} g inițial. Calculează masa evaporată în SI.`,
 `Dintr-o masă de gheață de ${200+10*n} g se topesc ${80+n} g. Calculează masa solidă rămasă în kg.`,
 `Apa pură fierbe la presiune normală. Transformă temperatura de fierbere de 100 °C în K; explică deosebirea dintre fierbere și evaporare.`];break;
case 6:tasks=[
 `O masă de apă lichidă se încălzește de la 0 °C la ${a>4?4:a} °C. Cum se modifică volumul și densitatea? La ce temperatură are apa densitate maximă?`,
 `Într-un model, volumul apei crește la înghețare de la ${100+100*j} cm³ la ${109+109*j} cm³. Calculează creșterea volumului în SI și procentual.`,
 `O cantitate de apă are masa ${100+10*n} g și volumul ${100+10*n} cm³. Calculează densitatea în SI.`,
 `Un corp de gheață are masa ${92*(j+1)} g și volumul ${100*(j+1)} cm³. Calculează densitatea în SI și compar-o cu cea a apei (1000 kg/m³).`,
 `Din ${200+5*n} mL de apă se evaporă o cantitate echivalentă cu ${20+n} mL de apă lichidă. Calculează volumul lichidului rămas în SI.`,
 `Explică etapa circuitului apei: ${cycle[i]}. Dacă există transformare de stare, precizează denumirea ei; indică rolul Soarelui în circuit.`];break;
}
return {lesson,n,title:titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
