/* 32 de variante determinate de numărul de catalog; fără barem în banca elevului. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Cap3=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Corp. Mobil. Reper. Sistem de referință','Mișcare și repaus. Traiectorie','Distanța parcursă și durata mișcării','Viteza medie','Mișcarea rectilinie uniformă. Graficul mișcării','Pornirea și oprirea unui corp. Accelerația medie','Inerția','Masa, măsură a inerției','Cântărirea corpurilor','Densitatea corpurilor','Interacțiunea și efectele ei','Forța, măsură a interacțiunii','Exemple de forțe','Măsurarea forțelor. Dinamometrul','Relația dintre masă și greutate'];
const ro=x=>String(Number(x.toFixed(5))).replace('.',',');
const vehicles=['autobuz','tren','tramvai','troleibuz','microbuz','autocar','metrou','vagon'];
const landmarks=['stația de plecare','un stâlp de lângă traseu','clădirea de lângă traseu','un copac fix lângă traseu'];
const trajectories=['un lift care urcă vertical','vârful unui ac de ceas','o minge aruncată oblic','un tren pe o porțiune dreaptă','un punct de pe un carusel','o minge care cade vertical','un punct pe marginea unui disc cu ax fix','un biciclist pe un drum curbat'];
const rest=['scaunul vehiculului','podeaua vehiculului','un bagaj fixat în vehicul','un pasager așezat în același vehicul'];
const objects=['creion','caiet','penar','cub de lemn','minge','radieră','cutie','carte'];
const contacts=['piciorul lovește mingea','o mână apasă un burete','un elev împinge o cutie','o mână deformează plastilina','racheta lovește o minge','o mână întinde un resort','un elev trage o jucărie de un fir','o mână îndoaie ușor un elastic'];
const distant=['un magnet atrage o agrafă de fier','Pământul atrage o minge în cădere','un balon electrizat atrage bucăți de hârtie','doi magneți se resping'];
const inertia=['un călător așezat','un ghiozdan liber pe podea','o cutie așezată pe podea','o figurină pe o mașinuță'];
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32;}
function generate(lesson,n){if(!validCatalog(n)||!Number.isInteger(lesson)||lesson<1||lesson>15)throw new RangeError('Lecția sau numărul de catalog nu este valid.');n=Number(n);const i=(n-1)%8,j=Math.floor((n-1)/8),a=i+2,b=j+2;let tasks=[];
switch(lesson){
case 1:tasks=[
 `Un călător stă așezat într-un ${vehicles[i]} în mers. Descrie mișcarea sa față de ${rest[j]} și față de ${landmarks[j]}.`,
 `Pentru urmărirea vehiculului (${vehicles[i]}) pe o hartă, explică de ce poate fi modelat ca mobil punctual.`,
 `O jucărie se află la ${20+n} cm de originea O, pe semiaxa pozitivă. Scrie coordonata în SI.`,
 `La t = ${a} s coordonata unui mobil este ${10+n} cm, iar mai târziu ${30+2*n} cm. Calculează cu cât s-a modificat coordonata, în SI.`,
 `Două observații se fac la ${n} s și ${n+12+j} s. Calculează intervalul dintre ele.`,
 `Propune un sistem de referință pentru un ${objects[i]} deplasat pe o masă. Numește reperul, axele și instrumentele necesare.`];break;
case 2:tasks=[
 `Precizează tipul traiectoriei față de un reper fix: ${trajectories[i]}.`,
 `Un călător stă într-un ${vehicles[i]} în mers. Descrie starea lui față de ${rest[j]} și față de ${landmarks[j]}.`,
 `Un mobil pe o dreaptă are pozițiile ${a} m, ${a+b} m, ${a+2*b} m la trei momente succesive. Calculează diferența dintre primele două coordonate și descrie starea la acele citiri.`,
 `Un obiect rămâne la coordonata ${n} m timp de ${10+j} s. Cum este față de reper?`,
 `Explică de ce două mobile care urmează același cerc pot avea viteze de valori diferite.`,
 `Un punct de pe marginea roții unui ${vehicles[i]} descrie ce traiectorie față de axul roții? Traiectoria este în general aceeași față de sol?`];break;
case 3:tasks=[
 `Transformă ${ro((10+n)/10)} km în m.`,
 `Transformă ${b} min și ${10+n} s în secunde.`,
 `Un mobil se deplasează rectiliniu fără întoarcere de la coordonata ${10+n} m la ${50+2*n} m. Distanța în SI?`,
 `Un elev merge ${100+5*n} m înainte, apoi ${30+n} m înapoi. Calculează distanța totală și variația coordonatei pe axa orientată înainte.`,
 `O deplasare începe la ${10+n} s și se termină la ${40+2*n} s. Calculează durata.`,
 `Un drum dus–întors are la dus ${ro((10+n)/10)} km. Calculează distanța totală în SI.`];break;
case 4:tasks=[
 `Transformă ${ro(3.6*(a+b))} km/h în m/s.`,
 `Un mobil parcurge ${(10+n)*b} m în ${10+n} s. Calculează viteza medie.`,
 `Un biciclist merge ${ro(0.06*(a+2)*b)} km în ${b} min. Calculează viteza medie în SI.`,
 `Un mobil are viteza medie ${a} m/s pe durata de ${10+n} s. Calculează distanța.`,
 `Un mobil parcurge ${a*(20+n)} m cu viteza medie ${a} m/s. Determină durata.`,
 `Un elev parcurge ${2*(10+n)} m în ${10+n} s, apoi ${4*(10+n)} m în încă ${10+n} s și așteaptă ${10+n} s. Viteza medie pe tot intervalul?`];break;
case 5:tasks=[
 `În MRU, v = ${a} m/s și Δt = ${10+n} s. Calculează distanța.`,
 `Un biciclist parcurge ${a*b*60} m în ${a} min. Calculează viteza în m/s.`,
 `Un mobil merge de la gradația ${50+n} m la gradația ${50+n-a*b} m, fără întoarcere. Calculează distanța.`,
 `Graficul x(t) trece prin punctele (0 s; ${n} m) și (${a} s; ${n+a*b} m). Calculează viteza constantă.`,
 `Un mobil parcurge ${a*(15+n)} m cu viteza constantă ${a} m/s. Calculează durata.`,
 `Construiește tabelul și graficul x(t) pentru x₀ = ${n} m, v = ${b} m/s, spre gradații mai mari, t₀ = 0 s, la momentele 0, 1, 2, 3 s. Precizează forma graficului.`];break;
case 6:tasks=[
 `Un mobil pornește din repaus și atinge ${a*b} m/s în ${b} s. Calculează accelerația medie.`,
 `Un mobil are viteza inițială ${a} m/s și finală ${a+b*(2+i)} m/s după ${b} s. Calculează accelerația medie.`,
 `Un mobil frânează de la ${a*b} m/s până la repaus în ${a} s. Calculează valoarea accelerației medii la frânare.`,
 `Viteza scade de la ${ro(3.6*(a+2*b))} km/h la ${ro(3.6*a)} km/h în ${b} s. Calculează valoarea accelerației medii la frânare, în SI.`,
 `Viteza crește. Accelerația medie are valoarea ${b} m/s², viteza inițială ${a} m/s și durata ${5+n} s. Calculează viteza finală.`,
 `O viteză crește cu ${a*b} m/s, la accelerația medie ${a} m/s². Calculează durata și precizează tipul mișcării după variația valorii vitezei.`];break;
case 7:tasks=[
 `Un ${vehicles[i]} frânează. Explică ce se întâmplă cu ${inertia[j]} nefixat, în raport cu vehiculul.`,
 `Același vehicul (${vehicles[i]}) pornește din repaus. Explică tendința corpului nefixat față de șosea și față de vehicul.`,
 `Două corpuri au mase ${a} kg și ${a+b} kg. Care are inerție mai mare și de ce?`,
 `Explică rolul centurii de siguranță într-un ${vehicles[i]} prevăzut cu centuri.`,
 `Descrie un experiment cu monedă și carton care evidențiază inerția. Explică observația.`,
 `Un ${objects[i]} se deplasează rectiliniu și uniform, fără acțiune rezultantă. Cum se modifică starea sa? Este inerția o forță?`];break;
case 8:tasks=[
 `Transformă ${100+25*n} g în kg.`,
 `Transformă ${ro((10+n)/10)} t în kg.`,
 `Transformă ${500+10*n} mg în kg.`,
 `Un cărucior de ${a} kg transportă ${100+20*n} g. Calculează masa totală în SI.`,
 `Un pachet de ${4*(100+10*n)} g este împărțit în 4 părți cu mase egale. Masa fiecăreia în SI?`,
 `Compară inerția a două corpuri cu masele ${a} kg și ${1000*a+100*b} g, după transformarea în SI.`];break;
case 9:tasks=[
 `Balanța este în echilibru cu etaloane de ${100+10*n} g, ${10*b} g și 5 g. Masa corpului în SI?`,
 `Un pahar gol cântărește ${50+n} g; plin, ${250+2*n} g. Masa lichidului în kg?`,
 `Un cântar indică ${b} g fără sarcină și ${200+n+b} g cu sarcină. Corectează masa în SI.`,
 `Între ${100*j} g și ${100*(j+1)} g sunt 10 intervale egale. Calculează diviziunea în kg.`,
 `Patru corpuri identice au masa totală ${4*(30+n)} g. Masa unuia în SI?`,
 `Masa obiectului este ${ro((50+n)/100)} kg, iar etaloanele însumează ${200+10*j} g. Ce masă mai trebuie adăugată pentru echilibru, în kg?`];break;
case 10:tasks=[
 `Transformă ${ro((10+n)/10)} g/cm³ în kg/m³.`,
 `Un corp omogen are masa ${(30+n)*b} g și volumul ${30+n} cm³. Calculează densitatea în SI.`,
 `Un material are densitatea ${a*500} kg/m³; un corp are volumul ${20+n} cm³. Calculează masa în kg.`,
 `Un corp de ${a*b} kg are densitatea ${b*1000} kg/m³. Calculează volumul în m³.`,
 `Un cub omogen are latura ${b} cm și masa ${a*b*b*b} g. Calculează densitatea în SI.`,
 `Un solid de ${a*(15+n)} g ridică nivelul apei de la ${20+n} mL la ${35+2*n} mL. Calculează volumul și densitatea în SI.`];break;
case 11:tasks=[
 `Identifică corpurile și tipul de interacțiune (contact sau la distanță): ${contacts[i]}.`,
 `Indică efectul sau efectele posibile în situația: ${contacts[i]}.`,
 `Identifică cele două corpuri și tipul interacțiunii: ${distant[j]}.`,
 `Compară deformarea unui burete și a plastilinei după îndepărtarea mâinii. Care este elastică, care plastică?`,
 `Un resort se întinde de la ${10+n} cm la ${10+n+b} cm. Calculează alungirea în SI.`,
 `Un corp își schimbă grosimea de la ${10+a} mm la ${10+a-b} mm prin apăsare. Calculează micșorarea în SI și numește efectul.`];break;
case 12:tasks=[
 `La scara 1 cm pentru ${b} N, reprezintă o forță de ${a*b} N orizontal spre ${i%2?'stânga':'dreapta'}. Calculează lungimea săgeții în cm.`,
 `La scara 1 cm pentru ${a} N, lungimea săgeții este ${b} cm. Calculează forța.`,
 `Transformă ${ro((10+n)/100)} kN în N.`,
 `Transformă ${100+25*n} mN în N.`,
 `O forță de ${a*b} N este reprezentată prin ${a} cm. Determină câți N reprezintă 1 cm.`,
 `O săgeată orientată vertical în jos reprezintă o forță asupra unui ${objects[i]}. Precizează direcția, sensul, punctul de aplicare și unitatea SI.`];break;
case 13:tasks=[
 `Un resort cu k = ${50*b} N/m se alungește cu ${a} cm. Calculează forța elastică.`,
 `Un resort cu k = ${100*b} N/m este comprimat cu ${a} cm. Calculează valoarea forței elastice.`,
 `Forța elastică are valoarea ${a*b} N, iar alungirea este ${a} cm. Determină constanta în SI.`,
 `La F = ${a*b} N și k = ${100*b} N/m, calculează alungirea în m.`,
 `Un resort are lungimea inițială ${10+n} cm și finală ${10+n+a} cm, k = ${50*b} N/m. Calculează alungirea în SI și forța elastică.`,
 `O cutie alunecă spre ${i%2?'stânga':'dreapta'} pe masă fixă. Desenează greutatea și frecarea la alunecare, precizând direcțiile și sensurile.`];break;
case 14:tasks=[
 `Între 0 și ${b} N sunt 20 de intervale egale. Calculează valoarea diviziunii.`,
 `Pe un dinamometru, 1 diviziune reprezintă ${ro(b/10)} N. Indicatorul este la a ${a}-a diviziune după zero. Calculează forța.`,
 `Indicatorul este la ${a} diviziuni peste 1 N; diviziunea este 0,2 N. Calculează indicația.`,
 `Instrumentul indică ${ro(b/10)} N fără sarcină și ${ro((a+b)/10+1)} N cu sarcină. Calculează indicația corectată.`,
 `Un resort din dinamometru are k = ${100*b} N/m și alungirea ${a} cm. Determină forța.`,
 `Un dinamometru cu domeniul 0–${b} N ar trebui să măsoare ${a+b} N. Este potrivit? Motivează și precizează ce verifici înainte de utilizare.`];break;
case 15:tasks=[
 `Un corp are masa ${100+25*n} g, iar g = 10 N/kg. Calculează greutatea.`,
 `Greutatea unui corp este ${10*a*b} N la g = 10 N/kg. Calculează masa.`,
 `Un corp de ${a} kg are greutatea ${ro(a*9.8)} N. Calculează g.`,
 `Un corp de ${a+b} kg ajunge pe Lună, unde g = 1,6 N/kg. Calculează greutatea pe Lună și precizează masa.`,
 `Un corp din material omogen are ρ = ${1000*b} kg/m³, V = ${a*100} cm³ și g = 10 N/kg. Calculează masa și greutatea.`,
 `Un corp de ${100*a} g este suspendat în repaus la un resort cu k = ${50*b} N/m, g = 10 N/kg. Calculează forța elastică și alungirea.`];break;
}
return {lesson,n,title:titles[lesson-1],tasks:tasks.map(q=>({q}))};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,generate});
});
