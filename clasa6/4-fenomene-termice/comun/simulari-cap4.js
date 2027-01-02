/* Investigații termice didactice. Modele ideale, locale, fără date de laborator inventate. */
(()=>{'use strict';
const modes={
 equilibrium:['Contact',['Fără contact termic','În contact termic'],'Temperatura A',30,60,40],
 thermometer:['Scară',['Celsius (°C)','Kelvin (K)','Fahrenheit (°F)'],'Temperatura',0,100,23],
 heat:['Transmitere',['Conducție','Convecție','Radiație'],'',1,1,1],
 dilation:['Proces',['Încălzire','Răcire'],'Modificare',1,5,3],
 phase:['Transformare',['Topire','Solidificare','Evaporare','Fierbere','Condensare','Sublimare','Desublimare'],'',1,1,1],
 water:['Model',['Apă lichidă: 0–20 °C','Înghețare','Circuitul apei'],'Temperatura',0,20,4]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',gold='#eeb846',pale='#b2dfdf',water='#a4d5ed',grid='#d7e5ea';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none',rx=3)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${c}" stroke="${stroke}" rx="${rx}"/>`;
const T=(x,y,t,z=19,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c=ink,f='none',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const A=(x,y,u,z,c=red)=>{const a=Math.atan2(z-y,u-x),h=Math.min(9,Math.hypot(u-x,z-y)*.65);return L(x,y,u,z,c,3)+P(`M${u-h*Math.cos(a-.45)} ${z-h*Math.sin(a-.45)} L${u} ${z} L${u-h*Math.cos(a+.45)} ${z-h*Math.sin(a+.45)}`,c,'none',3)};
const round=x=>Math.round(x*100)/100,f=x=>round(x).toLocaleString('ro-RO',{maximumFractionDigits:2}),rgb=temp=>{const q=Math.min(1,Math.max(0,(temp-15)/45));return `rgb(${Math.round(71+150*q)},${Math.round(155-65*q)},${Math.round(207-135*q)})`};
const tt=(label,unit,answer,stage,extra={})=>({label,unit,answer,stage,...extra}),anim=(from,to,duration=2)=>({animate:true,from,to,duration}),question=(label,options,answer,stage,extra={})=>tt(label,'',answer,stage,{options,...extra});
const units=['°C','K','°F'],conv=(t,k)=>round(k===1?t+273.15:k===2?t*1.8+32:t);
const temps=(k,v,p)=>{const q=k?(p<=.5?1.5*p:.75+.5*(p-.5)):0;return [round(v-(v-20)*q/2),round(20+(v-20)*q/2)]};
const phaseSpecs={0:{ts:[0,2,4],vs:[0,0,20],begin:0,end:.5},1:{ts:[0,1,4],vs:[20,0,0],begin:.25,end:1},3:{ts:[0,1,4],vs:[80,100,100],begin:.25,end:1},4:{ts:[0,3,4],vs:[100,100,80],begin:0,end:.75}};
const pairs=[[0,1],[1,0],[1,2],[1,2],[2,1],[0,2],[2,0]],names=['Solid','Lichid','Gaz'],gain=k=>[0,2,3,5].includes(k);
const ice=v=>{const m=100+5*v,w=m,i=Math.round(m/.917);return {m,w,i,r:round(m/i)}};
function investigation(mode,k,v){
 if(mode==='equilibrium'){
  const qs=[];for(let i=0;i<3;i++){const p=i/2,[ta,tb]=temps(k,v,p);qs.push(tt('La '+(i*2)+' min, citește temperatura corpului A','°C',ta,i*2,i?anim((i-1)/2,p):{position:0}),tt('La '+(i*2)+' min, citește temperatura corpului B','°C',tb,i*2+1,{position:p}));}
  return [...qs,tt('Calculează diferența finală de temperatură (mai mare minus mai mică)','°C',round(temps(k,v,1)[0]-temps(k,v,1)[1]),6,{position:1}),question('S-a stabilit echilibrul termic?',['Da, temperaturile sunt egale.','Nu, temperaturile sunt diferite.'],k?0:1,7,{position:1})];
 }
 if(mode==='thermometer'){const other=[0,1,2].filter(i=>i!==k);return [tt('Determină valoarea unei diviziuni mici',units[k],k===2?1.8:1,0),tt('Citește temperatura la capătul coloanei',units[k],conv(v,k),1,anim(0,1)),...other.map((j,i)=>tt('Exprimă aceeași temperatură în '+units[j]+(j===1?' (folosește 273,15)':''),units[j],conv(v,j),2+i,{position:1}))]}
 if(mode==='heat')return [
  question('Care este modul de transmitere ilustrat?',['Convecție','Radiație','Conducție'],[2,0,1][k],0,anim(0,1,5)),
  k===0?question('Ce se deplasează de-a lungul barei?',['Bara ca întreg','Energie, fără deplasarea barei'],1,1,{position:1}):k===1?question('Ce face fluidul încălzit de jos în model?',['Urcă; fluidul mai rece coboară','Rămâne mereu nemișcat'],0,1,{position:1}):question('Este necesar un mediu material pentru radiație?',['Da','Nu, se poate transmite în vid'],1,1,{position:1})
 ];
 if(mode==='dilation'){const initial=k?100+v:100,final=k?100:100+v;return [tt('Citește lungimea inițială pe scala mărită','mm',initial,0),tt('Citește lungimea finală','mm',final,1,anim(0,1,3)),tt('Calculează cu cât s-a modificat lungimea (mai mare minus mai mică)','mm',v,2,{position:1}),tt('Citește poziția obstacolului: calculează rostul rămas','mm',109-final,3,{position:1})]}
 if(mode==='phase'){
  const d=phaseSpecs[k],s=d?d.ts.map((t,i)=>tt('Citește temperatura la '+t+' min','°C',d.vs[i],i,i?anim(d.ts[i-1]/4,t/4,3):{position:0})):[question('Care este starea finală?',['Solid','Lichid','Gaz'],pairs[k][1],0,anim(0,1,5))];
  if(d)s.push(tt('Calculează durata palierului de temperatură constantă','min',4*(d.end-d.begin),3,{position:1}));
  s.push(question('Ce se întâmplă cu energia transferată?',['Substanța primește căldură','Substanța cedează căldură'],gain(k)?0:1,4,{position:1}));
  if(!d&&k===2)s.push(question('Unde are loc evaporarea?',['Numai la suprafață','În tot volumul lichidului'],0,5,{position:1}));
  if(d&&k===3)s.push(question('Unde se formează bule de vapori la fierbere?',['În tot lichidul','Numai la suprafață'],0,5,{position:1}));
  return s;
 }
 if(mode==='water'){
  if(k===0)return [tt('La ce temperatură are apa lichidă volumul minim?','°C',4,0,anim(0,1,5)),question('Cum se modifică volumul la încălzire de la 0 la 4 °C?',['Crește','Scade'],1,1,{position:.2}),question('La ce stare corespunde densitatea maximă?',['Volum minim','Volum maxim'],0,2,{position:.2}),question('Cum se modifică volumul la încălzire de la 4 la 20 °C?',['Crește','Scade'],0,3,{position:1})];
  if(k===1){const d=ice(v);return [tt('Citește masa apei','g',d.m,0),tt('Citește volumul inițial','cm³',d.w,1),tt('Citește volumul după înghețare','cm³',d.i,2,anim(0,1,3)),tt('Calculează cu cât a crescut volumul','cm³',d.i-d.w,3,{position:1}),tt('Calculează densitatea gheții, rotunjită la două zecimale','g/cm³',d.r,4,{position:1}),tt('Transformă densitatea rotunjită în SI','kg/m³',Math.round(d.r*1000),5,{position:1})];}
  return [question('Ce fenomen duce apa din lac spre atmosferă?',['Evaporare','Solidificare'],0,0,anim(0,.24,2)),question('Prin ce fenomen se formează picături în nori?',['Topire','Condensare'],1,1,anim(.24,.49,2)),question('Cum ajunge apa din nori din nou la suprafață?',['Precipitații','Evaporare'],0,2,anim(.49,.74,2)),question('Ce procese întorc apa către râuri și lacuri?',['Fierbere','Scurgere și infiltrare'],1,3,anim(.74,1,2))];
 }
 return [];
}
function graph(x,y,w,h,xmax,ymax,xstep,ystep,xlabel,ylabel){
 const X=u=>x+w*u/xmax,Y=v=>y-h*v/ymax;let s='';
 for(let i=0;i<=xmax;i+=xstep)s+=L(X(i),y-h,X(i),y,grid,1)+T(X(i)-5,y+20,i,14);
 for(let j=0;j<=ymax;j+=ystep)s+=L(x,Y(j),x+w,Y(j),grid,1)+T(x-31,Y(j)+4,j,14);
 s+=L(x,y,x+w+10,y,ink,2)+L(x,y,x,y-h-10,ink,2)+T(x+w-30,y+39,xlabel,15)+T(x-28,y-h-18,ylabel,15);return {s,X,Y};
}
function phaseBox(state,x,y,count){
 let s=R(x,y,120,105,'#f1f7fa',ink);if(!count)return s;
 if(state===0){const rows=Math.ceil(count/4),h=rows*14+5;s+=R(x+31,y+105-h,58,h,'#b7dfec',blue);for(let i=0;i<count;i++)s+=C(x+38+(i%4)*14,y+97-Math.floor(i/4)*14,2.4,blue);}
 else if(state===1){const h=10+count*2;s+=R(x+3,y+105-h,114,h,water);for(let i=0;i<count;i++)s+=C(x+10+(i*19)%100,y+100-(i*13)%Math.max(1,h-8),2.5,blue);}
 else for(let i=0;i<count;i++)s+=C(x+10+(i*37)%105,y+12+(i*29)%87,2.6,blue);
 return s;
}
function draw(mode,k,v,p=0,o={}){
 let s='',read='',cap='';const stage=o.stage??0,rec=o.recorded??[];
 if(mode==='equilibrium'){
  const [ta,tb]=temps(k,v,p),g=graph(360,270,220,210,4,60,1,10,'t (min)','θ (°C)');
  s=T(35,38,'Timp model: '+f(4*p)+' min',21)+R(40,70,120,120,rgb(ta),ink)+R(180,70,120,120,rgb(tb),ink)+T(50,99,'Corp A',20)+T(190,99,'Corp B',20)+R(50,122,100,48,'#fff',ink)+R(190,122,100,48,'#fff',ink)+T(59,154,f(ta)+' °C',20)+T(199,154,f(tb)+' °C',20);
  if(k){s+=R(160,105,20,15,'#b4bfc5',ink);if(p<1)s+=A(100,212,240,212,red);else s+=T(86,215,'Echilibru termic',19,teal);}
  else s+=L(170,65,170,195,ink,2,'5 5')+T(44,215,'Izolate unul de altul',18);
  s+=g.s+T(375,20,'A',17,red)+T(420,20,'B',17,blue)+L(392,14,413,14,red,3)+L(437,14,458,14,blue,3);
  for(let i=0;i<Math.min(6,rec.length);i++){const j=Math.floor(i/2),col=i%2?blue:red;s+=C(g.X(2*j),g.Y(rec[i]),5,col);if(i>=2)s+=L(g.X(2*(j-1)),g.Y(rec[i-2]),g.X(2*j),g.Y(rec[i]),col,2);}
  s+=C(g.X(4*p),g.Y(ta),3,gold)+C(g.X(4*p),g.Y(tb),3,gold);
  read='Citește cele două termometre digitale. Punctele colorate și segmentele graficului apar după citirile validate.';
  cap='Corpuri identice, izolate față de exterior; timpul și evoluția sunt convenționale. La finalul modelului în contact, temperaturile sunt aproximativ egale (aici rotunjite la aceeași valoare).';
 }else if(mode==='thermometer'){
  const base=v>50?50:v<=10?-20:0,initial=base+10,t=stage===0?base:initial+(v-initial)*p,y=x=>285-(x-base)*4.8,yy=y(t),unit=units[k];
  s=T(42,27,'Termometru: '+modes.thermometer[1][k],23)+R(229,36,82,273,'#f0f7fa',ink,12)+R(252,43,21,249,'#fff',ink)+R(257,yy,11,303-yy,red,'none',1)+C(262.5,303,18,red);
  for(let a=base;a<=base+50;a++){const Y=y(a),major=a%10===0,mid=a%5===0;s+=L(311,Y,311+(major?27:mid?18:9),Y,ink,major?2:1);if(major)s+=T(346,Y+5,f(conv(a,k))+' '+unit,16);}
  s+=L(267,yy,311,yy,red,1,'4 3')+T(40,140,stage===0?'Citește scara':p===1?'Indicație stabilizată':'Așteaptă stabilizarea',19)+T(40,168,'Privește perpendicular',17);
  read=stage===0?'Numără intervalele dintre două gradații numerotate.':'Citește capătul coloanei colorate după stabilizarea indicației.';
  cap='Același interval termic are 1 °C = 1 K = 1,8 °F ca diferență de temperatură. Scara afișează un interval de 50 °C, ales pentru lizibilitate; seriile acoperă 0–100 °C. Kelvin folosește conversia cu 273,15.';
 }else if(mode==='heat'){
  if(k===0){s=R(65,105,510,75,'#bad0de',ink);for(let i=0;i<12;i++){const q=i===0?1:Math.max(0,Math.min(.9,p*1.1-i/12));s+=R(67+i*42.3,107,42.3,71,rgb(15+45*q),'none',0)}s+=R(22,102,40,82,red)+T(35,73,'Capăt cald')+T(461,73,'Capăt rece')+A(85,226,530,226,red)+T(180,260,'Sensul transferului de energie',17);}
  else if(k===1){s=R(158,82,324,176,water,'none',0)+P('M155 45 V260 H485 V45',ink,'none',3)+R(160,265,90,12,red)+T(35,282,'Sursă',16)+A(205,229,205,109,red)+A(229,102,410,102,red)+A(435,110,435,230,blue)+A(410,240,229,240,blue)+T(20,145,'Fluid cald',17,red)+T(494,145,'Fluid rece',17,blue);
   for(let i=0;i<8;i++){const a=(i/8+p)*Math.PI*2;s+=C(320+110*Math.cos(a),172+60*Math.sin(a),6,Math.cos(a)<0?red:blue);}
  }else{s=C(92,152,45,gold)+R(495,85,40,135,rgb(18+20*p),ink)+T(38,85,'Sursă')+T(464,56,'Corp')+T(245,250,'Vid, fără mediu material',17);for(let i=0;i<5;i++){const y=104+i*24;s+=A(140,y,480,y,gold)+C(145+335*((p+i*.16)%1),y,4,red);}}
  read=['Observă bara și zona încălzită, fără deplasarea de ansamblu a barei.','Urmărește traseul curenților în lichid.','Urmărește reprezentarea transferului în lipsa unui mediu material.'][k];
  cap='Model calitativ: culorile și săgețile indică transferul de energie; punctele din radiație sunt marcaje grafice, nu particule de căldură. Viteza animației nu reprezintă viteza reală.';
 }else if(mode==='dilation'){
  const len=100+(k?1-p:p)*v,X=l=>65+(l-99)*50,end=55+len*4,ob=55+109*4;
  s=T(38,36,k?'Răcire':'Încălzire',24)+L(55,59,55,151,ink,5)+R(55,85,end-55,40,rgb(20+30*(k?1-p:p)),ink)+R(ob,65,23,85,ink)+L(end,145,ob,145,ink,1)+T(480,176,'Rost',18)+T(39,194,'Detaliu mărit al capătului barei (mm)',19)+L(X(99),247,X(109),247,ink,2);
  for(let i=99;i<=109;i++)s+=L(X(i),247,X(i),259,ink,1)+T(X(i)-12,281,i,14);
  s+=L(X(len),220,X(len),247,red,3)+P(`M${X(len)-7} 220 L${X(len)+7} 220 L${X(len)} 232 Z`,red,red)+L(X(109),215,X(109),250,ink,3);
  read='Citește gradația indicată de marcajul roșu. Capătul fix este în stânga; rostul este diferența până la obstacol.';
  cap='Model convențional cu deformare exagerată. Scala detaliului arată lungimea totală a barei; nu deducem coeficientul de dilatare.';
 }else if(mode==='phase'){
  const d=phaseSpecs[k],q=d?Math.max(0,Math.min(1,(p-d.begin)/(d.end-d.begin))):p,n=Math.round(q*16),x1=d?22:80,x2=d?170:430;
  s=phaseBox(pairs[k][0],x1,93,16-n)+phaseBox(pairs[k][1],x2,93,n)+T(x1+15,79,names[pairs[k][0]],18)+T(x2+15,79,names[pairs[k][1]],18)+A(x1+121,144,x2-1,144,gain(k)?red:blue);
  s+=T(x1,228,gain(k)?'Energie primită':'Energie cedată',17,gain(k)?red:blue);
  if(k===3&&p>=d.begin&&p<d.end&&n<16){const h=10+(16-n)*2;for(let i=0;i<3;i++){const y=198-5-((p*50+i*7)%Math.max(1,h-10));s+=`<circle cx="${x1+25+34*i}" cy="${y}" r="4" fill="none" stroke="#17394b" stroke-width="1.5"/>`;}}
  if(k===2&&n<16){const y=198-(10+(16-n)*2);s+=A(x1+95,y,x1+95,y-28,blue);}
  if(d){const ymax=k===0||k===1?20:100,g=graph(360,268,220,190,4,ymax,1,ymax===20?5:20,'t (min)','θ (°C)');let temp=d.vs[0];for(let i=1;i<d.ts.length;i++)if(4*p>=d.ts[i-1]&&4*p<=d.ts[i]){const z=(4*p-d.ts[i-1])/(d.ts[i]-d.ts[i-1]);temp=d.vs[i-1]+z*(d.vs[i]-d.vs[i-1]);}
   s+=g.s+P(d.ts.map((t,i)=>(i?'L':'M')+g.X(t)+' '+g.Y(d.vs[i])).join(' '),teal,'none',3)+C(g.X(4*p),g.Y(temp),6,gold)+T(30,37,'Timp model: '+f(4*p)+' min',21);
   for(let i=0;i<Math.min(3,rec.length);i++)s+=C(g.X(d.ts[i]),g.Y(rec[i]),5,blue);
   read='Citește temperatura la punctul galben și urmărește palierul orizontal; punctele albastre sunt citirile validate.';
   cap='Apă pură la presiune atmosferică normală; timpi convenționali. Pe palier temperaturile rămân constante, iar starea de agregare se schimbă. Cele două cadre simbolizează fracțiile de materie, nu două vase reale. Săgeata arată transformarea; la fierbere cercurile goale simbolizează bulele.';
  }else{if(k===2){s+=T(80,264,'De la suprafața lichidului',18)+T(430,264,'Vapori invizibili',17);}read='Urmărește trecerea dintr-o stare în alta și sensul transferului de energie.';cap='Schemă calitativă cu același număr total de puncte. Punctele simbolizează particulele, nu vapori vizibili; cursorul nu reprezintă un timp măsurat.';}
 }else if(mode==='water'){
  if(k===0){const t=20*p,rel=x=>(x-4)**2/256,vol=rel(t),gX=x=>345+12*x,gY=x=>246-155*rel(x),h=145+28*vol;
   s=T(32,34,'θ = '+f(t)+' °C',24)+R(65,260-h,190,h,water,'none',0)+P('M65 72 V260 H255 V72',ink,'none',3)+L(65,115,255,115,blue,1,'4 4')+T(40,289,'Aceeași masă de apă',18)+L(345,260,598,260,ink,2)+L(345,260,345,64,ink,2)+T(324,43,'V (calitativ)',17)+T(542,302,'θ (°C)',17);
   for(let i=0;i<=20;i+=4)s+=L(gX(i),260,gX(i),267,ink,1)+T(gX(i)-5,286,i,15);
   const coords=Array.from({length:81},(_,i)=>(i?'L':'M')+gX(i/4)+' '+gY(i/4)).join(' ');
   s+=P(coords,teal,'none',3)+L(gX(4),gY(4),gX(4),260,blue,1,'4 4')+C(gX(t),gY(t),6,gold);
   read='Identifică temperatura la care curba are punctul cel mai jos. Compară tendința în cele două intervale.';
   cap='Grafic strict calitativ, cu o curbă ilustrativă (nu date experimentale); modificările volumului sunt exagerate. Aceeași masă, presiune obișnuită.';
  }else if(k===1){const d=ice(v),V=d.w+(d.i-d.w)*p,Y=n=>265-(n-(d.w-3))*9,y=Y(V),h=140*V/d.w;
   s=T(35,35,'Masă constantă',20)+R(35,49,185,52,'#e1f4eb',ink)+T(53,83,d.m+' g',28)+R(48,281-h,170,h,p===1?'#c2e6f4':water,'none',0)+P('M48 109 V281 H218 V109',ink,'none',3)+L(48,141,218,141,blue,1,'4 4')+T(33,311,p===1?'Gheață':'Apă / gheață',18)+T(296,28,'Detaliu nivel (cm³)',21)+L(371,43,371,275,ink,2);
   for(let i=d.w-3;i<=d.i+2;i++){const yy=Y(i),major=i%5===0;s+=L(371,yy,major?405:388,yy,ink,1);if(major)s+=T(411,yy+5,i,15)}
   s+=L(310,y,371,y,red,3)+P(`M310 ${y-6} L322 ${y} L310 ${y+6} Z`,red,red)+T(295,302,'Marcajul nivelului',17);
   read='Citește masa și volumul din scala mărită. După înghețare, calculează densitatea.';
   cap='Model ideal: masa se conservă, volumul apei este aproximat în cm³ prin masa în g, iar cel al gheții rotunjit la cm³ (densitate aproximativ 0,917 g/cm³). Scala este un detaliu al nivelului, nu scară comună cu vasul.';
  }else{const stage=Math.min(3,Math.floor(p*4)),colors=[0,1,2,3].map(i=>i===stage?red:blue);
   s=C(65,55,27,gold)+P('M230 245 L410 100 L600 245 Z',ink,'#aac1aa')+P('M370 134 L410 100 L446 137 L425 127 L409 143 L392 128 Z',ink,'#eaf6ff')+R(32,240,335,35,water,'none',0)+P('M415 200 Q360 220 310 242 Q260 255 220 251',blue,'none',5);
   s+=C(270,60,26,'#dce8ed')+C(315,50,37,'#dce8ed')+C(359,64,28,'#dce8ed')+R(245,63,137,23,'#dce8ed')+A(145,223,145,98,colors[0])+T(28,92,'Evaporare',17,colors[0])+A(183,75,240,65,colors[1])+T(240,26,'Condensare',17,colors[1]);
   for(let i=0;i<5;i++)s+=A(330+i*12,94,350+i*12,145,colors[2]);
   s+=T(455,75,'Precipitații',17,colors[2])+A(437,221,337,243,colors[3])+T(372,302,'Scurgere / infiltrare',16,colors[3]);
   read='Urmărește etapa evidențiată cu roșu și explică transformarea.';cap='Energia solară susține evaporarea; circuitul nu are început sau sfârșit unic. Scurgerea și circulația subterană readuc apa în râuri și lacuri.';
  }
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 330" role="img" aria-label="Instrument și reprezentare experimentală">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw,investigation,seriesStride:1};
})();
