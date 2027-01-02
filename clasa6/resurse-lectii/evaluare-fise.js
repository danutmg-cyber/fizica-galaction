/* Evaluare formativă a fișelor: 10 p oficiu + 90 p pe criterii.
   Corectare automată doar pentru rezultate obiective; formulările libere se autoevaluează explicit. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FisaEvaluare=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const points=x=>(x/100).toLocaleString('ro-RO',{maximumFractionDigits:2});
const ro=x=>String(Number(x)).replace('.',',');
const split=(total,n)=>Array.from({length:n},(_,i)=>Math.floor(total/n)+(i<total%n?1:0));
const units=new Set(['','m','s','kg','m³','K','N','cm','A','m²','e','kg/m³','°C','m/s','°','m/s²','%','electroni','cm³','V','becuri','mL','mm','fire','km','min','km/h','N/m','N/kg','K/min','poli N','poli S','poli total','molecule','atomi de H','atomi de O','elemente','probe','miezuri','învelișuri','mA','corpuri','°F']);
const num='[+−-]?[0-9]+(?:[,.][0-9]+)?(?:e[+−-]?[0-9]+)?';
const value=x=>Number(x.replace('−','-').replace(',','.'));
function numericPart(text){
 let s=text.trim().replace(/\.$/,'');const pm=s.match(new RegExp('^\\(('+num+')\\s*±\\s*('+num+')\\)\\s*(.+)$','i'));
 if(pm&&units.has(pm[3]))return [makeNum(pm[1],pm[3],'Valoarea medie'),makeNum(pm[2],pm[3],'Eroarea absolută')];
 const m=s.match(new RegExp('^(?:(total|L\\s*=)\\s*)?('+num+')\\s*(.*)$','i'));if(!m)return null;
 let unit=m[3].trim(),label=m[1]?'Total / valoare cerută':'';
 if(m[1]?.startsWith('L'))label='Lungimea';
 if(unit==='(factor)'){unit='';label='Factorul';}
 else if(unit==='e total'){unit='e';label='Sarcina totală'}
 else if(unit.includes('(')){const x=unit.match(/^(.*?)\s*\(([^)]+)\)$/);if(x){unit=x[1].trim();label=/^(pozitiv|negativ)$/i.test(x[2])?'Sarcina':x[2]}}
 if(!units.has(unit))return null;
 return [makeNum(m[2],unit,label)]
}
function makeNum(raw,unit,label){const n=value(raw);if(!Number.isFinite(n))throw Error('Barem numeric nevalid');return {kind:'number',value:n,unit,label,expected:raw.replace('−','-')+(unit?' '+unit:''),approx:(raw.split(/[,.]/)[1]||'').length>8}}
function parseKey(key){
 const parts=[];let free=[];
 for(const raw of key.split(';')){const text=raw.trim();if(!text)continue;
  // Grafic MRU: abscisa este furnizată în enunț; evaluăm ordonata, nu timpul.
  const g=text.match(new RegExp('^t\\s*=\\s*('+num+')\\s*s:\\s*x\\s*=\\s*('+num+')\\s*m\\.?$'));
  if(g){parts.push(makeNum(g[2],'m','Poziția la t = '+g[1]+' s'));continue}
  const parsed=numericPart(text);if(parsed)parts.push(...parsed);else free.push(text)
 }
 if(free.length)parts.push({kind:'open',label:parts.length?'Explicație / celelalte cerințe':'Răspuns redactat',expected:free.join('; ')});
 return parts.length?parts:[{kind:'open',label:'Răspuns redactat',expected:key}]
}
/* Fiecare șablon cu mai multe cerințe are etichete și criterii explicite.
   Nu se despart mecanic explicațiile care conțin punct și virgulă. */
