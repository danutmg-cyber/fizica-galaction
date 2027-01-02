/* Fișe pe capitole și sinteză finală, câte 32 variante deterministe. Fără chei în fișa elevului. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Recap6=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Concepte de bază în fizică','Unități de măsură','Fenomene mecanice','Fenomene termice','Fenomene electrice și magnetice','Fenomene optice','Sinteză finală'];
const ro=x=>String(Number(x.toFixed(5))).replace('.',',');
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32;}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>7)throw new RangeError('Capitolul sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8),a=i+2,b=j+2;let tasks=[];
switch(lesson){
case 1:tasks=[
 'Identifică separat corpul fizic și substanța în exemplul: '+['bilă din sticlă','riglă din plastic','cub de lemn','lingură din oțel','fir de cupru','vas din ceramică','monedă din aluminiu','foaie de hârtie'][i]+'. Precizează o proprietate observabilă și una măsurabilă.',
 'Clasifică fenomenul: '+['topirea gheții','mișcarea unei mingi','atracția unui cui de către magnet','reflexia luminii în oglindă'][j]+'. Descrie starea inițială și schimbarea.',
 'O piesă are lungimea '+(25+3*n)+' cm și masa '+(100+20*n)+' g. Exprimă ambele mărimi în SI.',
 'O observație durează '+b+' min și '+(10+5*i)+' s. Calculează durata în SI.',
 'Două obiecte au lungimile '+(20+2*n)+' cm și '+ro((25+2*n)/100)+' m. Care este mai lung și cu cât, în SI?',
 'Explică deosebirea dintre măsurarea directă și indirectă. Dă câte un exemplu.'];break;
case 2:tasks=[
 'Pe o riglă, capetele unui obiect se află la '+a+' cm și '+(a+10+n)+' cm. Află lungimea în SI. Explică modul de citire corectă.',
 'O figură acoperă echivalentul a '+(50+n)+' pătrate de 1 cm². Estimează aria în SI.',
 'Un corp complet scufundat ridică nivelul apei de la '+(30+2*n)+' mL la '+(30+2*n+4*b)+' mL. Află volumul corpului în cm³ și m³.',
 'Se măsoară '+(10+b)+' oscilații complete în '+(10+b)*a+' s. Calculează perioada medie.',
 'Lungimea unei piese, în cm, a fost măsurată de patru ori: '+(20+n-b)+', '+(20+n)+', '+(20+n)+', '+(20+n+b)+'. Calculează media și eroarea absolută medie față de media seriei. Scrie rezultatul didactic.',
 'Un paralelipiped are dimensiunile '+(10+n)+' cm, '+a+' cm, '+b+' cm. Calculează volumul în cm³ și m³.'];break;
case 3:tasks=[
 'Un biciclist parcurge '+(120*a)+' m în '+(20*a)+' s, apoi '+(60*b)+' m în '+(20*b)+' s. Calculează viteza medie în m/s și în km/h, rotunjind la două zecimale.',
 'Un mobil în MRU are x₀ = '+(n+2)+' m, v = '+b+' m/s spre gradații mai mari și t₀ = 0 s. Determină poziția după '+a+' s și trasează graficul x(t).',
 'Un mobil frânează de la '+(5*b+a)+' m/s la '+a+' m/s în '+b+' s. Calculează valoarea accelerației medii și explică dacă viteza crește sau scade.',
 'Un corp are masa '+(100*a*b)+' g și volumul '+(100*b)+' cm³. Calculează densitatea în SI.',
 'Un vas plin are masa '+(500+50*n)+' g, iar gol '+(200+10*n)+' g. Calculează masa lichidului în kg și greutatea sa cu g = 10 N/kg.',
 'Un resort cu k = '+(50*b)+' N/m se alungește cu '+(2*a)+' cm în domeniul elastic. Calculează valoarea forței elastice.'];break;
case 4:tasks=[
 'Un termometru indică '+(n-10)+' °C. Calculează temperatura în K (273,15) și în °F.',
 'Două mase egale de apă au inițial '+(10+2*i)+' °C și '+(40+2*j)+' °C. Află temperatura de echilibru, presupunând pierderi neglijabile și fără schimbare de stare.',
 'Identifică modul dominant de transmitere a căldurii: '+['lingură metalică încălzită de supă','circulația apei într-un vas încălzit','lumina și energia de la Soare prin vid','aerul cald care se ridică'][j]+'. Explică.',
 'O tijă de '+(500+10*n)+' mm se lungește cu '+ro(a/10)+' mm. Calculează lungimea finală în mm și alungirea în SI.',
 'Într-un grafic idealizat, topirea începe la '+a+' min și durează '+b+' min. Determină minutul final și durata în SI. Explică de ce temperatura rămâne constantă pentru substanță pură la presiune constantă.',
 'Explică de ce gheața plutește și cum se formează norii din vaporii de apă.'];break;
case 5:tasks=[
 'Doi magneți au față în față polii '+['N–N','N–S','S–N','S–S'][j]+'. Descrie interacțiunea și arată de ce apropierea de o busolă poate perturba indicația.',
 'Un atom neutru are '+(a+b)+' protoni. Pierde '+(j+1)+' electroni. Determină numărul de electroni rămași și sarcina în e.',
 'Corpul A cedează '+(n+2)+' electroni corpului B. Inițial, ambele sunt neutre. Calculează sarcinile finale în e și sarcina totală.',
 'Transformă '+(80+15*n)+' mA în A și '+(500+100*n)+' mV în V. Precizează conectarea ampermetrului și voltmetrului pentru a măsura un bec.',
 'Într-un model, '+b+' ramuri paralele identice au fiecare '+(50+10*i)+' mA. Calculează curentul total în SI. Câte becuri rămân aprinse dacă se întrerupe o ramură cu un bec?',
 'Explică ce trebuie să facă un elev dacă vede un conductor deteriorat. De ce nu avem voie să atingem o persoană posibil aflată sub tensiune?'];break;
case 6:tasks=[
 'Clasifică exemplul '+['sticlă transparentă','carton gros','sticlă mată','folie transparentă'][j]+' după transmiterea luminii. Precizează diferența sursă–corp luminat.',
 'Cu viteza aproximativă c = 300 000 km/s, calculează timpul necesar luminii pentru a parcurge '+(30000*n)+' km în vid și distanța parcursă în '+b+' s.',
 'Sursă punctiformă, obiect/ecran paralele: h = '+a+' cm, distanța sursă–obiect x₁ = '+(10*b)+' cm, distanța obiect–ecran x₂ = '+(20*b)+' cm. Determină înălțimea umbrei și factorul de mărire.',
 'Desenează formarea umbrei și penumbrei unui obiect opac iluminat de o sursă întinsă. Explică de ce în penumbră ajunge lumina numai dintr-o parte a sursei.',
 'O rază formează '+(15+2*n)+'° cu normala la oglindă. Calculează unghiul de reflexie și unghiul cu suprafața.',
 'Un obiect se află la '+(10+n)+' cm de oglinda plană. Află distanța obiect–imagine în SI. Explică în ce sens se modifică direcția razei oblice când trece din aer în apă.'];break;
case 7:tasks=[
 'Concepte de bază: identifică obiectul și substanța din exemplul „'+['cub de lemn','bilă de sticlă','tijă de fier','inel de argint','fir de cupru','cană de ceramică','riglă de plastic','folie de aluminiu'][i]+'”. Clasifică fenomenul: '+['topirea gheții','mișcarea unei mingi','atracția unui cui de către magnet','reflexia unei raze'][j]+'.',
 'O piesă are lungimea '+(40+3*n)+' cm, masa '+(100+15*n)+' g. Durata unei observații este '+b+' min și '+(12+4*i)+' s. Exprimă cele trei mărimi în SI.',
 'Măsurări: o probă are capetele la '+a+' cm și '+(a+20+n)+' cm. Află lungimea în SI. Un cilindru gradat indică inițial '+(30+n)+' mL și apoi '+(30+n+5*b)+' mL după scufundarea completă a probei. Află volumul în SI.',
 'Un pendul efectuează '+(8+b)+' oscilații complete în '+ro((8+b)*(0.8+a/10))+' s. Află perioada. Lungimile măsurate repetat sunt '+(30+n-b)+', '+(30+n)+', '+(30+n+b)+' cm. Calculează media și eroarea absolută medie, la două zecimale.',
 'Mecanică: un mobil parcurge '+(60*a)+' m în '+(10*a)+' s, apoi '+(30*b)+' m în '+(10*b)+' s. Calculează viteza medie în m/s și în km/h, la două zecimale.',
 'Un corp de '+(150*a*b)+' g are volumul '+(100*b)+' cm³. Calculează densitatea în SI și greutatea la g = 10 N/kg. Un resort cu k = '+(50*b)+' N/m se alungește cu '+(2*a)+' cm în domeniul elastic. Află valoarea forței elastice.',
 'Fenomene termice: transformă '+(n-8)+' °C în K (adună 273,15). Două mase egale de apă la '+(12+2*i)+' °C și '+(42+2*j)+' °C ajung la echilibru, fără pierderi și fără schimbare de stare. Află temperatura finală.',
 'Într-un grafic idealizat, topirea gheții pure la presiune normală începe la '+a+' min și se termină la '+(a+b)+' min. Determină durata în SI și explică de ce temperatura rămâne constantă. Numește mecanismul dominant în situația: '+['lingură metalică încălzită','aer cald care se ridică','energie solară prin vid','apă care circulă într-un vas încălzit'][j]+'.',
 'Electricitate și magnetism: un corp neutru cedează '+(n+3)+' electroni. Care este sarcina sa finală în unități de sarcină elementară e? Doi magneți au alăturate capetele '+['N–N','N–S','S–N','S–S'][j]+'. Descrie interacțiunea.',
 'Într-un circuit ideal, '+b+' becuri în ramuri paralele identice sunt străbătute fiecare de '+(60+10*i)+' mA. Calculează intensitatea totală în SI. Ce se întâmplă cu restul becurilor când o ramură se întrerupe? Cum montăm ampermetrul pentru curentul total?',
 'Optică: distanța corp–sursă punctiformă este '+(10*b)+' cm, iar distanța ecran–sursă este '+(40*b)+' cm. Înălțimea corpului opac este '+a+' cm. Află factorul de mărire și înălțimea umbrei în SI.',
 'Unghiul de incidență la oglindă este '+(15+2*n)+'°. Află unghiul de reflexie și unghiul razei reflectate cu suprafața. Un obiect se află la '+(20+n)+' cm de oglinda plană; află distanța obiect–imagine în SI. Explică refracția oblică din aer în apă.'
 ];break;
}
return {lesson,n,title:lesson===7?'Recapitulare finală – clasa a VI-a':'Recapitulare – '+titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
