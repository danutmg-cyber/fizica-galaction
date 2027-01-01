/* Laborator VI – variante deterministe, date simulate. Nu reprezintă măsurători reale. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.LabVI=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const specs=[
 ['lungime','Măsurarea lungimii și prelucrarea măsurărilor','2-unitati-de-masura',6,'Rigla gradată','Măsoară repetat corpul, citind ambele capete.','Rigla; corp dreptunghiular','Privește perpendicular gradațiile. Nu forța instrumente deteriorate.'],
 ['arie','Măsurarea ariei cu hârtie milimetrică','2-unitati-de-masura',2,'Grilă de pătrate','Numără pătratele acoperite complet de contur.','Hârtie gradată; siluetă plană','Așază conturul pe grilă, fără suprapunerea foilor.'],
 ['volum','Determinarea volumului prin dezlocuire','2-unitati-de-masura',3,'Cilindru gradat','Citește nivelul înainte și după scufundarea completă.','Cilindru gradat; apă; corp insolubil','Citește meniscul la nivelul ochilor; nu utiliza recipiente fisurate.'],
 ['perioada','Măsurarea duratei și perioadei unui pendul','2-unitati-de-masura',4,'Cronometru și pendul','Cronometrează un număr de oscilații complete.','Cronometru; pendul','În montajul real, pendulul trebuie fixat stabil și lăsat să oscileze cu amplitudine mică.'],
 ['viteza','Determinarea vitezei medii a unui mobil','3-fenomene-mecanice',4,'Pistă gradată și cronometru','Parcurge tronsoane și citește distanța și durata.','Pistă; cărucior; cronometru','Pista virtuală este orizontală. În realitate eliberează traseul înainte de măsurare.'],
 ['densitate','Determinarea densității unui corp solid','3-fenomene-mecanice',10,'Balanță și cilindru gradat','Cântărește trei probe din același material și măsoară volumul.','Balanță; cilindru gradat; corpuri','Probele sunt compacte, insolubile și complet scufundate fără a atinge pereții.'],
 ['elastic','Forța elastică și alungirea resortului','3-fenomene-mecanice',13,'Resort, riglă și dinamometru','Aplică sarcini mici și citește alungirea și forța.','Resort; dinamometru; mase; riglă','Nu depăși domeniul elastic; experimentul este virtual.'],
 ['termic','Contactul și echilibrul termic','4-fenomene-termice',1,'Două termometre','Citește temperaturile celor două corpuri la momente succesive.','Două termometre; două vase','Nu utiliza apă fierbinte nesupravegheat. Aici transferul de energie este simulat.'],
 ['topire','Topirea gheții și graficul temperaturii','4-fenomene-termice',5,'Termometru și cronometru','Citește temperatura în patru momente și identifică platoul topirii.','Termometru; cronometru; amestec gheață–apă','Modelul este virtual, fără încălzire reală. Considerăm apă pură la presiune constantă.'],
 ['busola','Orientarea acului magnetic al busolei','5-fenomene-electrice-si-magnetice',2,'Busolă gradată','Rotește carcasa fără a modifica direcția câmpului magnetic.','Busolă; masă fără obiecte magnetice','Ține departe magneții puternici și obiectele din fier.'],
 ['conductor','Conductoare și izolatoare electrice','5-fenomene-electrice-si-magnetice',7,'Circuit cu sursă de joasă tensiune','Testează virtual trei materiale într-un montaj închis.','Baterie; bec; ampermetru; probe','Nu testa la priză sau pe corpul uman. Nu scurtcircuita sursa.'],
 ['serie','Becuri în serie și în paralel','5-fenomene-electrice-si-magnetice',9,'Circuit cu becuri și ampermetru','Compară căile curentului când un bec este întrerupt.','Baterie; becuri identice; conductoare; ampermetru','Montaj exclusiv virtual, sursă potrivită, fără scurtcircuite.'],
 ['umbra','Determinarea dimensiunii umbrei','6-fenomene-optice',3,'Sursă punctiformă, ecran și riglă','Schimbă distanța sursă–obiect și măsoară umbra proiectată.','Sursă LED; corp opac; ecran gradat','Nu privi direct sursa și nu utiliza fascicule laser.'],
 ['optica','Reflexia și refracția luminii','6-fenomene-optice',5,'Disc gradat, oglindă și apă','Modifică incidența și citește unghiurile față de normală.','Disc gradat; oglindă; mediu transparent','Model virtual; nu folosi laser sau lumină solară concentrată.']
];
const ro=x=>String(Number(x.toFixed(8))).replace('.',',');
const round=(x,p=2)=>Number(x.toFixed(p));
const read=(label,unit,value)=>({label,unit,value});
const calc=(q,unit,value,explain)=>({q,unit,value,explain});
const mc=(q,options,answer,explain)=>({q,options,answer,explain});
const materials=['Cupru','Aluminiu','Fier','Grafit','Plastic uscat','Sticlă uscată','Lemn uscat','Ceramică uscată'];
const classNorm=x=>String(x).trim().replace(/\s+/g,' ').toLocaleUpperCase('ro-RO');
const validCatalog=x=>/^[1-9]\d?$/.test(String(x).trim())&&Number(x)>=1&&Number(x)<=32;
function generate(id,n,cl='VI A'){
 if(!Number.isInteger(id)||id<1||id>specs.length||!validCatalog(n)||!classNorm(cl))throw RangeError('Set invalid');
 n=Number(n);cl=classNorm(cl);let shift=0;for(const c of cl)shift=(31*shift+c.codePointAt(0))%32;
 const seed=(n-1+shift)%32+1,i=(seed-1)%8,j=Math.floor((seed-1)/8),a=i+2,b=j+2;
 const [mode,title,chapter,lesson,instrument,goal,equipment,safety]=specs[id-1];
 let trials=[],calculations=[],concepts=[],formula='',setupLabel='',range={min:0,max:10,step:1},prediction;
 function tr(setup,instruction,readings,extra={}){trials.push({setup,instruction,readings,...extra})}
 const c=(q,u,v,e)=>calculations.push(calc(q,u,v,e)),m=(q,opts,k,e)=>concepts.push(mc(q,opts,k,e));
 switch(mode){
 case 'lungime':{
  setupLabel='Poziția capătului stâng (mm)';range={min:0,max:50,step:1};const L=74+seed,starts=[5+i,20+j,35+i],delta=[-1,0,1];
  starts.forEach((start,k)=>tr(start,'Așază capătul stâng la '+start+' mm. Citește ambele capete.',[read('Capăt stâng','mm',start),read('Capăt drept','mm',start+L+delta[k])],{length:L+delta[k]}));
  formula='L = x₂ − x₁; media = (L₁ + L₂ + L₃)/3; δ medie = suma abaterilor absolute / 3.';
  trials.forEach((t,k)=>c('Lungimea la măsurarea '+(k+1),'mm',t.length,'Scădem gradația de la capătul stâng.'));
  c('Lungimea medie','mm',L,'Media aritmetică a celor trei lungimi.');c('Eroarea absolută medie față de media seriei, la două zecimale','mm',.67,'(1+0+1)/3 ≈ 0,67 mm; aceasta estimează dispersia, nu toate erorile.');
  prediction=mc('Dacă obiectul nu începe la zero, ce faci?',['Scad cele două gradații','Citesc numai capătul drept'],0,'Diferența citirilor reprezintă lungimea.');
  m('De ce repetăm măsurarea?',['Pentru a observa dispersia și calcula media','Pentru a schimba corpul'],0,'Repetarea arată variația citirilor.');
  m('Citirea oblică poate provoca:',['paralaxă','creșterea reală a corpului'],0,'Poziția ochiului poate schimba citirea.');
  break;}
 case 'arie':{
  setupLabel='Latura pătratului grilei (cm)';range={min:1,max:3,step:1};
  [1,2,1+j%2].forEach((side,k)=>{let w=4+i+k,h=3+j,cut=1+(i+j+k)%2;tr(side,'Utilizează grila cu latura '+side+' cm. Numără pătratele întregi colorate.',[read('Număr de pătrate','pătrate',w*h-cut*cut)],{w,h,cut,side});});
  formula='A = N · l² (pătrate întregi, fără fracțiuni în acest model).';
  trials.forEach((t,k)=>c('Aria figurii '+(k+1),'cm²',t.readings[0].value*t.side*t.side,'Înmulțim numărul pătratelor cu aria unuia.'));
  c('Aria figurii 2 în SI','m²',trials[1].readings[0].value*4/10000,'1 cm² = 0,0001 m².');
  prediction=mc('Dacă latura pătratului este 2 cm, aria lui este:',['2 cm²','4 cm²'],1,'Aria pătratului este l².');
  m('Pentru un contur neregulat care taie pătrate, în realitate:',['estimăm și fracțiunile','ignorăm toate pătratele parțiale obligatoriu'],0,'Estimarea include fracțiunile.');
  m('Unitatea SI de arie este:',['m²','m³'],0,'Suprafața este bidimensională.');
  break;}
 case 'volum':{
  setupLabel='Nivelul inițial al apei (mL)';range={min:20,max:80,step:2};
  let vol=12+2*seed;[20+2*i,34+2*j,44+2*i].forEach((initial,k)=>tr(initial,'Reglează apa la '+initial+' mL și introdu corpul complet.',[read('Nivel inițial','mL',initial),read('Nivel final','mL',initial+vol)],{initial,vol}));
  formula='V = V₂ − V₁; 1 mL = 1 cm³ = 0,000001 m³.';
  trials.forEach((t,k)=>c('Volumul la măsurarea '+(k+1),'cm³',vol,'Diferența indicațiilor cilindrului.'));
  c('Volumul mediu în SI','m³',vol/1e6,'Media este aceeași în simulare; convertim cm³ în m³.');
  prediction=mc('Când introducem un corp complet scufundat, nivelul:',['crește','scade'],0,'Corpul deplasează un volum egal cu volumul său.');
  m('Citim meniscul apei:',['la nivelul ochilor, la partea inferioară','oblic de sus'],0,'Citirea la nivel reduce paralaxa.');
  m('Dacă volumul inițial diferă, dar corpul este același, diferența V₂−V₁:',['rămâne aceeași','depinde obligatoriu de nivelul inițial'],0,'Volumul corpului nu se schimbă în acest model.');
  break;}
 case 'perioada':{
  setupLabel='Număr de oscilații';range={min:4,max:15,step:1};let T=(12+seed)/10;
  [5+i%3,8+j,12+i%4].forEach(N=>tr(N,'Reglează numărul la '+N+' oscilații complete. Pornește și citește cronometrul.',[read('Oscilații complete','oscilații',N),read('Durată totală','s',round(N*T,1))],{N,T}));
  formula='T = Δt / N; comparăm rezultatele pentru oscilații complete.';
  trials.forEach((t,k)=>c('Perioada la măsurarea '+(k+1),'s',T,'Raportul durată / număr de oscilații.'));
  c('Perioada medie','s',T,'Media celor trei valori egale în modelul ideal.');
  prediction=mc('O oscilație completă este:',['dus și întors la aceeași stare de mișcare','numai deplasarea până la extrema opusă'],0,'O oscilație completă include revenirea.');
  m('Dacă numărăm mai multe oscilații, măsurăm o durată:',['mai mare','mai mică'],0,'La perioadă constantă, durata crește cu numărul.');
  m('Perioada este măsurată în SI în:',['s','Hz'],0,'Perioada este o durată.');
  break;}
 case 'viteza':{
  setupLabel='Distanța traseului (cm)';range={min:20,max:120,step:5};const speed=10+2*i+10*j;
  [40+5*i,65+5*j,90+5*i%30].forEach(d=>{let time=round(d/speed,2);tr(d,'Alege traseul de '+d+' cm. Pornește căruciorul și citește timpul la oprire.',[read('Distanță','cm',d),read('Durată simulată','s',time)],{d,time,speed})});
  formula='v = d/Δt, cu d în m; rotunjește viteza la două zecimale. Viteza pe traseul total = suma distanțelor / suma duratelor.';
  trials.forEach((t,k)=>c('Viteza la măsurarea '+(k+1)+', 2 zecimale','m/s',round(t.d/100/t.time,2),'Transformăm cm în m și împărțim la durata citită.'));
  c('Viteza medie pe traseul total, 2 zecimale','m/s',round(trials.reduce((s,t)=>s+t.d,0)/100/trials.reduce((s,t)=>s+t.time,0),2),'Drum total / durată totală, fără medierea simplă a vitezelor.');
  prediction=mc('La viteză constantă, dacă distanța crește, durata:',['crește','scade'],0,'d = v·Δt.');
  m('În MRU, graficul poziție–timp este:',['o dreaptă','un cerc'],0,'Poziția variază liniar cu timpul.');
  m('Unitatea SI pentru viteză este:',['m/s','km/h'],0,'Metru pe secundă.');
  break;}
 case 'densitate':{
  setupLabel='Numărul probei';range={min:1,max:3,step:1};let rho=(12+seed)/10;
  [20,30,40].forEach((v,k)=>{const initial=24+4*j+2*k,mass=round(rho*v,0);tr(k+1,'Alege proba '+(k+1)+'. Cântărește și scufundă complet.',[read('Masă','g',mass),read('Nivel inițial','mL',initial),read('Nivel final','mL',initial+v)],{initial,vol:v,mass});});
  formula='V = V₂ − V₁; ρ = m/V; 1 g/cm³ = 1000 kg/m³.';
  trials.forEach((t,k)=>c('Densitatea probei '+(k+1),'g/cm³',t.mass/t.vol,'Împărțim masa în g la volumul în cm³.'));
  c('Densitatea medie în SI','kg/m³',rho*1000,'Densitatea materialului în g/cm³ × 1000.');
  prediction=mc('Pentru trei corpuri omogene din același material, densitatea:',['este aceeași în condiții identice','crește cu volumul în mod obligatoriu'],0,'Densitatea caracterizează materialul.');
  m('Dacă masa se dublează la același material, volumul:',['se dublează','se înjumătățește'],0,'m = ρV.');
  m('Balanța măsoară:',['masa','greutatea în N'],0,'Masa se măsoară în kg sau g.');
  break;}
 case 'elastic':{
  setupLabel='Masa suspendată (g)';range={min:50,max:400,step:50};let stepMm=2+i,offset=5*j;
  [50+50*j,100+50*j,200+50*j].forEach(mass=>{let force=mass/100,elong=mass/50*stepMm;tr(mass,'Aplică masa de '+mass+' g. Citește forța și lungimea resortului.',[read('Forță','N',force),read('Lungime inițială','mm',60+offset),read('Lungime cu sarcină','mm',60+offset+elong)],{mass,force,elong,L0:60+offset});});
  formula='Δl = l − l₀; Fₑ = k·Δl. Δl în m, k în N/m; rotunjește k la două zecimale.';
  trials.forEach((t,k)=>c('Alungirea la măsurarea '+(k+1),'mm',t.elong,'Diferența lungimilor.'));
  c('Constanta elastică din măsurarea 3, 2 zecimale','N/m',round(trials[2].force/(trials[2].elong/1000),2),'k = F/Δl, transformăm mm în m.');
  prediction=mc('În domeniul elastic, la forță mai mare alungirea:',['crește','scade'],0,'Fₑ este proporțională cu alungirea.');
  m('Dinamometrul măsoară:',['forța în N','masa în kg'],0,'Unitatea SI a forței este newtonul.');
  m('După eliminarea sarcinii în domeniul elastic, resortul:',['revine la lungimea inițială','rămâne permanent alungit obligatoriu'],0,'Deformarea elastică este reversibilă.');
  break;}
 case 'termic':{
  setupLabel='Moment de citire (min)';range={min:0,max:6,step:1};let eq=25+i+j,diff=8+2*j;
  [0,2,6].forEach(time=>{let d=time===0?diff:time===2?diff/2:0;tr(time,'Alege momentul '+time+' min. Citește ambele termometre.',[read('Temperatură corp inițial cald','°C',eq+d),read('Temperatură corp inițial rece','°C',eq-d)],{time,hot:eq+d,cold:eq-d,eq});});
  formula='Δt = t cald − t rece. În model: mase egale, aceeași substanță, pierderi neglijabile.';
  trials.forEach((t,k)=>c('Diferența temperaturilor la momentul '+t.time+' min','K',t.hot-t.cold,'Diferența în K are valoarea numerică a diferenței în °C.'));
  c('Temperatura de echilibru','°C',eq,'Ambele termometre indică aceeași temperatură la echilibru.');
  prediction=mc('Energia se transferă spontan:',['de la cald la rece','de la rece la cald'],0,'Transferul termic are loc către corpul mai rece.');
  m('La echilibru termic, temperaturile:',['sunt egale','au diferență maximă'],0,'Temperaturile devin egale.');
  m('Media temperaturilor inițiale este justificată aici pentru că:',['masele sunt egale, aceeași substanță, fără pierderi apreciabile','toate amestecurile au media aritmetică obligatoriu'],0,'Ipotezele sunt esențiale.');
  break;}
 case 'topire':{
  setupLabel='Moment de citire (min)';range={min:0,max:18,step:1};let start=2+j,end=start+3+i,temp=-4-j;
  [0,start,end,end+3].forEach(time=>{let T=time===0?temp:time<=end?0:6+j;tr(time,'Alege momentul '+time+' min și citește temperatura.',[read('Temperatură','°C',T)],{time,T,start,end,temp,phase:time===0?'solid':time===start?'începutul topirii':time===end?'sfârșitul topirii':'lichid'})});
  formula='Durata platoului = t final − t inițial. La topirea apei pure la presiune normală, temperatura rămâne aproximativ 0 °C.';
  c('Durata topirii în SI','s',(end-start)*60,'Diferența momentelor început/sfârșit ×60.');
  c('Temperatura de topire','°C',0,'Citirile de la începutul și sfârșitul platoului sunt egale.');
  c('Creșterea de temperatură înainte de topire','K',-temp,'0 °C minus temperatura inițială negativă.');
  prediction=mc('În timpul topirii substanței pure la presiune constantă, temperatura:',['rămâne constantă','crește obligatoriu'],0,'Energia primită schimbă starea.');
  m('Topirea înseamnă trecerea:',['solid → lichid','lichid → gaz'],0,'Gheața devine apă lichidă.');
  m('La platou, faptul că temperatura nu crește înseamnă:',['energia este folosită pentru schimbarea stării','nu se mai transferă energie deloc'],0,'Energia poate fi transferată fără creșterea temperaturii în timpul schimbării stării.');
  break;}
 case 'busola':{
  setupLabel='Rotirea carcasei în sens orar (°)';range={min:0,max:350,step:10};
  [10*i,90+10*j,180+10*i].forEach(turn=>{let bearing=(360-turn)%360;tr(turn,'Rotește carcasa în sens orar cu '+turn+'°. Citește gradația aflată sub vârful N al acului.',[read('Gradația sub vârful N','°',bearing)],{turn,bearing});});
  formula='Gradația citită sub vârful N = (360° − rotirea carcasei) modulo 360°. În model câmpul rămâne fix.';
  trials.forEach((t,k)=>c('Corecția orară necesară pentru a readuce carcasa în poziția 0, măsurarea '+(k+1),'°',t.bearing,'Continuăm rotirea orară până la o tură completă; dacă este deja aliniată, corecția este 0.'));
  prediction=mc('Când rotim carcasa unei busole libere:',['acul rămâne aliniat câmpului local','acul se rotește solidar cu carcasa'],0,'Carcasa nu antrenează acul liber.');
  m('Acul busolei este:',['un magnet care se poate roti','un conductor care indică timpul'],0,'Busola conține un ac magnetizat.');
  m('În apropierea unui magnet, indicația poate:',['fi perturbată','fi garantat identică'],0,'Câmpul local include influența magnetului.');
  break;}
 case 'conductor':{
  setupLabel='Proba';range={min:0,max:7,step:1,options:materials};
  let indices=[i%4,4+j,j%2?4+(j+1+i%3)%4:(i%4+1)%4],base=20+2*seed;
  indices.forEach((index,k)=>{let I=index<4?base+5*k:0;tr(index,'Alege proba: '+materials[index]+'. Închide circuitul virtual.',[read('Indicație ampermetru','mA',I),read('Bec aprins (1 = da; 0 = nu)','',I?1:0)],{material:materials[index],I,index});});
  formula='În modelul de joasă tensiune, I > 0 indică o cale conductoare; I = 0 indică o probă izolatoare. 1 mA = 0,001 A.';
  trials.forEach((t,k)=>c('Intensitatea la proba '+(k+1)+' în SI','A',t.I/1000,'Împărțim mA la 1000.'));
  c('Numărul probelor cu bec aprins','probe',trials.filter(t=>t.I>0).length,'Numărăm probele care conduc în model.');
  prediction=mc('Un conductor într-un circuit complet:',['permite curentului să treacă','împiedică orice curent'],0,'Conductorul oferă o cale pentru curent.');
  m('De ce nu testăm la priză?',['Risc de electrocutare','Pentru că tensiunea este mereu zero'],0,'Instalațiile de rețea sunt periculoase.');
  m('În acest model, grafitul:',['poate conduce','este obligatoriu izolator perfect'],0,'Grafitul poate conduce electric.');
  break;}
 case 'serie':{
  setupLabel='Număr de becuri';range={min:2,max:4,step:1};let count=2+i%3,base=12*(3+seed);
  ['serie intact','paralel intact','paralel cu B₂ întrerupt'].forEach((kind,k)=>{let lit=k===2?count-1:count,I=k===0?base/count:base*lit;tr(count,'Montează '+count+' becuri: '+kind+'. Închide circuitul virtual.',[read('Becuri aprinse','becuri',lit),read('Curent total','mA',I)],{count,kind,lit,I,base});});
  formula='Serie: o cale. Paralel: I total = suma curenților ramurilor. În modelul ideal, fiecare ramură intactă are aceeași intensitate.';
  c('Curentul total în paralel intact, în SI','A',trials[1].I/1000,'Convertim mA în A.');
  c('Curentul printr-o ramură intactă în paralel, în mA','mA',base,'Împărțim curentul total la numărul de ramuri identice.');
  c('Scăderea curentului total la întreruperea B₂, în mA','mA',base,'Diferența curenților totali este curentul ramurii întrerupte.');
  prediction=mc('Dacă se întrerupe unul dintre becurile legate în serie:',['se sting toate','celelalte rămân obligatoriu aprinse'],0,'Calea unică este întreruptă.');
  m('Ampermetrul pentru curentul total se leagă:',['în serie cu sursa','direct în paralel la sursă'],0,'Ampermetrul se introduce în calea curentului.');
  m('În paralel, întreruperea unei ramuri intacte anterior:',['lasă celelalte căi funcționale în model','întrerupe obligatoriu toate ramurile'],0,'Ramurile sunt căi separate.');
  break;}
 case 'umbra':{
  setupLabel='Distanța sursă–obiect (cm)';range={min:20,max:80,step:5};const h=2+2*i,D=100,dist=[20,25,40,50].filter((_,k)=>k!==j);
  dist.forEach(x=>{let H=h*D/x;tr(x,'Așază obiectul la '+x+' cm de sursă. Măsoară umbra pe ecranul gradat.',[read('Înălțime corp','cm',h),read('Înălțime umbră','cm',H)],{h,D,x,H});});
  formula='H/h = D/x, unde D este distanța sursă–ecran (100 cm), x este distanța sursă–obiect. Sursă punctiformă.';
  trials.forEach((t,k)=>c('Factorul de mărire la măsurarea '+(k+1),'',t.H/t.h,'H/h; raport fără unitate.'));
  c('Înălțimea umbrei la măsurarea 1 în SI','m',trials[0].H/100,'Convertim cm în m.');
  prediction=mc('Cu sursa și ecranul fixe, apropierea obiectului de sursă face umbra:',['mai mare','mai mică'],0,'Raportul D/x crește.');
  m('Umbra apare deoarece:',['corpul opac blochează lumina directă','umbra este o substanță'],0,'Propagarea rectilinie și blocarea razelor explică umbra.');
  m('Pentru sursa întinsă poate apărea și:',['penumbră','sunet'],0,'Lumina parțială produce penumbra.');
  break;}
 case 'optica':{
  setupLabel='Unghi de incidență (°)';range={min:0,max:75,step:5};let angles=[15+5*i%30,20+5*j,25+5*i%20];
  ['oglindă','aer → apă','apă → aer'].forEach((kind,k)=>{let angle=angles[k],r=k===0?angle:Math.round(Math.asin((k===1?1/1.33:1.33)*Math.sin(angle*Math.PI/180))*180/Math.PI);tr(angle,'Reglează raza incidentă la '+angle+'°: '+kind+'. Citește ambele unghiuri față de normală.',[read('Unghi de incidență','°',angle),read(k===0?'Unghi reflectat':'Unghi refractat','°',r)],{kind,angle,r});});
  formula='Reflexie: i = r. Refracție: comparăm unghiurile citite față de normală; gradul de precizie este 1° în model.';
  c('Diferența i − r la oglindă','°',0,'Legea reflexiei: i = r.');
  c('Cu cât se apropie raza de normală, aer → apă','°',trials[1].angle-trials[1].r,'Diferența dintre unghiul incident și unghiul refractat.');
  c('Cu cât se depărtează raza de normală, apă → aer','°',trials[2].r-trials[2].angle,'Unghi refractat minus unghi incident.');
  prediction=mc('Unghiurile de incidență se măsoară față de:',['normală','suprafață'],0,'Normala este perpendiculara în punctul de incidență.');
  m('Din aer în apă, la incidență oblică, raza refractată:',['se apropie de normală','se depărtează de normală'],0,'Lumina trece spre mediu cu indice mai mare.');
  m('Reflexia totală presupune:',['trecere spre indice mai mic și incidență peste unghi critic','orice incidență din aer în apă'],0,'Condiții pentru reflexia totală.');
  break;}
 }
 // Alternăm ordinea răspunsurilor; cheia este locală.
 const mix=(q,k)=>{const offset=(seed+k)%q.options.length;return {...q,options:q.options.slice(offset).concat(q.options.slice(0,offset)),answer:(q.answer-offset+q.options.length)%q.options.length}};
 return {id,n,className:cl,seed,mode,title,chapter,lesson,instrument,goal,equipment,safety,setupLabel,range,trials,formula,calculations,prediction:mix(prediction,0),concepts:concepts.map((q,k)=>mix(q,k+1))};
}
function number(raw){let s=String(raw).trim().replace('−','-');if(!/^[+-]?(?:\d+(?:[,.]\d+)?|[,.]\d+)(?:[eE][+-]?\d+)?$/.test(s))return null;const n=Number(s.replace(',','.'));return Number.isFinite(n)&&!(n===0&&Number(s.split(/[eE]/)[0].replace(',','.'))!==0)?n:null}
function correct(raw,value){let n=number(raw);return n!==null&&(value===0?n===0:n!==0&&Math.abs(n-value)<=Math.max(1e-10,Math.abs(value)*1e-9))}
function score(v,measure,calcAnswers,conceptAnswers){const measures=v.trials.flatMap((t,k)=>t.readings.map((r,l)=>({r,raw:measure[k][l],ok:correct(measure[k][l],r.value)})));
 const calcs=v.calculations.map((q,k)=>({q,raw:calcAnswers[k],ok:correct(calcAnswers[k],q.value)})),concepts=v.concepts.map((q,k)=>({q,raw:conceptAnswers[k],ok:conceptAnswers[k]!==''&&Number(conceptAnswers[k])===q.answer}));
 const part=(rows,max)=>max*rows.filter(r=>r.ok).length/rows.length;
 return {measures,calcs,concepts,score:round(10+part(measures,30)+part(calcs,40)+part(concepts,20),1)};
}
return Object.freeze({specs,generate,validCatalog,classNorm,ro,number,correct,score});
});