const labels={
 'cap1:1:3':['Ce modifici?','Ce păstrezi neschimbat?','Ce urmărești?'],
 'cap1:1:4':['Bățul mai lung','Diferența lungimilor'],
 'cap1:1:6':['Forma și volumul gazului','Forma și volumul solidului'],
 'cap1:2:3':['Ce se schimbă?','Se formează o substanță nouă?'],
 'cap1:2:6':['Schimbare observabilă','Categoria fenomenului'],
 'cap1:3:1':['Prima lungime','A doua lungime'],'cap1:3:2':['Lungimea','Masa'],
 'cap1:3:4':['Lungimea primei cutii','Lungimea celei de-a doua cutii','Lungimea totală'],
 'cap1:3:5':['Aria','Volumul'],'cap1:3:6':['Lungime – instrument și simbol SI','Masă – instrument și simbol SI','Durată – instrument și simbol SI','Lungimea caietului'],
 'cap1:4:2':['Ordinea crescătoare','Diferența lungimilor B și A'],'cap1:4:3':['Masa A','Masa B','Masa totală'],
 'cap1:4:4':['Recipientul cu volum mai mare','Diferența volumelor'],'cap1:4:5':['Prima lungime','A doua lungime','Comparație'],
 'cap2:1:4':['Diviziunea în mm','Diviziunea în SI'],'cap2:3:2':['Volumul în cm³','Volumul în SI'],
 'cap2:5:1':['Eroarea în cm','Eroarea în SI'],'cap2:5:5':['Lungimea corectată','Tipul erorii'],'cap2:5:6':['Tipul erorii','Diferența în SI'],
 'cap2:6:2':['Abaterea primei citiri','Abaterea celei de-a doua citiri','Abaterea celei de-a treia citiri'],'cap2:6:4':['Durata medie','Abaterea absolută medie'],'cap2:6:5':['Valoarea medie','Abaterea absolută medie'],'cap2:6:6':['Volumul mediu','Abaterea medie'],
 'cap3:1:1':['Față de scaun','Față de stația de plecare'],'cap3:2:2':['Față de scaun','Față de stația de plecare'],'cap3:2:3':['Diferența coordonatelor','Starea mobilului la citiri'],'cap3:2:6':['Traiectoria față de ax','Traiectoria față de sol'],
 'cap3:3:4':['Distanța totală','Variația coordonatei'],'cap3:5:6':['Poziția la t = 0 s','Poziția la t = 1 s','Poziția la t = 2 s','Poziția la t = 3 s','Forma graficului'],
 'cap3:6:6':['Durata','Tipul mișcării'],'cap3:7:1':['Tendința din cauza inerției','Mișcarea față de vehicul'],'cap3:7:2':['Față de șosea','Față de vehicul'],'cap3:7:3':['Corpul cu inerție mai mare','Motivul'],'cap3:7:6':['Starea de mișcare','Este inerția o forță?'],
 'cap3:10:6':['Volumul','Densitatea'],'cap3:11:1':['Corpurile implicate','Tipul interacțiunii'],'cap3:11:3':['Corpurile implicate','Tipul interacțiunii'],'cap3:11:4':['Buretele','Plastilina'],'cap3:11:6':['Micșorarea grosimii','Tipul efectului'],
 'cap3:12:1':['Lungimea săgeții','Direcție și sens'],'cap3:13:5':['Alungirea','Forța elastică'],'cap3:13:6':['Greutatea – direcție și sens','Frecarea – direcție și sens'],
 'cap3:15:4':['Greutatea pe Lună','Masa'],'cap3:15:5':['Masa','Greutatea'],'cap3:15:6':['Forța elastică','Alungirea'],
 'cap4:1:1':['Diferența temperaturilor','Sensul transferului de căldură'],'cap4:1:4':['Temperatura de echilibru','Variația primei temperaturi','Variația celei de-a doua temperaturi'],'cap4:1:6':['Diferența temperaturilor','Transferul net de căldură'],
 'cap4:2:4':['Valoarea diviziunii','Temperatura indicată'],'cap4:2:6':['Temperatura în °C','Temperatura în K'],
 'cap4:3:3':['Creșterea temperaturii','Durata'],'cap4:3:4':['Scăderea temperaturii primului vas','Scăderea temperaturii celui de-al doilea vas','Vasul care s-a răcit mai puțin'],'cap4:3:6':['Temperatura','Căldura'],
 'cap4:4:4':['Densitatea inițială','Densitatea finală'],'cap4:5:2':['Durata topirii','Temperatura în timpul topirii'],
 'cap4:6:2':['Creșterea volumului','Creșterea procentuală'],'cap4:6:4':['Densitatea gheții','Comparație cu apa'],
 'cap5:1:3':['Numărul polilor N','Numărul polilor S','Numărul total de poli','Explicație'],'cap5:1:6':['Acțiunea la poli și centru','Observația propusă'],
 'cap5:2:4':['Sensul liniilor de câmp','Orientarea acului'],
 'cap5:3:2':['Numărul electronilor','Sarcina totală'],'cap5:3:3':['Numărul electronilor','Sarcina totală'],'cap5:3:4':['Sarcina totală','Semnul sarcinii'],'cap5:3:6':['Atomii de hidrogen','Atomii de oxigen'],
 'cap5:4:4':['Sarcina A','Sarcina B','Sarcina totală'],'cap5:5:2':['Mișcarea ordonată','Funcționarea consumatorului'],'cap5:5:3':['Sensul curentului convențional','Sensul electronilor'],'cap5:5:4':['Rolul paratrăsnetului','Limita protecției'],
 'cap5:6:1':['Rolul sursei','Rolul consumatorului'],'cap5:7:1':['Clasificarea materialului','Starea becului'],'cap5:7:2':['Primul material','Al doilea material'],'cap5:7:4':['Miezuri conductoare','Învelișuri izolatoare'],
 'cap5:8:4':['Valoarea diviziunii','Indicația ampermetrului'],'cap5:8:5':['Tensiunea','Intensitatea'],'cap5:9:1':['Becuri aprinse','Explicație'],
 'cap5:10:3':['Intensitatea în SI','Rolul siguranței'],'cap5:10:6':['Numărul de urgență','De ce nu atingem persoana?'],
 'cap6:1:5':['Raportul procentual','Când este util modelul punctiform?'],'cap6:3:3':['Factorul de mărire','Înălțimea umbrei'],
 'cap6:5:1':['Unghiul de reflexie','Unghiul dintre raze'],'cap6:5:2':['Unghiul de incidență','Unghiul de reflexie'],
 'recap:1:3':['Lungimea','Masa'],'recap:1:5':['Obiectul mai lung','Diferența lungimilor'],'recap:1:6':['Măsurare directă și exemplu','Măsurare indirectă și exemplu'],
 'recap:2:1':['Lungimea','Citirea corectă'],'recap:2:3':['Volumul în cm³','Volumul în SI'],'recap:2:5':['Media','Eroarea absolută medie','Rezultat – media','Rezultat – eroarea'],'recap:2:6':['Volumul în cm³','Volumul în SI'],
 'recap:3:1':['Viteza în m/s','Viteza în km/h'],'recap:3:2':['Poziția finală','Forma graficului'],'recap:3:5':['Masa lichidului','Greutatea'],
 'recap:4:1':['Temperatura în K','Temperatura în °F'],'recap:4:4':['Lungimea finală','Alungirea'],'recap:4:5':['Minutul final','Durata în SI','De ce temperatura rămâne constantă?'],'recap:4:6':['De ce plutește gheața?','Formarea norilor'],
 'recap:5:1':['Interacțiunea','Perturbarea busolei'],'recap:5:2':['Numărul de electroni','Sarcina'],'recap:5:3':['Sarcina A','Sarcina B','Sarcina totală'],'recap:5:5':['Intensitatea totală','Becuri aprinse'],
 'recap:6:1':['Clasificarea materialului','Diferența sursă – corp luminat'],'recap:6:2':['Durata','Distanța'],'recap:6:3':['Înălțimea umbrei','Factorul de mărire'],'recap:6:5':['Unghiul de reflexie','Unghiul cu suprafața'],'recap:6:6':['Distanța obiect – imagine','Direcția razei refractate'],
 'final:7:1':['Corpul fizic','Substanța','Categoria fenomenului'],'final:7:2':['Lungimea','Masa','Durata'],'final:7:3':['Lungimea','Volumul'],'final:7:4':['Perioada','Lungimea medie','Eroarea absolută medie'],'final:7:5':['Viteza în m/s','Viteza în km/h'],'final:7:6':['Densitatea','Greutatea','Forța elastică'],'final:7:7':['Temperatura în K','Temperatura de echilibru'],'final:7:8':['Durata topirii','De ce temperatura rămâne constantă?','Mecanismul dominant'],'final:7:9':['Sarcina finală','Interacțiunea polilor'],'final:7:10':['Intensitatea totală','Celelalte becuri','Conectarea ampermetrului'],'final:7:11':['Factorul de mărire','Înălțimea umbrei'],'final:7:12':['Unghiul de reflexie','Unghiul cu suprafața','Distanța obiect – imagine','Refracția în apă']
};
const freePart=(label,expected)=>{if(typeof expected!=='string'||!expected.trim())throw Error('Model incomplet: '+label);return {kind:'open',label,expected:expected.trim()}};
const openParts=(labels,models)=>labels.map((l,i)=>freePart(l,models[i]));
const stateOptions=['Solid','Lichid','Gaz'];
const special={
 'cap1:1:1':(q,k)=>q.slice(q.indexOf(':')+1).replace(/\.$/,'').split(';').map((l,i)=>({kind:'choice',label:l.trim(),options:[...stateOptions],answer:i,expected:stateOptions[i]})),
 'cap1:1:2':()=>openParts(['Forma solidului','Volumul solidului','Forma lichidului în alt vas'],['Formă proprie','Volum propriu','Ia forma noului vas']),
 'cap1:2:1':(q,k)=>{const situations=q.slice(q.indexOf(':')+1).replace(/\.$/,'').split(';'),models=k.split(';'),opts=['Mecanic','Termic','Electric','Magnetic','Optic'];return situations.map((l,i)=>({kind:'choice',label:l.trim(),options:[...opts],answer:opts.findIndex(o=>o.toLowerCase()===models[i].trim().toLowerCase()),expected:models[i].trim()}))},
 'cap1:2:2':(q,k)=>{const [body,description]=k.split(': ');const initial=['Repaus','Într-o poziție înainte de cădere','Într-o orientare înainte de rotație','Într-o poziție inițială','Sertar închis sau într-o poziție inițială','Într-o poziție inițială','Într-o poziție inițială','Nedeformat înaintea comprimării'];return openParts(['Corpul','Starea inițială','Proprietatea care se modifică'],[body,initial[(['Cărucior','Frunză','Roată','Minge','Sertar','Leagăn','Jucărie','Burete'].indexOf(body))],description])},
 'cap1:3:6':(q,k)=>[...openParts(['Lungime – instrument','Lungime – simbol SI','Masă – instrument','Masă – simbol SI','Durată – instrument','Durată – simbol SI'],['Riglă','m','Balanță','kg','Cronometru','s']),...parseKey(k.split(';').at(-1)).map(p=>({...p,label:'Lungimea caietului'}))],
 'cap1:4:1':()=>openParts(['Gruparea după material','Gruparea după formă'],['A și C împreună; B separat','A și C împreună; B separat']),
 'cap1:4:6':()=>openParts(['Proprietate observabilă','Prima proprietate măsurabilă','Instrument pentru prima proprietate','A doua proprietate măsurabilă','Instrument pentru a doua proprietate'],['Formă sau material','Lungime (sau masă)','Riglă pentru lungime (sau balanță pentru masă)','Masă (sau lungime; diferită de prima)','Balanță pentru masă (sau riglă pentru lungime)']),
 'cap3:1:6':()=>openParts(['Reper','Axe','Instrumente'],['Masă sau alt reper fix','Axe de coordonate adecvate','Riglă și cronometru']),
 'cap3:7:5':()=>openParts(['Montaj și mod de lucru','Observație și explicație'],['Moneda pe carton peste un pahar din plastic; tragem cartonul','Moneda tinde să păstreze poziția, apoi cade în pahar']),
 'cap3:8:6':(q,k)=>{const m=k.match(/(\d+(?:,\d+)?) kg < (\d+(?:,\d+)?) kg; (.*)/);return [makeNum(m[1],'kg','Masa primului corp'),makeNum(m[2],'kg','Masa celui de-al doilea corp'),freePart('Corpul cu inerție mai mare',m[3])]},
 'cap3:12:1':(q,k)=>{const [num,desc]=k.split(';');return [{...parseKey(num)[0],label:'Lungimea săgeții'},...openParts(['Direcția','Sensul'],['Orizontală',desc.includes('dreapta')?'Spre dreapta':'Spre stânga'])]},
 'cap3:13:6':(q,k)=>openParts(['Greutatea – direcție','Greutatea – sens','Frecarea – direcție','Frecarea – sens'],['Verticală','În jos','Orizontală',k.includes('stânga')?'Spre stânga':'Spre dreapta']),
 'cap3:12:5':(q,k)=>[makeNum(k.match(/^\d+/)[0],'N','Forța reprezentată de 1 cm')],
 'cap3:12:6':()=>openParts(['Direcția','Sensul','Punctul de aplicare','Unitatea SI'],['Verticală','În jos','Pe corp','N']),
 'cap3:14:6':()=>openParts(['Este potrivit?','Motivul','Verificări înainte de utilizare'],['Nu','Depășește domeniul','Zeroul, diviziunea și domeniul']),
 'cap4:1:5':(q,k)=>{const arr=k.split(/, | către /);return openParts(['Corpul care cedează energie','Corpul care primește energie'],[arr[0],arr[1]||k])},
 'cap4:3:1':(q,k)=>openParts(['Mecanismul predominant','Explicație'],k.split(': ')),
 'cap4:4:6':(q,k)=>openParts(['Legătura dintre temperatură și dimensiuni','Modificarea masei'],k.split(/\. (?=Masa)/)),
 'cap4:5:1':(q,k)=>openParts(['Transformarea de stare','Starea inițială','Starea finală','Primește sau cedează căldură?'],k.split(/: | → |, /)),
 'cap4:5:6':(q,k)=>[...parseKey(k.split(';')[0]),...openParts(['Fierberea','Evaporarea'],['În tot lichidul','La suprafață'])].map((p,i)=>i===0?{...p,label:'Temperatura de fierbere'}:p),
 'cap4:6:1':()=>[...openParts(['Variația volumului','Variația densității'],['Scade','Crește']),makeNum('4','°C','Temperatura densității maxime')],
 'cap4:6:6':(q,k)=>{const m=k.split(/\. (?=Soarele)/);return openParts(['Etapa circuitului și transformarea de stare (dacă există)','Rolul Soarelui'],m)},
 'cap5:1:1':(q,k)=>openParts(['Atracție vizibilă?','Motivare'],k.startsWith('Atracție')?['Da','Material feromagnetic']:['Nu','Material fără atracție magnetică vizibilă în model']),
 'cap5:1:2':(q,k)=>openParts(['Interacțiunea','Sensurile forțelor'],k.split(', ')),
 'cap5:1:4':()=>openParts(['Este magnet permanent?','Motivarea răspunsului'],['Nu se poate concluziona','Fierul poate fi atras fără a fi magnet permanent']),
 'cap5:2:5':()=>openParts(['De ce acul indică aproximativ nordul?','Diferența față de nordul geografic'],['Se orientează după câmpul magnetic terestru','Direcția nordului magnetic poate avea abatere locală față de nordul geografic']),
 'cap5:5:1':(q,k)=>openParts(['Fenomenul','Natura fenomenului'],k.split(', ')),
 'cap5:6:4':()=>openParts(['Poate funcționa consumatorul?','Explicație'],['Nu','Calea este deschisă']),
 'cap5:6:6':()=>openParts(['De ce generatorul nu creează electronii?','Ce transformă becul?'],['Electronii există deja; generatorul furnizează energie','Transformă energia electrică în lumină și căldură']),
 'cap5:8:6':()=>openParts(['Montajul în serie','Conectarea ampermetrului','Conectarea voltmetrului','Rolul ampermetrului','Rolul voltmetrului'],['Sursă, întrerupător, două becuri în serie','În calea principală, în serie','În paralel la bornele primului bec','Măsoară intensitatea curentului','Măsoară tensiunea']),
 'cap5:9:6':()=>openParts(['Schema serie','Schema paralel','Efectul întreruperii unui bec','Condiții de comparație a luminozității'],['Cale unică','Ramuri între aceleași noduri','Serie: toate se sting; paralel: celelalte ramuri funcționează','Becuri identice, sursă potrivită, aproximativ ideală']),
 'cap5:10:2':()=>openParts(['Ce faci?','Ce eviți?'],['Cauți imediat adăpost într-o clădire solidă sau vehicul complet închis','Arbori izolați, apă, câmp deschis, obiecte înalte; nu te întinzi la sol']),
 'cap5:7:2':(q,k)=>{const m=q.match(/Compară materialele (.+?) și (.+?) în/);return openParts(m?['Primul material – '+m[1],'Al doilea material – '+m[2]]:['Primul material','Al doilea material'],k.split(';'))},
 'cap6:2:1':(q,k)=>openParts(['Forma fasciculului','Sensul razelor'],[k.split(':')[0],k]),
 'cap6:3:1':()=>openParts(['Umbra','Penumbra','Tipul sursei pentru fiecare model'],['Nicio lumină directă','Lumină de la o parte a sursei','Sursa punctiformă dă umbră fără penumbră în model; sursa întinsă poate produce umbră și penumbră']),
 'cap6:4:1':(q,k)=>openParts(['Ordinea corpurilor','Direcția luminii'],[k,'De la Soare spre celelalte corpuri']),
 'cap6:4:2':(q,k)=>q.includes('Soare')?openParts(['Eclipsa totală','Eclipsa parțială'],['Discul solar este acoperit complet pentru observator','Discul solar este acoperit numai parțial']):openParts(['Eclipsa totală','Eclipsa parțială'],['Luna intră complet în umbra Pământului','Doar o parte a Lunii intră în umbra Pământului']),
 'cap6:4:6':()=>openParts(['De ce nu avem eclipsă în fiecare lună?','Metoda sigură de studiu'],['Orbita Lunii este înclinată','Simulări sau proiecție indirectă supravegheată; nu privim direct Soarele']),
 'cap6:5:5':(q,k)=>openParts(['Direcția față de normală','Viteza luminii'],k.split(', ')),
 'cap6:5:6':()=>openParts(['Condițiile reflexiei totale','Incidența normală'],['Indice mai mare spre indice mai mic, incidență peste unghiul critic','Unghiul refractat este zero; viteza se schimbă']),
 'recap:1:1':(q,k)=>openParts(['Corpul fizic','Substanța','Proprietate observabilă','Proprietate măsurabilă'],['Obiectul numit în enunț','Materialul numit în enunț','De exemplu forma','De exemplu lungimea']),
 'recap:1:2':(q,k)=>openParts(['Categoria fenomenului','Starea inițială și schimbarea'],k.split(': ')),
 'recap:3:3':(q,k)=>[{...parseKey(k.split(';')[0])[0],label:'Valoarea accelerației medii'},freePart('Modificarea vitezei','Viteza scade; mobilul frânează')],
 'recap:5:4':(q,k)=>[...parseKey(k.split(';')[0]).map(p=>({...p,label:'Intensitatea'})),...parseKey(k.split(';')[1]).map(p=>({...p,label:'Tensiunea'})),...openParts(['Conectarea ampermetrului','Conectarea voltmetrului'],['În serie','În paralel'])],
 'recap:5:6':()=>openParts(['Ce faci la conductorul deteriorat?','De ce nu atingi persoana?'],['Păstrezi distanța, anunți un adult; în urgență 112','Risc de electrocutare']),
 'recap:6:4':()=>openParts(['Umbra completă','Penumbra','Reprezentarea razelor limită'],['Nicio parte a sursei întinse nu este vizibilă','O parte a sursei este vizibilă, iar cealaltă obturată','Raze limită de la marginile sursei; zonele de umbră și penumbră marcate'])
};
function structuredParts(kind,lesson,i,q,key){
 const id=kind+':'+lesson+':'+(i+1);
 if(special[id])return special[id](q,key);
 const names=labels[id];if(!names)return parseKey(key);
 const parts=key.split(';').filter(s=>s.trim()).flatMap(s=>parseKey(s));
 if(parts.length!==names.length)throw Error('Schema de răspuns nu corespunde baremului: '+id);
 return parts.map((p,j)=>({...p,label:names[j]}));
}

