/* Teste VI – itemi originali. Cheile sunt client-side pentru evaluare locală, nu secret de examen. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TestVI=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const titles=['Concepte de bază în fizică','Unități de măsură','Fenomene mecanice','Fenomene termice','Fenomene electrice și magnetice','Fenomene optice','Mișcare și unități de măsură','Evaluare finală – clasa a VI-a'];
const ro=x=>String(Number(x.toFixed(9))).replace('.',',');
const cleanClass=x=>String(x).trim().replace(/\s+/g,' ').toLocaleUpperCase('ro-RO');
function validCatalog(raw){return /^[1-9]\d?$/.test(String(raw).trim())&&Number(raw)>=1&&Number(raw)<=32;}
function generate(test,n,className='VI A'){
 if(!Number.isInteger(test)||test<1||test>8||!validCatalog(n)||!cleanClass(className))throw new RangeError('Identificare sau test nevalid.');
 n=Number(n);const cl=cleanClass(className),offset=[...cl].reduce((x,c)=>(x*31+c.codePointAt(0))%32,0);
 const seed=(n-1+offset)%32+1,i=(seed-1)%8,j=Math.floor((seed-1)/8),a=i+2,b=j+2;
 const items=[];
 function C(q,opts,k,s){ // rotate options without changing the competence or the correct text
  const shift=(seed+items.length)%opts.length,options=opts.slice(shift).concat(opts.slice(0,shift));
  items.push({q,kind:'choice',options,answer:(k-shift+opts.length)%opts.length,explain:s});
 }
 function N(q,answer,unit,explain){items.push({q,kind:'number',answer,unit,explain});}
 switch(test){
 case 1:
 C('Care este corpul fizic în exemplul: '+['riglă din plastic','bilă din sticlă','lingură din oțel','cub din lemn','fir din cupru','vas din ceramică','monedă din aluminiu','foaie de hârtie'][i]+'?', [['rigla','bila','lingura','cubul','firul','vasul','moneda','foaia'][i],['plasticul','sticla','oțelul','lemnul','cuprul','ceramica','aluminiul','hârtia'][i],'lungimea'],0,'Corpul este obiectul studiat, substanța este materialul.');
 C('Ce stare de agregare are '+['un cub de gheață','apa lichidă','aerul dintr-un balon','o piesă de fier'][j]+' în condițiile precizate?',['solidă','lichidă','gazoasă'],[0,1,2,0][j],'Gheața și fierul sunt solide în aceste situații; apa lichidă este lichidă, aerul este gaz.');
 C('Ce tip de fenomen este '+['topirea gheții','deplasarea unei biciclete','atracția unui cui de către magnet','reflexia unei raze în oglindă'][j]+'?',['termic','mecanic','magnetic','optic'],j,'Clasificarea se face după natura modificării descrise.');
 C('Care este o proprietate măsurabilă a unui obiect?',['lungimea','forma circulară descrisă verbal','culoarea numită'],0,'Lungimea poate fi exprimată numeric cu o unitate.');
 C('Unitatea fundamentală SI a '+['lungimii','masei','duratei','temperaturii'][j]+' este:',['m','kg','s','K'],j,'Unitățile fundamentale corespunzătoare sunt metrul, kilogramul, secunda, kelvinul.');
 C('Determinarea ariei unui dreptunghi din lungimi măsurate este:',['directă','indirectă','o estimare fără date'],1,'Aria rezultă prin calcul din alte măsurări.');
 N('Transformă '+(25+3*seed)+' cm în SI.',(25+3*seed)/100,'m','Împărțim centimetrii la 100.');
 N('Transformă '+(50+25*seed)+' g în SI.',(50+25*seed)/1000,'kg','Împărțim gramele la 1000.');
 N('Transformă '+b+' min și '+(10+5*i)+' s în SI.',60*b+10+5*i,'s','1 min = 60 s; adunăm secundele.');
 N('Transformă '+ro((a+b)/10)+' km în m.',(a+b)*100,'m','1 km = 1000 m.');
 N('Transformă '+(15+seed)+' mm în SI.',(15+seed)/1000,'m','1 mm = 0,001 m.');
 N('Transformă '+(20+seed)+' cm² în SI.',(20+seed)/10000,'m²','1 cm² = 0,0001 m².');
 N('O riglă de '+(40+seed)+' cm este comparată cu o bandă de '+ro((30+seed)/100)+' m. Diferența lungimilor în m?',.1,'m','Transformat în cm, a doua lungime este cu 10 cm mai mică.');
 N('Două corpuri au masele '+(100+10*seed)+' g și '+ro(b/10)+' kg. Masa lor totală în SI?',(100+10*seed)/1000+b/10,'kg','Transformăm gramele în kg și adunăm.');
 N('O observație durează '+(20+seed)+' s și se repetă timp de '+(30+seed)+' s. Durata totală?',50+2*seed,'s','Duratele se adună.');
 N('O probă are '+a+' bucăți egale, fiecare de '+(5*b)+' cm lungime, alăturate în linie. Lungimea totală în SI?',a*5*b/100,'m','Înmulțim lungimea unei bucăți cu numărul de bucăți și convertim.');
 N('Transformă '+(20*seed)+' cm³ în SI.',20*seed/1e6,'m³','1 cm³ = 0,000001 m³.');
 C('Transformările unităților schimbă:',['valoarea numerică, nu mărimea fizică','mărimea fizică însăși','substanța corpului'],0,'Aceeași mărime se exprimă prin valori numerice diferite în unități diferite.');
 break;
 case 2:
 C('Instrumentul potrivit pentru '+['lungimea unui creion','volumul unui lichid','durata unei mișcări','lungimea unei mese'][j]+' este:',['riglă sau ruletă','cilindru gradat','cronometru'],[0,1,2,0][j],'Alegem instrumentul potrivit mărimii.');
 C('Pentru citirea unei scale, ochiul trebuie așezat:',['perpendicular pe scară','oblic față de scară','în orice poziție'],0,'Citirea perpendiculară reduce paralaxa.');
 C('Unitatea SI de volum este:',['m³','m²','L'],0,'Volumul în SI se exprimă în metri cubi.');
 C('Măsurările repetate variază puțin în jurul unei medii. Aceasta sugerează:',['variații aleatoare','că media este obligatoriu exactă','că instrumentul nu are gradații'],0,'Variațiile aleatoare produc dispersie; pot exista și erori sistematice.');
 C('Determinarea volumului unui corp neregulat complet scufundat, care nu absoarbe apa, se poate face prin:',['diferența citirilor unui cilindru gradat','adunarea celor două citiri','măsurarea exclusivă a masei'],0,'Volumul apei deplasate este diferența citirilor.');
 C('Care relație este corectă?',['1 mL = 1 cm³','1 mL = 1 m³','1 mL = 100 cm³'],0,'Mililitrul este egal cu centimetrul cub.');
 N('O riglă are '+(5*b)+' intervale egale între 0 și '+b+' cm. Valoarea diviziunii?',.2,'cm','Valoarea unei diviziuni = interval total / număr de intervale.');
 N('Capetele unei piese se află la '+a+' cm și '+(a+10+seed)+' cm. Lungimea în SI?',(10+seed)/100,'m','Scădem poziția inițială din cea finală.');
 N('O figură acoperă echivalentul a '+(40+seed)+' pătrate de 1 mm². Aria aproximativă?',40+seed,'mm²','Număr de pătrate × aria unui pătrat.');
 N('Nivelul apei crește de la '+(35+seed)+' mL la '+(35+seed+6*b)+' mL. Volumul corpului complet scufundat?',6*b,'cm³','Diferența citirilor în mL este volumul în cm³.');
 N('Transformă '+(50+5*seed)+' cm² în SI.',(50+5*seed)/10000,'m²','Împărțim la 10 000.');
 N('Transformă '+(20*seed)+' mL în SI.',20*seed/1e6,'m³','1 mL = 0,000001 m³.');
 N('Cronometrul indică '+(10+a)+' s la început și '+(10+a+4*b)+' s la final. Intervalul?',4*b,'s','Durata = citirea finală minus inițială.');
 N('Se numără '+(10+b)+' oscilații complete în '+((10+b)*a)+' s. Perioada medie?',a,'s','T = durata totală / numărul oscilațiilor.');
 N('Seria de măsurări (cm): '+(20+seed-b)+', '+(20+seed)+', '+(20+seed+b)+'. Media?',20+seed,'cm','Adunăm cele trei valori și împărțim la 3.');
 N('Seria (cm): '+(30+seed-2*b)+', '+(30+seed)+', '+(30+seed)+', '+(30+seed+2*b)+'. Eroarea absolută medie față de media seriei?',b,'cm','Media este valoarea centrală; suma abaterilor este 4×b, împărțim la 4.');
 N('O valoare de referință este 100 cm, iar măsurarea '+(100-a)+' cm. Eroarea relativă procentuală?',a,'%','Diferența absolută împărțită la referință, apoi ×100%.');
 N('Un paralelipiped are '+(10+seed)+' cm × '+a+' cm × '+b+' cm. Volumul în SI?',(10+seed)*a*b/1e6,'m³','Produsul dimensiunilor în cm³, apoi împărțim la 1 000 000.');
 break;
 case 3:
 C('Pasagerul așezat într-un autobuz aflat în mers este în repaus față de:',['scaunul autobuzului','stația de pe stradă','un copac fix'],0,'Poziția față de scaun este constantă.');
 C('Traiectoria unui mobil este:',['linia descrisă de mobil în timpul mișcării','unitatea de măsură a vitezei','masa mobilului'],0,'Traiectoria descrie drumul geometric.');
 C('La frânare, corpul pasagerului tinde să continue mișcarea din cauza:',['inerției','refracției','densității'],0,'Inerția tinde să păstreze starea de mișcare.');
 C('Ce instrument măsoară valoarea unei forțe?',['dinamometrul','balanța','termometrul'],0,'Dinamometrul măsoară forța în N.');
 C('Forța elastică a unui resort întins, în modelul elastic, tinde să:',['readucă resortul în starea nedeformată','îl deformeze și mai mult obligatoriu','modifice masa resortului'],0,'Forța elastică este orientată spre starea nedeformată.');
 C('Masa unui corp pe Lună față de masa sa pe Pământ este:',['aceeași','mai mică','mai mare'],0,'Masa nu se schimbă prin mutarea corpului; greutatea depinde de g.');
 N('Un mobil merge '+(40+4*seed)+' m înainte, apoi '+(10*b)+' m înapoi. Distanța totală?',40+4*seed+10*b,'m','Adunăm lungimile traseelor, indiferent de sens.');
 N('Transformă '+ro(3.6*a)+' km/h în m/s.',a,'m/s','Împărțim la 3,6.');
 N('Un mobil parcurge '+(60*a*b)+' m în '+(60*b)+' s. Viteza medie?',a,'m/s','Drum împărțit la durată.');
 N('Un mobil în MRU merge de la gradația '+(seed+a*b)+' m la gradația '+seed+' m, fără întoarcere. Distanța parcursă?',a*b,'m','Scădem gradația mai mică din gradația mai mare.');
 N('Tabel MRU: la t = 2 s, x = '+(a+2*b)+' m; la t = 6 s, x = '+(a+6*b)+' m. Viteza?',b,'m/s','Diferența pozițiilor împărțită la diferența timpilor.');
 N('Mobilul frânează de la '+(a+3*b)+' m/s la '+a+' m/s în '+b+' s. Valoarea accelerației medii la frânare?',3,'m/s²','(viteza mai mare − viteza mai mică)/durată.');
 N('Un vas plin are '+(500+50*seed)+' g, iar gol '+(200+10*seed)+' g. Masa conținutului în SI?',(300+40*seed)/1000,'kg','Scădem masa vasului gol, convertim în kg.');
 N('Un corp are masa '+(100*a*b)+' g și volumul '+(100*b)+' cm³. Densitatea în SI?',1000*a,'kg/m³','Raport masă/volum în g/cm³, apoi ×1000.');
 N('ρ = '+(100*a)+' kg/m³, V = '+ro(b/1000)+' m³. Masa?',a*b/10,'kg','m = ρV.');
 N('Masa unui corp este '+ro(a/2)+' kg; g = 10 N/kg. Greutatea?',5*a,'N','G = m·g.');
 N('Dinamometrul are '+(5*b)+' intervale între 0 și '+b+' N. Valoarea diviziunii?',.2,'N','Domeniul împărțit la numărul de intervale.');
 N('Resort cu k = '+(50*b)+' N/m, alungit cu '+(2*a)+' cm în domeniul elastic. Valoarea forței elastice?',a*b,'N','F = k·Δl, convertim cm în m.');
 break;
 case 4:
 C('La contact termic dintre corpuri de temperaturi diferite, energia se transferă spontan:',['de la mai cald la mai rece','de la mai rece la mai cald','numai în vid'],0,'Transferul spontan are loc spre corpul mai rece.');
 C('La echilibru termic, cele două corpuri au:',['temperaturi egale','mase egale obligatoriu','volume egale obligatoriu'],0,'Echilibrul termic implică egalitatea temperaturilor.');
 C('Mecanismul dominant pentru '+['lingura metalică încălzită în supă','apa care circulă prin încălzire','energia solară care traversează vidul','aerul cald care se ridică'][j]+' este:',['conducție','convecție','radiație'],[0,1,2,1][j],'Conducție în material, convecție prin mișcarea fluidului, radiație inclusiv în vid.');
 C('Trecerea '+['solid → lichid','lichid → solid','lichid → gaz','gaz → lichid'][j]+' se numește:',['topire','solidificare','vaporizare','condensare'],j,'Transformarea se identifică după starea inițială și finală.');
 C('În timpul topirii la echilibru a unei substanțe pure, la presiune constantă, temperatura:',['rămâne constantă','crește întotdeauna','scade întotdeauna'],0,'Energia primită este folosită pentru schimbarea stării.');
 C('Apa lichidă are densitatea maximă aproximativ la:',['4 °C','0 °C','100 °C'],0,'Densitatea apei este maximă în jur de 4 °C.');
 N('Transformă '+(seed-12)+' °C în K, folosind 273,15.',seed-12+273.15,'K','Adunăm 273,15.');
 N('Transformă '+ro(273.15+10+seed)+' K în °C, folosind 273,15.',10+seed,'°C','Scădem 273,15.');
 N('Transformă '+(5*a)+' °C în °F.',9*a+32,'°F','t(°F) = 1,8·t(°C)+32.');
 N('Temperatura crește de la '+(-b)+' °C la '+(10+a)+' °C. Variația în K?',10+a+b,'K','Diferența temperaturilor în K are aceeași valoare numerică ca în °C.');
 N('Temperatura scade de la '+(24+seed)+' °C la '+(10+seed)+' °C. Cu câte grade Celsius scade temperatura?',14,'°C','Scădem temperatura finală din cea inițială.');
 N('Două mase egale de apă la '+(10+2*i)+' °C și '+(40+2*j)+' °C se amestecă fără pierderi apreciabile sau schimbare de stare. Temperatura de echilibru?',25+i+j,'°C','Pentru mase egale din aceeași substanță, media temperaturilor.');
 N('O tijă de '+(500+10*seed)+' mm ajunge la '+ro(500+10*seed+a/10)+' mm. Alungirea în SI?',a/10000,'m','Diferența în mm, apoi împărțim la 1000.');
 N('Un vas gradat arată '+(100+seed)+' cm³ înainte de încălzire și '+(100+seed+2*b)+' cm³ după încălzire. Creșterea volumului?',2*b,'cm³','Diferența volumelor.');
 N('Un corp de '+(100*a)+' g ocupă '+(100*b)+' cm³. Densitatea inițială în g/cm³? (Scrie fracția în zecimale: rotunjește la 2 zecimale.)',Math.round(a/b*100)/100,'g/cm³','Densitate = masă/volum; rotunjim la două zecimale.');
 N('Pe un grafic idealizat, topirea începe la '+a+' min și se termină la '+(a+b)+' min. Durata în SI?',60*b,'s','Diferența minutelor convertită în secunde.');
 C('Când apa îngheață în condiții obișnuite, volumul său:',['crește','scade întotdeauna','rămâne exact același'],0,'Gheața are densitatea mai mică; la masă constantă volumul crește.');
 C('La formarea picăturilor de apă din vapori, are loc:',['condensarea','topirea','sublimarea'],0,'Vaporii trec în stare lichidă.');
 break;
 case 5:
 C('Doi magneți au față în față polii '+['N–N','N–S','S–N','S–S'][j]+'. Ei:',['se atrag','se resping','nu interacționează'],j===0||j===3?1:0,'Poli egali se resping, diferiți se atrag.');
 C('Care obiect poate perturba busola în mod evident?',['un magnet apropiat','o hârtie','un pahar de sticlă'],0,'Magnetul schimbă câmpul magnetic local.');
 C('Electronul are sarcină:',['negativă','pozitivă','nulă'],0,'Electronul este purtător de sarcină negativă.');
 C('În exteriorul unui circuit metalic, sensul convențional al curentului este:',['de la + la −','de la − la +','același cu deplasarea electronilor'],0,'Curentul convențional este opus deplasării electronilor mobili.');
 C('Care material este conductor electric în condiții obișnuite?',['cupru','plastic uscat','sticlă uscată'],0,'Cuprul este conductor bun.');
 C('Într-un montaj de joasă tensiune, voltmetrul se leagă:',['în paralel la bornele elementului','în serie obligatoriu','în locul sursei'],0,'Voltmetrul măsoară diferența de potențial între două borne.');
 N('Un atom neutru cu '+(a+b)+' protoni are câți electroni?',a+b,'electroni','Neutru: număr egal de protoni și electroni.');
 N('Un ion are '+(a+b)+' protoni și '+(a+b+j+1)+' electroni. Sarcina în e?',-(j+1),'e','Număr protoni minus număr electroni.');
 N('Un corp neutru cedează '+(seed+2)+' electroni. Sarcina în e?',seed+2,'e','Pierderea electronilor produce sarcină pozitivă.');
 N('Un corp are sarcina −'+(seed+4)+'e și pierde '+b+' electroni. Sarcina finală în e?',-(seed+4)+b,'e','Fiecare electron pierdut mărește sarcina cu +e.');
 N('Transformă '+(100+15*seed)+' mA în SI.',(100+15*seed)/1000,'A','Împărțim miliamperii la 1000.');
 N('Transformă '+(500+100*seed)+' mV în V.',(500+100*seed)/1000,'V','Împărțim milivolții la 1000.');
 N('Două ramuri au '+(100+10*seed)+' mA și '+(50+10*i)+' mA. Curentul total în SI?',(150+10*seed+10*i)/1000,'A','Suma curenților ramurilor în A.');
 N('În serie sunt '+(a+2)+' becuri. Unul întrerupe circuitul. Câte rămân aprinse?',0,'becuri','Calea unică este întreruptă.');
 N('În paralel sunt '+(a+b+1)+' becuri, fiecare cu ramura sa. '+b+' ramuri se întrerup. Presupunem că sursa funcționează. Câte becuri rămân aprinse?',a+1,'becuri','Scădem numărul de ramuri întrerupte din total.');
 C('Ampermetrul se conectează pentru măsurarea curentului printr-un bec:',['în serie cu becul','în paralel cu becul','direct la bornele sursei'],0,'Ampermetrul este în serie, pentru a măsura curentul prin bec.');
 C('Ce faci dacă observi un conductor deteriorat?',['păstrez distanța și anunț un adult','îl mut cu mâna','îl acopăr și îl repar'],0,'Nu intervenim asupra conductorului. În urgență se apelează 112.');
 C('În timpul furtunii în aer liber, comportamentul sigur este:',['caut imediat o clădire solidă sau vehicul complet închis','mă întind la sol','mă adăpostesc sub copac izolat'],0,'Căutăm adăpost sigur; nu ne întindem la sol și evităm arborii izolați.');
 break;
 case 6:
 C('Care corp este sursă de lumină proprie în domeniul vizibil?',['un LED aprins','Luna','o carte luminată'],0,'LED-ul aprins emite lumină proprie.');
 C('Materialul '+['sticlă curată','carton gros','sticlă mată','folie transparentă'][j]+' se clasifică, în condiții obișnuite, ca:',['transparent','opac','translucid'],[0,1,2,0][j],'Clasificăm după transmiterea luminii și claritatea imaginii.');
 C('Într-un mediu transparent, omogen și izotrop, lumina se propagă:',['rectiliniu','obligatoriu circular','în zigzag'],0,'Raza este modelată printr-o linie dreaptă.');
 C('Un fascicul ale cărui raze se întâlnesc se numește:',['convergent','divergent','paralel'],0,'Razele converg spre un punct.');
 C('În spatele unui corp opac iluminat de o sursă întinsă, penumbra este zona în care:',['ajunge lumină directă numai dintr-o parte a sursei','nu ajunge deloc lumină directă','ajunge lumină directă din întreaga sursă'],0,'Penumbra primește lumină numai de la o parte a sursei.');
 C('Într-o oglindă plană imaginea este:',['virtuală și de aceeași mărime','reală și mai mică întotdeauna','răsturnată'],0,'Imaginea este simetrică obiectului și nu poate fi proiectată direct pe ecran.');
 N('Transformă viteza aproximativă a luminii 300 000 km/s în SI.',300000000,'m/s','Înmulțim cu 1000.');
 N('Cu c = 300 000 km/s, distanța parcursă în vid în '+a+' s?',300000*a,'km','d = c·t.');
 N('Cu c = 300 000 km/s, timpul pentru '+(30000*seed)+' km în vid?',seed/10,'s','t = d/c.');
 N('Un emițător trimite un impuls luminos în vid spre o oglindă aflată la '+(150000*b)+' km de emițător. După reflexie, impulsul revine la emițător. Timp total dus–întors, cu c = 300 000 km/s?',b,'s','Drumul dus-întors este dublu.');
 N('Sursă punctiformă, obiect și ecran paralele: distanța sursă–obiect x₁ = '+(10*b)+' cm, distanța obiect–ecran x₂ = '+(20*b)+' cm, înălțimea obiectului h = '+a+' cm. Înălțimea umbrei?',3*a,'cm','H = h·(x₁+x₂)/x₁.');
 N('În modelul punctiform, obiectul are h = '+a+' cm și umbra H = '+(a*b)+' cm. Factorul de mărire?',b,'','H/h este raport adimensional.');
 N('Rază incidentă pe oglindă cu i = '+(10+2*seed)+'°. Unghiul de reflexie?',10+2*seed,'°','i = r, ambele față de normală.');
 N('Raza face '+(15+5*i)+'° cu suprafața oglinzii. Unghiul de incidență?',75-5*i,'°','Normala este perpendiculară pe suprafață.');
 N('Un obiect se află la '+(10+seed)+' cm de oglinda plană. Distanța obiect–imagine în SI?',2*(10+seed)/100,'m','Distanța este de două ori distanța obiect–oglindă.');
 N('Într-o secvență cu '+(a+2)+' imagini succesive realizate la intervale de '+b+' min, durata dintre prima și ultima fotografie în SI?',(a+1)*b*60,'s','Între N imagini sunt N−1 intervale.');
 C('La incidență oblică cu transmitere, din aer în apă raza refractată:',['se apropie de normală','se depărtează de normală','se întoarce obligatoriu în aer'],0,'Indicele de refracție al apei este mai mare decât al aerului.');
 C('Pentru a studia lumina Soarelui fără a-și pune vederea în pericol, un elev trebuie să:',['folosească simulări sau observare indirectă supravegheată','privească Soarele cu ochelari de soare obișnuiți','privească prin binoclu nefiltrat'],0,'Nu se privește direct Soarele în activitatea elevului.');
 break;
 case 7:
 C('Unitatea SI a lungimii este:',['m','km','cm'],0,'Metrul este unitatea fundamentală.');
 C('Unitatea SI a vitezei este:',['m/s','km/h','m'],0,'Viteza este distanță raportată la timp.');
 C('Viteza medie se calculează cu:',['d/Δt','d·Δt','Δt/d'],0,'Drumul total se împarte la durata totală.');
 C('Durata unei mișcări cu v medie nenulă se calculează cu:',['d/v','v/d','v·d'],0,'Izolăm durata din v=d/Δt.');
 C('Distanța în MRU se calculează cu:',['v·Δt','Δt/v','v/Δt'],0,'Distanța este viteza înmulțită cu durata.');
 C('Un mobil este în repaus față de reper dacă:',['poziția față de reper nu se schimbă','viteza este mereu nenulă','reperul nu există'],0,'Mișcarea sau repausul se definesc în raport cu reperul.');
 N('Transformă '+ro(3.6*a)+' km/h în m/s.',a,'m/s','Împărțim la 3,6.');
 N('Transformă '+ro(seed/10)+' km în m.',seed*100,'m','Înmulțim cu 1000.');
 N('Transformă '+b+' min și '+(10+5*i)+' s în secunde.',60*b+10+5*i,'s','60 s pentru fiecare minut.');
 N('Transformă '+(20+seed)+' cm în m.',(20+seed)/100,'m','Împărțim la 100.');
 N('Un mobil pleacă de la x = '+(10+seed)+' m și ajunge la x = '+(10+seed+a*b)+' m, fără întoarceri. Distanța?',a*b,'m','Poziția finală minus cea inițială.');
 N('Un cronometru arată '+(10+a)+' s la pornire și '+(10+a+30*b)+' s la oprire. Durata?',30*b,'s','Timp final minus timp inițial.');
 N('Problemă 1: un biciclist parcurge '+ro(a*b/10)+' km. Exprimă drumul în SI.',a*b*100,'m','km ×1000 = m.');
 N('Problemă 1: durata este '+Math.floor(100*b/60)+' min și '+(100*b%60)+' s. Durata totală în SI?',100*b,'s','Transformăm minutele în secunde și adunăm secundele.');
 N('Problemă 1: drumul este '+ro(a*b/10)+' km, durata '+Math.floor(100*b/60)+' min și '+(100*b%60)+' s. Calculează viteza medie în SI.',a,'m/s','Drum/durată.');
 N('Problemă 2: un mobil are viteza de '+a+' m/s și merge '+(20*b)+' s în MRU. Distanța?',20*a*b,'m','d = v·Δt.');
 N('Problemă 3: un mobil străbate '+(50*a*b)+' m cu viteza medie '+b+' m/s. Durata?',50*a,'s','Δt = d/v.');
 N('Un mobil merge, fără întoarceri, de la gradația '+(20+seed+a*b)+' m la gradația '+(20+seed)+' m în '+b+' s. Viteza medie?',a,'m/s','Scădem gradația mai mică din cea mai mare; împărțim distanța la durată.');
 break;
 case 8: {
 // Subiect I: câte un concept din fiecare capitol.
 C('În exemplul „'+['vas din cupru','cub din lemn','bilă din sticlă','riglă din plastic','sârmă din aluminiu','lingură din oțel','cană din ceramică','monedă din argint'][i]+'”, ce descrie materialul?',['substanța','corpul fizic','unitatea de măsură'],0,'Substanța este materialul care alcătuiește corpul.');
 C('Pentru a afla durata unei oscilații complete a unui pendul, măsurăm durata pentru '+(5+j)+' oscilații. Cum aflăm perioada?',['împărțim durata totală la numărul de oscilații','înmulțim durata cu numărul de oscilații','scădem numărul de oscilații din durată'],0,'T = Δt/N.');
 C('Un pasager stă pe scaun într-un autobuz care se deplasează. Față de scaun, pasagerul este:',['în repaus','în mișcare','fără sistem de referință'],0,'Poziția față de scaun nu se schimbă.');
 C('Care este mecanismul dominant în situația: '+['o lingură metalică se încălzește în supă','aerul cald se ridică','energia solară traversează vidul','apa circulă într-un vas încălzit'][j]+'?',['conducție','convecție','radiație'],[0,1,2,1][j],'Conducție prin material, convecție prin mișcarea fluidului, radiație inclusiv prin vid.');
 C('Un circuit de joasă tensiune conține '+b+' becuri în serie. Un bec este scos din montaj, fără a închide locul rămas liber. Ce se întâmplă?',['toate se sting','celelalte rămân aprinse','se aprinde un bec suplimentar'],0,'În serie calea unică este întreruptă.');
 C('O rază trece oblic din aer în apă și se refractă. Unghiul de refracție față de normală este:',['mai mic decât unghiul de incidență','mai mare decât unghiul de incidență','egal obligatoriu cu 90°'],0,'Raza se apropie de normală la trecerea spre un indice mai mare.');
 // Subiect II: transformări și aplicații directe ale celor șase capitole.
 N('O piesă are masa '+(125+25*seed)+' g. Exprimă masa în SI.',(125+25*seed)/1000,'kg','Împărțim masa în grame la 1000.');
 N('O riglă indică '+a+' cm la capătul stâng al piesei și '+(a+12+seed)+' cm la capătul drept. Lungimea în SI?',(12+seed)/100,'m','Scădem gradațiile și împărțim centimetrii la 100.');
 N('Un elev parcurge '+(30*a*b)+' m în '+(30*b)+' s. Calculează viteza medie în SI.',a,'m/s','v = d/Δt.');
 N('Apa se încălzește de la '+(5+i)+' °C la '+(25+i+2*j)+' °C. Cu cât crește temperatura?',20+2*j,'K','Diferența în K are aceeași valoare numerică precum diferența în °C.');
 N('Ampermetrul indică '+(75+25*seed)+' mA. Exprimă intensitatea în SI.',(75+25*seed)/1000,'A','1 mA = 0,001 A.');
 N('Unghiul dintre raza incidentă și normala la oglindă este '+(10+2*seed)+'°. Calculează unghiul de reflexie.',10+2*seed,'°','i = r, ambele măsurate față de normală.');
 // Subiect III: aplicații independente, câte una din fiecare capitol.
 N('O observație începe cu o etapă de '+b+' min, urmată de '+(15+5*i)+' s. Durata totală în SI?',60*b+15+5*i,'s','1 min = 60 s; adunăm duratele.');
 N('Un corp insolubil, complet scufundat, ridică apa de la '+(40+seed)+' mL la '+(40+seed+8*b)+' mL. Calculează volumul în SI.',8*b/1e6,'m³','Scădem cele două citiri; 1 mL = 0,000001 m³.');
 N('Masa unei probe este '+(200*a*b)+' g, iar volumul '+(100*b)+' cm³. Calculează densitatea în SI.',2000*a,'kg/m³','ρ = m/V; transformăm masa în kg și volumul în m³.');
 N('Două mase egale de apă, inițial la '+(10+2*i)+' °C și '+(40+2*j)+' °C, ajung la echilibru fără pierderi de căldură și fără schimbare de stare. Temperatura finală?',25+i+j,'°C','Pentru mase egale din aceeași substanță, temperatura finală este media aritmetică.');
 N('Într-un circuit ideal, '+b+' ramuri paralele identice au fiecare un curent de '+(40+10*i)+' mA. Calculează intensitatea totală în SI.',b*(40+10*i)/1000,'A','Intensitatea totală este suma curenților de ramură; împărțim mA la 1000.');
 N('Un corp de '+a+' cm înălțime se află la '+(10*b)+' cm de o sursă punctiformă; ecranul paralel se află la '+(30*b)+' cm de sursă. Calculează înălțimea umbrei în SI.',3*a/100,'m','H/h = D/x = 3; convertim centimetrii în metri.');
 break;}

 }
 if(items.length!==18)throw Error('Număr de itemi incorect');
 return {test,n,className:cl,title:titles[test-1],items:items.map((it,k)=>({...it,id:k+1,points:5}))};
}
// Utilizăm spațiile numai pentru grupuri de mii corecte; virgula și punctul sunt zecimale.
const unitNorm=x=>String(x).trim().replace(/\s+/g,'').replace(/µ/g,'μ').replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/\u2212/g,'-');
function parseNumber(raw,unit){
 let s=String(raw).trim().replace(/\u2212/g,'-').replace(/[\u00a0\u202f]/g,' ');
 if(!s)return null;
 const matches=s.match(/^([+-]?(?:(?:\d{1,3}(?: \d{3})+|\d+)(?:[,.]\d+)?|[,.]\d+))(?:(?:\s*([eE])\s*([+-]?\d+))|(?:\s*(?:×|·|\*)\s*10(?:\^([+-]?\d+)|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)))|(?:\^([+-]?\d+)|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)))?\s*(.*)$/);
 if(!matches)return null;
 let [,mant,e,ep,exp,sup,stand,ssup,tail]=matches;
 if((stand||ssup)&&mant.replace(/ /g,'')!=='10')return null;
 const sups='⁰¹²³⁴⁵⁶⁷⁸⁹',decode=t=>t.replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>c==='⁺'?'+':c==='⁻'?'-':String(sups.indexOf(c)));
 if(tail&&unitNorm(tail)!==unitNorm(unit))return null;
 const bare=Number(mant.replace(/ /g,'').replace(',','.')),power=Number(ep||exp||(sup?decode(sup):'')||stand||(ssup?decode(ssup):'')||0);
 if(!Number.isFinite(bare)||!Number.isInteger(power)||Math.abs(power)>308)return null;
 let value=(stand||ssup?1:bare)*10**power;
 if(!Number.isFinite(value)||(bare!==0&&value===0))return null;
 return value;
}
function isCorrect(item,raw){
 if(item.kind==='choice')return /^[0-9]+$/.test(String(raw))&&Number(raw)===item.answer;
 const v=parseNumber(raw,item.unit);if(v===null)return false;if(item.answer===0)return v===0;if(v===0)return false;
 return Math.abs(v-item.answer)<=Math.max(1e-12,Math.abs(item.answer)*1e-10);
}
function displayAnswer(item){return item.kind==='choice'?item.options[item.answer]:ro(item.answer)+(item.unit?' '+item.unit:'');}
function grade(variant,answers){const rows=variant.items.map((item,k)=>({item,raw:String(answers[k]??''),correct:isCorrect(item,answers[k]??''),points:isCorrect(item,answers[k]??'')?5:0}));return {rows,score:10+rows.reduce((s,r)=>s+r.points,0)};}
return Object.freeze({titles:Object.freeze(titles),validCatalog,cleanClass,generate,parseNumber,isCorrect,displayAnswer,grade});
});
