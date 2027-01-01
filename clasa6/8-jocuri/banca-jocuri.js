/* Jocuri formative: întrebări originale, variante generate local, fără conexiune. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JocBanca=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const fmt=x=>String(Number(Number(x).toFixed(10))).replace('.',',');
const round=x=>Math.round(x*100+1e-9)/100; // evită erorile binare la jumătățile exacte
const Q=(q,answer,unit,solution,topic)=>({q,answer:Number(answer.toFixed(10)),unit,solution,topic});
const random=(rng,a,b)=>a+Math.floor(rng()*(b-a+1));
const pick=(rng,arr)=>arr[random(rng,0,arr.length-1)];
const M={
 length:{topic:'Lungimi',units:[['mm',.001],['cm',.01],['dm',.1],['m',1],['km',1000]]},
 mass:{topic:'Mase',units:[['mg',.000001],['g',.001],['kg',1],['t',1000]]},
 time:{topic:'Durate',units:[['s',1],['min',60],['h',3600]]},
 area:{topic:'Arii',units:[['mm²',.000001],['cm²',.0001],['dm²',.01],['m²',1]]},
 volume:{topic:'Volume',units:[['cm³',.000001],['dm³',.001],['m³',1],['mL',.000001],['L',.001]]},
 speed:{topic:'Conversii de viteză',units:[['m/s',1],['km/h',1/3.6]]},
 density:{topic:'Conversii de densitate',units:[['kg/m³',1],['g/cm³',1000]]}
};
function conversion(r,kind,reverse=false){
 const model=M[kind],si=model.units.find(u=>u[1]===1),other=pick(r,model.units.filter(u=>u[1]!==1));
 const from=reverse?si:other,to=reverse?other:si;
 // Multipli potriviți pentru conversii cu minute/ore, evitând zecimalele periodice.
 const value=kind==='time'&&reverse?random(r,1,25)*to[1]:kind==='density'?(reverse?random(r,400,19000):random(r,2,120)/10):kind==='speed'?(reverse?random(r,5,280)/10:random(r,5,160)):random(r,2,300)/(reverse?10:1);
 const decimal=kind==='speed'?round(value*from[1]/to[1]):value*from[1]/to[1];
 const extra=kind==='speed'&&!reverse?' Rotunjește la două zecimale dacă este necesar.':'';
 const factor=from[1]/to[1];
 const why=kind==='speed'?(reverse?'1 m/s = 3,6 km/h. '+fmt(value)+' × 3,6':'1 km/h = 1/3,6 m/s. '+fmt(value)+' : 3,6'):kind==='density'?(reverse?'1 kg/m³ = 0,001 g/cm³. '+fmt(value)+' : 1000':'1 g/cm³ = 1000 kg/m³. '+fmt(value)+' × 1000'):('1 '+from[0]+' = '+fmt(factor)+' '+to[0]+'. '+fmt(value)+' × '+fmt(factor));
 return Q('Transformă '+fmt(value)+' '+from[0]+' în '+to[0]+'.'+extra,decimal,to[0],why+(kind==='speed'&&!reverse?' ≈ ':' = ')+fmt(decimal)+' '+to[0]+'.',model.topic)
}
const T={};
for(const k of Object.keys(M)){
 T[k+'In']=r=>conversion(r,k);T[k+'Out']=r=>conversion(r,k,true)
}
T.timeMixed=r=>{let h=random(r,1,5),m=random(r,1,59),s=random(r,1,59),a=h*3600+m*60+s;return Q('Transformă '+h+' h, '+m+' min și '+s+' s în secunde.',a,'s',h+' × 3600 + '+m+' × 60 + '+s+' = '+a+' s.','Durate compuse')};
T.lengthSum=r=>{let a=random(r,1,20),b=random(r,10,99),c=random(r,10,500),y=a+b/100+c/1000;return Q('Calculează în metri: '+a+' m + '+b+' cm + '+c+' mm.',y,'m',a+' + '+b+' : 100 + '+c+' : 1000 = '+fmt(y)+' m.','Lungimi compuse')};
T.areaRect=r=>{let a=random(r,2,20),b=random(r,5,90),y=a*b/1000;return Q('Un dreptunghi are laturile '+a+' dm și '+b+' cm. Calculează aria în m².',y,'m²','A = ('+a+' : 10) × ('+b+' : 100) = '+fmt(y)+' m².','Arii')};
T.volumeBox=r=>{let a=random(r,1,12),b=random(r,3,50),c=random(r,10,150),y=a*b*c/1e6;return Q('O cutie are dimensiunile interioare '+a+' dm, '+b+' cm și '+c+' mm. Calculează volumul în m³.',y,'m³','V = ('+a+' : 10) × ('+b+' : 100) × ('+c+' : 1000) = '+fmt(y)+' m³.','Volume')};
T.speedCm=r=>{let a=random(r,25,900);return Q('Transformă '+a+' cm/s în m/s.',a/100,'m/s','1 cm/s = 0,01 m/s. '+a+' : 100 = '+fmt(a/100)+' m/s.','Conversii de viteză')};
T.speedKmMin=r=>{let a=random(r,1,30)*.06;return Q('Transformă '+fmt(a)+' km/min în m/s.',a*1000/60,'m/s','1 km = 1000 m și 1 min = 60 s. '+fmt(a)+' × 1000 : 60 = '+fmt(a*1000/60)+' m/s.','Conversii de viteză')};
function motion(r,kind,mixed=false){
 let v=random(r,2,25),t=mixed?60*random(r,2,18):random(r,10,150),d=v*t;
 let dv=mixed?fmt(d/1000)+' km':d+' m',tv=mixed?fmt(t/60)+' min':t+' s',vv=mixed?fmt(v*3.6)+' km/h':v+' m/s';
 let prep=mixed?'Transformăm datele în SI. ':'';
 if(kind==='v')return Q('Un mobil parcurge '+dv+' în '+tv+'. Calculează viteza medie în m/s.',v,'m/s',prep+'v = d/Δt = '+d+' : '+t+' = '+v+' m/s.','Calculul vitezei');
 if(kind==='d')return Q('Un mobil merge uniform cu '+vv+' timp de '+tv+'. Calculează distanța în m.',d,'m',prep+'d = v·Δt = '+v+' × '+t+' = '+d+' m.','Calculul distanței');
 return Q('Un mobil parcurge '+dv+' cu viteza constantă de '+vv+'. Calculează durata în s.',t,'s',prep+'Δt = d/v = '+d+' : '+v+' = '+t+' s.','Calculul duratei')
}
for(const k of ['v','d','t']){T[k]=r=>motion(r,k);T[k+'Mix']=r=>motion(r,k,true)}
T.speedStop=r=>{let v=random(r,4,20),t=random(r,20,90),pause=random(r,10,40),d=v*t,a=round(d/(t+pause));return Q('Un mobil parcurge '+d+' m în '+t+' s, apoi stă '+pause+' s. Calculează viteza medie pe întreaga durată în m/s, la două zecimale.',a,'m/s','vₘ = '+d+' : ('+t+' + '+pause+') ≈ '+fmt(a)+' m/s.','Viteza medie cu oprire')};
T.speedStages=r=>{let a=random(r,5,20),b=random(r,15,50),c=random(r,2,12),d=random(r,20,70),y=round((a*b+c*d)/(b+d));return Q('Un mobil merge cu '+fmt(a*3.6)+' km/h timp de '+b+' s, apoi cu '+c+' m/s timp de '+d+' s. Calculează viteza medie în m/s, la două zecimale.',y,'m/s','v₁ = '+a+' m/s; vₘ = ('+a+' × '+b+' + '+c+' × '+d+') : ('+b+' + '+d+') ≈ '+fmt(y)+' m/s.','Viteza medie pe etape')};
T.speedDistance=r=>{let a=random(r,1,12),b=random(r,1,35),c=random(r,20,80),d=random(r,10,50),y=a*b+c*d/10;return Q('Un mobil merge '+b+' s cu '+a+' m/s, apoi '+d+' s cu '+fmt(c/10)+' m/s. Calculează drumul total în m.',y,'m','d = '+a+' × '+b+' + '+fmt(c/10)+' × '+d+' = '+fmt(y)+' m.','Distanța totală')};
T.speedCompare=r=>{let a=random(r,8,30),b=random(r,1,a-1),y=a-b;return Q('Mobilul A are viteza '+fmt(a*3.6)+' km/h, iar B are viteza '+b+' m/s. Cu cât este mai mare viteza lui A, în m/s?',y,'m/s','vA = '+a+' m/s; vA − vB = '+a+' − '+b+' = '+y+' m/s.','Compararea vitezelor')};
function solid(r,kind,mixed=false){
 let rho=random(r,9,90)*100,V=random(r,1,150)*10,m=rho*V/1000;
 let mr=mixed?fmt(m)+' g':fmt(m/1000)+' kg',vr=mixed?V+' cm³':fmt(V/1e6)+' m³',rr=mixed?fmt(rho/1000)+' g/cm³':rho+' kg/m³';
 let prep=mixed?'Transformăm datele în SI. ':'';
 if(kind==='rho')return Q('Un corp compact are masa '+mr+' și volumul '+vr+'. Calculează densitatea în kg/m³.',rho,'kg/m³',prep+'ρ = m/V = '+fmt(m/1000)+' : '+fmt(V/1e6)+' = '+rho+' kg/m³.','Calculul densității');
 if(kind==='m')return Q('Un corp omogen are densitatea '+rr+' și volumul '+vr+'. Calculează masa în kg.',m/1000,'kg',prep+'m = ρ·V = '+rho+' × '+fmt(V/1e6)+' = '+fmt(m/1000)+' kg.','Calculul masei');
 return Q('Un corp compact are masa '+mr+' și densitatea '+rr+'. Calculează volumul în '+(mixed?'cm³.':'m³.'),mixed?V:V/1e6,mixed?'cm³':'m³',prep+'V = m/ρ = '+fmt(m/1000)+' : '+rho+' = '+fmt(V/1e6)+' m³'+(mixed?' = '+V+' cm³.':'.'),'Calculul volumului')
}
for(const k of ['rho','m','vol']){T[k]=r=>solid(r,k);T[k+'Mix']=r=>solid(r,k,true)}
T.densityDisplace=r=>{let a=random(r,10,100),b=random(r,10,90),rho=random(r,12,80)*100,m=rho*b/1000;return Q('O piesă compactă are masa '+fmt(m)+' g. Apa din cilindru indică '+a+' mL, iar după scufundarea completă '+(a+b)+' mL. Calculează densitatea în kg/m³.',rho,'kg/m³','V = '+(a+b)+' − '+a+' = '+b+' cm³; ρ = '+fmt(m)+' : '+b+' = '+fmt(rho/1000)+' g/cm³ = '+rho+' kg/m³.','Densitate prin dezlocuire')};
T.densityPieces=r=>{let n=random(r,2,9),rho=random(r,11,80)/10,v=random(r,10,100),y=n*rho*v/1000;return Q('Avem '+n+' piese identice din material cu densitatea '+fmt(rho)+' g/cm³. Volumul unei piese este '+v+' cm³. Calculează masa totală în kg.',y,'kg','m = '+n+' × '+fmt(rho)+' × '+v+' g = '+fmt(y)+' kg.','Masa totală')};
T.densityCompare=r=>{let a=random(r,10,50)/10,b=random(r,1,20)*100,y=b+1000*a;return Q('Materialul A are densitatea '+fmt(a)+' g/cm³. Densitatea materialului B este cu '+b+' kg/m³ mai mare. Calculează densitatea lui B în kg/m³.',y,'kg/m³','ρA = '+fmt(a*1000)+' kg/m³; ρB = '+fmt(a*1000)+' + '+b+' = '+fmt(y)+' kg/m³.','Compararea densităților')};
T.densityBox=r=>{let a=random(r,3,12),b=random(r,2,9),c=random(r,2,8),rho=random(r,10,70)/10,y=a*b*c*rho/1000;return Q('Un paralelipiped compact are laturile '+a+' cm, '+b+' cm și '+c+' cm și densitatea '+fmt(rho)+' g/cm³. Calculează masa în kg.',y,'kg','V = '+a+' × '+b+' × '+c+' = '+a*b*c+' cm³; m = '+fmt(rho)+' × '+a*b*c+' g = '+fmt(y)+' kg.','Densitate și volum geometric')};
const levels={
 unitati:[
 ['Lungime și masă','lengthIn lengthOut massIn massOut'],
 ['Timp și mărimi combinate','timeIn timeOut timeMixed lengthSum massIn lengthOut'],
 ['Arie și volum','areaIn areaOut volumeIn volumeOut areaRect volumeBox'],
 ['Conversii compuse','speedIn speedOut densityIn densityOut speedCm speedKmMin'],
 ['Provocare mixtă','lengthSum timeMixed areaRect volumeBox speedIn speedOut densityIn densityOut areaIn volumeOut speedCm speedKmMin']],
 viteza:[
 ['Transformări de viteză','speedIn speedOut speedCm speedKmMin'],
 ['Viteză, distanță, durată','v d t'],
 ['Date în unități diferite','vMix dMix tMix speedIn speedOut'],
 ['Mai multe etape','speedStop speedStages speedDistance speedCompare'],
 ['Provocare mixtă','vMix dMix tMix speedStop speedStages speedDistance speedCompare speedIn speedOut']],
 densitate:[
 ['Transformări de densitate','densityIn densityOut'],
 ['Densitate, masă, volum','rho m vol'],
 ['Date în unități diferite','rhoMix mMix volMix densityIn densityOut'],
 ['Aplicații practice','densityDisplace densityPieces densityCompare densityBox'],
 ['Provocare mixtă','rhoMix mMix volMix densityDisplace densityPieces densityCompare densityBox densityIn densityOut']],
 mixt:[
 ['Conversii compuse','speedIn speedOut densityIn densityOut'],
 ['Relații fundamentale','v d t rho m vol'],
 ['Unități amestecate','vMix dMix tMix rhoMix mMix volMix'],
 ['Probleme practice','speedStop speedStages speedDistance densityDisplace densityPieces densityBox'],
 ['Sinteză','vMix dMix tMix rhoMix mMix volMix speedStages densityDisplace speedIn speedOut densityIn densityOut']]
};
const names={unitati:'Unități de măsură',viteza:'Viteză, distanță și timp',densitate:'Densitate, masă și volum',mixt:'Viteză și densitate'};
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=random(r,0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
function build(mode,level,r=Math.random,previous=[]){
 if(!levels[mode]||!Number.isInteger(level)||level<1||level>5)throw RangeError('Nivel nevalid');
 const types=levels[mode][level-1][1].split(' '),seq=shuffle(Array.from({length:12},(_,i)=>types[i%types.length]),r),used=new Set();
 const recent=new Set(previous.map(q=>q.q));return seq.map(type=>{
  let q;for(let i=0;i<100;i++){q=T[type](r);if(!used.has(q.q)&&!recent.has(q.q))break}
  if(used.has(q.q)||recent.has(q.q))throw Error('Nu s-au putut genera cerințe distincte.');
  used.add(q.q);return Object.freeze({...q,type})
 })
}
return Object.freeze({fmt,round,names,levels,build,templates:Object.freeze(T)});
});