function build(kind,lesson,variant,baremes,bank){
 const keys=kind==='culegere'?null:baremes?.[kind]?.[lesson]?.[variant.n];if(kind!=='culegere'&&(!keys||keys.length!==variant.tasks.length))throw Error('Baremul nu corespunde variantei.');
 const amounts=split(9000,variant.tasks.length);
 return variant.tasks.map((t,i)=>{
  let parts,key;
  if(kind==='culegere'){
   const v=bank.problems.find(p=>p.id===t.problemId)?.variants[t.variant-1];if(!v)throw Error('Baremul culegerii nu corespunde variantei.');
   parts=v.fields.map(f=>f.kind==='choice'?{kind:'choice',label:f.label,options:[...f.options],answer:f.answer,expected:f.options[f.answer],solution:f.solution}:{kind:'number',label:f.label,value:f.value,unit:f.unit,expected:ro(f.value)+(f.unit?' '+f.unit:''),solution:f.solution});
   key=parts.map(p=>p.label+': '+p.expected+(p.solution?' – '+p.solution:'')).join('\n')
  }else{key=keys[i];parts=structuredParts(kind,lesson,i,t.q,key)}
  let sub=split(amounts[i],parts.length),countNum=parts.filter(p=>p.kind==='number').length,idx=0;
  parts=parts.map((p,j)=>({...p,label:p.label||(countNum>1?'Rezultat numeric '+(++idx):'Rezultat numeric'),max:sub[j]}));
  return {q:t.q,key:kind==='culegere'?key:parts.length>1?parts.map(p=>p.label+': '+p.expected).join('; '):key,parts,max:amounts[i]}
 })
}
function correctNum(p,raw,parse){
 const x=parse(raw,p.unit);if(x===null||p.value===0&&x!==0||p.value!==0&&x===0)return false;
 if(Math.abs(x-p.value)<=Math.max(1e-12,Math.abs(p.value)*1e-10))return true;
 if(p.approx&&x!==0){for(let d=2;d<=12;d++){let rounded=Math.round((p.value+Math.sign(p.value)*1e-13)*10**d)/10**d;if(rounded!==0&&Math.abs(rounded-p.value)<=Math.abs(p.value)*.005&&Math.abs(x-rounded)<=Math.max(1e-12,Math.abs(rounded)*1e-10))return true}}
 return false
}
function grade(tasks,responses,marks,parse){
 let automatic=0,autoMax=0,self=0,selfMax=0,pending=0;
 const rows=tasks.map((task,i)=>{
  const pieces=task.parts.map((part,j)=>{
   const raw=String(responses[i]?.[j]??'');let earned,method='automat';
   if(part.kind==='open'){method='autoevaluare';selfMax+=part.max;const m=marks[i]?.[j];if(!raw.trim())earned=0;else if(![0,0.5,1].includes(m)){earned=null;pending++}else earned=Math.round(part.max*m);self+=earned??0}
   else{autoMax+=part.max;const ok=part.kind==='choice'?/^[0-9]+$/.test(raw)&&Number(raw)===part.answer:correctNum(part,raw,parse);earned=ok?part.max:0;automatic+=earned;}
   const displayed=part.kind==='choice'?(part.options[Number(raw)]&&raw!==''?part.options[Number(raw)]:'' ):raw;
   return {...part,raw:displayed,earned,method}
  });
  return {q:task.q,key:task.key,max:task.max,earned:pieces.some(p=>p.earned===null)?null:pieces.reduce((t,p)=>t+p.earned,0),pieces}
 });
 return {rows,automatic,autoMax,self,selfMax,pending,total:pending?null:1000+automatic+self}
}
function initialSummary(g){
 if(!g)return '';
 if(g.total!==null)return 'Punctaj inițial: '+points(g.total)+' / 100 p.';
 return 'Punctaj inițial automat (inclusiv 10 p din oficiu): '+points(1000+g.automatic)+' / '+points(1000+g.autoMax)+' p; autoevaluarea inițială nu este completă.';
}
function report(g,initial){if(g.total===null)throw Error('Autoevaluare incompletă');
 return {summary:(initial?initialSummary(initial)+'\n':'')+'Punctaj final formativ: '+points(g.total)+' / 100 p · 10 p din oficiu. Automat: '+points(g.automatic)+' / '+points(g.autoMax)+' p'+(g.selfMax?'; autoevaluat: '+points(g.self)+' / '+points(g.selfMax)+' p.':' .'),rows:g.rows.map(r=>({score:'Punctaj cerință: '+points(r.earned)+' / '+points(r.max)+' p',key:r.key,details:r.pieces.map(p=>p.label+': '+points(p.earned)+' / '+points(p.max)+' p ('+p.method+')').join('; ')}))}
}
return Object.freeze({points,parseKey,build,grade,report,initialSummary,correctNum});
});
