/* Investigații electrice și magnetice pentru clasa a VI-a. Modele didactice locale. */
(()=>{'use strict';
const modes={
 magnet:['Polii',['N–S','N–N','S–S','Câmpul unui magnet bară'],'Distanța schematică',1,5,3],
 compass:['Vecinătatea',['Fără perturbare','Cu magnet apropiat'],'Rotirea carcasei',1,23,6],
 atom:['Starea',['Atom neutru','Pierde un electron','Primește un electron'],'Protoni',2,8,4],
 charge:['Perechea',['+ și −','+ și +','− și −','+ și neutru','− și neutru','Electrizare prin frecare','Electrizare prin contact','Influență electrică'],'',1,1,1],
 current:['Circuit / descărcare',['Circuit închis','Circuit deschis','Descărcare între nori','Descărcare nor–sol'],'',1,1,1],
 circuit:['Circuit',['Închis','Deschis'],'',1,1,1],
 conductor:['Material',['Cupru','Aluminiu','Fier','Grafit','Plastic uscat','Sticlă uscată','Lemn uscat','Ceramică uscată'],'',1,1,1],
 symbols:['Circuit',['Închis','Deschis'],'Indicația ampermetrului',1,5,3],
 series:['Grupare',['Serie – intact','Serie – B₂ întrerupt','Paralel – intact','Paralel – B₂ întrerupt'],'Număr de becuri',2,4,3],
 safety:['Situație',['Cablu deteriorat','Accident electric','Furtună'],'',1,1,1]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',gold='#eeb846',pale='#b2dfdf',gray='#e9edf0';
const L=(x,y,x2,y2,c=ink,w=3,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none',rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" rx="${rx}"/>`;
const T=(x,y,t,z=19,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const P=(d,c=ink,f='none',w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const A=(x,y,u,z,c=red)=>{const a=Math.atan2(z-y,u-x),h=Math.min(9,Math.hypot(u-x,z-y)*.65);return L(x,y,u,z,c,3)+P(`M${u-h*Math.cos(a-.45)} ${z-h*Math.sin(a-.45)} L${u} ${z} L${u-h*Math.cos(a+.45)} ${z-h*Math.sin(a+.45)}`,c,'none',3)};
const pole=(x,y,name,w=72,h=48)=>R(x,y,w,h,name==='N'?red:blue,'none',0)+T(x+w/2-8,y+h/2+8,name,23,'white');
const lamp=(x,y,on,broken=false)=>{
 let s=C(x,y,21,on?'#fff0ad':'#edf1f3',ink);
 if(broken)s+=L(x-10,y-10,x-3,y-3,red,2)+L(x+3,y+3,x+10,y+10,red,2)+L(x+10,y-10,x+3,y-3,red,2)+L(x-3,y+3,x-10,y+10,red,2);
 else s+=L(x-12,y-12,x+12,y+12,ink,2)+L(x+12,y-12,x-12,y+12,ink,2);
 return s;
};
const sourceV=(x,y)=>L(x-25,y-11,x+25,y-11,ink,3)+L(x-13,y+11,x+13,y+11,ink,4)+T(x+30,y-7,'+',17)+T(x+26,y+16,'−',17);
const sourceH=(x,y)=>L(x-11,y-20,x-11,y+20,ink,3)+L(x+11,y-10,x+11,y+10,ink,4)+T(x-35,y-26,'+',17)+T(x+17,y-26,'−',17);
const sw=(x,y,closed)=>C(x,y,4,ink)+C(x+65,y,4,ink)+L(x,y,x+65,closed?y:y-29,ink,3);
const tt=(label,unit,answer,stage,extra={})=>({label,unit,answer,stage,...extra}),anim=(from=0,to=1,duration=3)=>({animate:true,from,to,duration}),q=(label,options,answer,stage,extra={})=>tt(label,'',answer,stage,{options,...extra}),at=(position=1)=>({position});
const atomE=(k,v)=>v+(k===1?-1:k===2?1:0);
const onCount=(k,v)=>k%2?(k>=2?v-1:0):v;
const currentI=(k,v)=>k?0:70+80*v;
const branchI=(k,v)=>k>=2?120:k%2?0:120/v;
const totalI=(k,v)=>k>=2?branchI(k,v)*onCount(k,v):branchI(k,v);
const f=x=>x.toLocaleString('ro-RO',{maximumFractionDigits:2});
function investigation(mode,k,v){
 switch(mode){
 case 'magnet':return k===3?[q('În ce sens sunt orientate liniile câmpului în exteriorul magnetului?',['De la S la N','De la N la S'],1,0,anim()),q('Ce se întâmplă cu liniile câmpului în interior?',['Continuă de la S la N','Se termină definitiv la S'],0,1,at())]:[q('Ce prezici pentru cei doi poli față în față?',['Atracție','Respingere'],k===0?0:1,0,at(0)),q('Ce observi după evoluție?',['Magneții se îndepărtează','Magneții se apropie'],k===0?1:0,1,anim()),q('Cum sunt sensurile celor două forțe de interacțiune?',['Opuse','Identice'],0,2,at())];
 case 'compass':return [tt('Determină valoarea unei diviziuni mici de pe scala fixă','°',15,0,at(0)),tt('Cu câte grade s-a rotit carcasa? Citește reperul N pe scala fixă','°',v*15,1,anim(0,.5,3)),tt('Citește abaterea acului față de nordul magnetic, pe scala fixă','°',k?45:0,2,anim(.5,1,3)),q('De ce se orientează acul?',['După câmpul magnetic local','După literele carcasei'],0,3,at())];
 case 'atom':{const e=atomE(k,v);return [tt('Numără protonii din nucleu','',v,0,at(0)),tt('Urmărește schimbarea și numără electronii după evoluție','',e,1,anim()),tt('Cu cât diferă cele două numere? Scade numărul mai mic din cel mai mare','',Math.abs(v-e),2,at()),q('Ce fel de sarcină are particula după schimbare?',['Neutră','Pozitivă','Negativă'],k,3,at())];}
 case 'charge':{
  if(k<5)return [q('Prezici atracție sau respingere?',['Atracție','Respingere'],k===0||k>=3?0:1,0,at(0)),q('După evoluție, ce se observă?',['Apropiere','Depărtare'],k===0||k>=3?0:1,1,anim()),...(k>=3?[q('Corpul inițial neutru își schimbă sarcina totală?',['Da','Nu, electronii se redistribuie'],1,2,at())]:[])];
  if(k===5||k===6)return [tt('Numără electronii corpului A înainte de transfer','',k===5?6:10,0,at(0)),tt('Numără electronii corpului A după transfer','',k===5?4:8,1,anim()),tt('Numără electronii corpului B după transfer','',8,2,at()),tt('Calculează totalul electronilor din cele două corpuri','',k===5?12:16,3,at()),q('Ce sarcină are corpul A după transfer?',['Pozitivă','Negativă','Neutră'],k===5?0:1,4,at())];
  return [tt('Numără electronii din conductorul neutru înainte de apropiere','',6,0,at(0)),tt('Numără electronii conductorului după apropierea corpului încărcat','',6,1,anim()),q('Ce se schimbă în conductorul neutru?',['Sarcina totală','Distribuția electronilor'],1,2,at())];
 }
 case 'current':return k<2?[q('Becul se va aprinde dacă întrerupătorul ajunge în starea aleasă?',['Da','Nu'],k,0,at(0)),q('Există deplasare ordonată susținută a electronilor prin circuit?',['Da','Nu'],k,1,anim()),...(k===0?[q('Care este sensul curentului convențional în circuitul exterior?',['De la + spre −','De la − spre +'],0,2,at()),q('Pe conductorul de jos, electronii merg în ce sens?',['Spre dreapta','Spre stânga'],0,3,at())]:[])]:[q('În ce loc are loc descărcarea reprezentată?',['Între nori','Între nor și sol'],k-2,0,anim()),q('Cum se numește descărcarea nor–sol în lecție?',['Trăsnet','Curent în circuit cu baterie'],0,1,at())];
 case 'circuit':return [q('Care element furnizează energia?',['Becul','Generatorul','Întrerupătorul'],1,0,at(0)),q('Ce se întâmplă cu becul după acționarea întrerupătorului?',['Se aprinde','Se stinge'],k,1,anim()),q('Ce transformă energia electrică în lumină și căldură?',['Consumatorul','Conductorul ideal'],0,2,at())];
 case 'conductor':return [q('Prezici dacă materialul permite trecerea curentului în acest model.',['Da','Nu'],k<4?0:1,0,at(0)),q('Ce observi după închiderea întrerupătorului de test?',['Bec aprins','Bec stins'],k<4?0:1,1,anim()),q('Cum clasifici materialul în condițiile testului?',['Izolator','Conductor'],k<4?1:0,2,at())];
 case 'symbols':return [q('Cum este conectat ampermetrul A?',['În paralel cu becul','În serie cu becul'],1,0,at()),q('Cum este conectat voltmetrul V?',['În paralel cu becul','În serie cu becul'],0,1,at()),tt('Citește indicația ampermetrului din scala mărită','mA',currentI(k,v),2,at()),tt('Transformă intensitatea în amperi','A',currentI(k,v)/1000,3,at()),tt('Citește indicația voltmetrului conectat la bec','V',k?0:4.5,4,at()),tt('Transformă tensiunea în milivolți','mV',k?0:4500,5,at())];
 case 'series':{const n=onCount(k,v),parallel=k>=2;return [tt('Câte becuri sunt montate?','',v,0,at(0)),tt('Câte becuri rămân aprinse după evoluție?','',n,1,anim()),tt('Câte căi complete prin consumatori sunt active?','',parallel?n:n?1:0,2,at()),q('Ce se întâmplă dacă B₂ întrerupe calea sa?',['Se sting toate','Cele din celelalte ramuri pot rămâne aprinse'],parallel?1:0,3,at()),tt('Citește intensitatea prin B₁ pe scala ampermetrului','mA',branchI(k,v),4,at()),tt(parallel?'Calculează intensitatea prin sursă: adună intensitățile ramurilor active identice':'Ce intensitate are curentul prin sursă, pe aceeași cale?','mA',totalI(k,v),5,at()),tt('Verifică rezultatul: citește ampermetrul din calea sursei','mA',totalI(k,v),6,at()),tt('Transformă intensitatea prin sursă în A','A',totalI(k,v)/1000,7,at())];}
 case 'safety':return [
  q('Ce faci mai întâi în situația ilustrată?',k===2?['Caut imediat o clădire sigură','Mă adăpostesc sub un copac izolat']:['Păstrez distanța, nu ating','Încerc să ating sau să mut'],0,0,at(0)),
  q('Care este acțiunea sigură?',k===0?['Repar singur cablul','Anunț un adult']:k===1?['Alertez un adult și apelez 112','Ating persoana aflată posibil sub tensiune']:['Rămân în câmp deschis','Evit copacii izolați și apa'],k===1?0:1,1,at(.4)),
  q('Cum continui?',k===2?['Mă întind pe sol','Rămân într-un loc sigur']:['Intervin asupra instalației','Urmez indicațiile adultului sau ale dispecerului'],1,2,at(.8))];
 default:return [];
 }
}
function field(p){
 let s=T(38,30,'Liniile câmpului magnetic',24);
 for(const d of [38,70,102]){
  for(const sign of [-1,1]){const y=165+sign*d;
   s+=P(`M248 ${165+sign*d/7} C${120-d/3} ${165+sign*d/7} ${155-d/4} ${y} 320 ${y} C${485+d/4} ${y} ${520+d/3} ${165+sign*d/7} 392 ${165+sign*d/7}`,teal,'none',2);
   if(p>.15)s+=A(310,y,331,y,teal);
  }
 }
 s+=pole(248,141,'N')+pole(320,141,'S');
 if(p>.5)s+=A(354,183,286,183,'white');
 s+=T(32,302,'Exterior: linii orientate; interior: continuarea lor.',18);
 return s;
}
function chargeDot(x,y,sign,m=13){return C(x,y,m,sign==='+'?red:blue)+T(x-6,y+5,sign,17,'white')}
function chargeBox(x,title,np,ne){
 let s=R(x,68,252,205,'#f3f7fa',ink)+T(x+12,53,title,20)+T(x+13,97,'Sarcini pozitive fixe',15)+T(x+13,185,'Electroni',15);
 for(let i=0;i<np;i++)s+=chargeDot(x+27+(i%6)*39,118+Math.floor(i/6)*32,'+');
 for(let i=0;i<ne;i++)s+=chargeDot(x+27+(i%6)*39,207+Math.floor(i/6)*32,'−');
 return s;
}
function meter(unit,min,max,step,major,value){
 const x=n=>75+480*(n-min)/(max-min);let s=T(38,41,'Scala '+(unit==='mA'?'ampermetrului':'voltmetrului')+' ('+unit+')',23)+R(49,70,540,200,'#f4f8fa',ink)+L(x(min),177,x(max),177,ink,2);
 for(let i=0;i<=Math.round((max-min)/step);i++){const n=min+i*step,big=Math.abs(n/major-Math.round(n/major))<1e-8,X=x(n);s+=L(X,177,X,big?202:190,ink,big?2:1);if(big)s+=T(X-9,224,f(n),15);}
 s+=L(x(value),111,x(value),177,red,3)+P(`M${x(value)-7} 111 L${x(value)+7} 111 L${x(value)} 125 Z`,red,red)+T(72,251,'Indicatorul roșu marchează citirea.',16);return s;
}
function electronTrack(x,top,right,bottom,p){
 // External metallic path from negative terminal to positive terminal.
 const pts=[[x,178],[x,bottom],[right,bottom],[right,top],[x,top],[x,146]],lengths=pts.slice(1).map((b,i)=>Math.hypot(b[0]-pts[i][0],b[1]-pts[i][1])),total=lengths.reduce((a,b)=>a+b,0);let s='';
 for(let i=0;i<22;i++){let d=((i/22+p)%1)*total;for(let j=0;j<lengths.length;j++){if(d<=lengths[j]){const a=pts[j],b=pts[j+1],q=d/lengths[j],X=a[0]+(b[0]-a[0])*q,Y=a[1]+(b[1]-a[1])*q;
  if(!(Math.abs(X-right)<3&&Math.abs(Y-163)<23)&&!(Y===top&&X>174&&X<242))s+=C(X,Y,4,blue);break;}d-=lengths[j];}}
 return s;
}
function simpleCircuit(mode,k,p){
 const material=mode==='conductor',sym=mode==='symbols',target=material?k<4:k===0,actuated=p>=.5,on=material?actuated&&target:sym?target:actuated?target:!target,closed=material?actuated:sym?target:on;
 const x=80,top=90,bottom=260,right=sym?470:548,lampY=168;
 let s=L(x,top,x,151)+sourceV(x,162)+L(x,173,x,bottom)+L(x,bottom,right,bottom)+L(right,bottom,right,lampY+21)+lamp(right,lampY,on)+L(right,lampY-21,right,top);
 if(material){
  s+=L(x,top,160,top)+sw(160,top,closed)+L(225,top,290,top)+R(290,top-13,118,26,target?'#afc7d1':'#d7c6a9',ink)+L(408,top,right,top)+T(288,top-25,modes.conductor[1][k],17);
  if(!target){s+=L(310,top,388,top,'#b34234',2,'3 6');}
 }else{
  s+=L(x,top,175,top)+sw(175,top,closed);
  if(sym){s+=L(240,top,300,top)+C(321,top,21,'white',ink)+T(313,top+7,'A',20)+L(342,top,right,top);}
  else s+=L(240,top,right,top);
 }
 if(sym){
  s+=C(right,119,4,ink)+C(right,215,4,ink)+L(right,119,570,119)+L(570,119,570,147)+C(570,168,21,'white',ink)+T(562,175,'V',20)+L(570,189,570,215)+L(570,215,right,215);
  s+=T(35,35,'Schemă electrică',22)+T(272,52,'Ampermetru',16)+T(506,245,'Voltmetru',16);
 }else if(mode==='circuit'){
  s+=T(24,43,'Generator',17)+T(150,43,'Întrerupător',17)+T(487,125,'Consumator',16)+T(290,293,'Conductoare',17);
 }else if(mode==='current'&&on){
  s+=electronTrack(x,top,right,bottom,p)+A(285,120,405,120,red)+A(405,230,285,230,red)+A(right-32,123,right-32,212,red)+T(323,140,'I',19,red)+T(171,300,'Puncte albastre: electroni',18,blue);
 }
 if(mode==='conductor'&&on)s+=A(435,116,505,116,teal)+A(400,237,325,237,teal);
 return {s,on,closed};
}
function draw(mode,k,v,p=0,o={}){
 let s='',read='',cap='';const stage=o.stage??0;
 if(mode==='magnet'){
  if(k===3){s=field(p);read='Urmărește săgețile de pe liniile câmpului magnetic.';cap='Linii schematice închise, nu fire reale; exterior N → S, interior S → N. Nu indică valori măsurate ale câmpului.';}
  else{const attract=k===0,left=k===2?'S':'N',right=attract?'S':left,op=x=>x==='N'?'S':'N',sep=40+v*12,shift=p*(attract?-Math.min(40,sep-16):36),gap=sep+shift,lx=320-gap/2-144,rx=320+gap/2;
   s=pole(lx,112,op(left))+pole(lx+72,112,left)+pole(rx,112,right)+pole(rx+72,112,op(right));
   if(p>0)s+=A(lx+72,205,lx+72+(attract?52:-52),205)+A(rx+72,205,rx+72+(attract?-52:52),205);
   s+=T(43,38,'Poli față în față: '+left+' și '+right,22)+T(150,264,'Săgeți egale, cu sensuri opuse',18);
   read='Compară distanța dintre poli înainte și după evoluție.';
   cap='Săgețile arată forțele de interacțiune, egale ca valoare și opuse ca sens. Lungimea nu indică variația numerică a forței; distanța este schematică.';
  }
 }else if(mode==='compass'){
  const cx=230,cy=168,ang=v*15*Math.min(1,p*2),needle=k?45*Math.max(0,2*p-1):0,polar=(r,a)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
  s=T(35,19,'Scală fixă – raportată la nordul magnetic',17)+C(cx,cy,122,'#f2f7fa',ink)+C(cx,cy,91,'white',teal);
  for(let i=0;i<24;i++){const a=i*15,x=polar(121,a),y=polar(i%3===0?108:115,a);s+=L(...x,...y,ink,1);if(i%3===0){const z=polar(137,a);s+=T(z[0]-12,z[1]+4,a+'°',13)}}
  const marker=polar(102,ang);s+=C(...marker,5,gold)+L(cx,cy,...marker,'#8094a0',1,'3 4');
  for(let i=0;i<4;i++){const a=i*90+ang,z=polar(77,a);s+=T(z[0]-7,z[1]+6,['N','E','S','V'][i],19);}
  s+=`<g transform="rotate(${needle} ${cx} ${cy})">${P('M230 97 L220 168 L240 168 Z',red,red,1)}${P('M230 239 L220 168 L240 168 Z',blue,blue,1)}</g>`+C(cx,cy,5,ink);
  s+=A(52,170,52,101,teal)+T(14,86,'Nord',15)+T(21,206,'magnetic',13);
  if(k){const x=505-65*Math.max(0,2*p-1);s+=pole(x,132,'S',56,45)+pole(x+56,132,'N',56,45)+T(454,198,'Magnet',16);s+=A(460,266,460+42*Math.sin(needle*Math.PI/180),266-42*Math.cos(needle*Math.PI/180),teal)+T(401,291,'Câmp local',17);}
  read='Citește mai întâi reperul galben al carcasei, apoi direcția capătului N roșu al acului. Scala exterioară rămâne fixă.';
  cap='Abaterea de 45° în prezența magnetului este o valoare ilustrativă. Câmpul local depinde de orientarea și distanța magnetului; acul nu este solidar cu carcasa.';
 }else if(mode==='atom'){
  const e=p>=.5?atomE(k,v):v;
  s=R(35,67,252,174,'#faeeee',red)+R(353,67,252,174,'#eaf3fa',blue)+T(46,45,'Protoni în nucleu',20)+T(365,45,'Electroni',20);
  for(let i=0;i<v;i++)s+=chargeDot(61+(i%4)*59,105+Math.floor(i/4)*51,'+',19);
  for(let i=0;i<e;i++)s+=chargeDot(377+(i%5)*47,105+Math.floor(i/5)*51,'−',17);
  if(k!==0&&p>0){const x=k===1?492+Math.min(p,1)*90:582-Math.min(p,1)*90;s+=T(382,270,k===1?'Un electron pleacă':'Un electron sosește',18)+A(k===1?491:579,286,x,286,blue);}
  read='Numără separat sarcinile pozitive și negative. Protonii nu se modifică.';
  cap='Tablou de numărare, nu model la scară al atomului; neutronii nu sunt desenați. Semnul sarcinii se stabilește după grupul de particule care este mai numeros.';
 }else if(mode==='charge'){
  if(k<5){
   const neutral=k>=3,sgn=k===2||k===4?'−':'+',sgnB=k===0?'−':sgn,attract=k===0||neutral,delta=p*(attract?53:-36),x=165+delta,y=475-delta;
   s=C(x,145,48,sgn==='+'?red:blue)+T(x-9,154,sgn,30,'white');
   if(neutral){s+=C(y,145,53,'#ecf2f6',ink); // positive lattice stays fixed, electrons redistribute
    for(let i=0;i<6;i++){const xx=y-25+(i%3)*24,Y=130+Math.floor(i/3)*28;s+=T(xx-4,Y,'+',15,red);}
    for(let i=0;i<6;i++){const xx=y-24+(i%3)*24+(sgn==='+'?-10:10)*p,Y=119+Math.floor(i/3)*28;s+=T(xx-4,Y,'−',15,blue);}
    s+=T(y-32,218,'neutru',17);
   }else s+=C(y,145,48,sgnB==='+'?red:blue)+T(y-9,154,sgnB,30,'white');
   if(p>0)s+=A(x,253,x+(attract?55:-55),253)+A(y,253,y+(attract?-55:55),253);
   read='Observă sensul forțelor și variația distanței dintre corpuri.';
   cap=neutral?'Corpul neutru este modelat ca un conductor: electronii mobili se redistribuie, sarcinile pozitive fixe nu se deplasează; sarcina totală rămâne zero.':'Schemă calitativă; sarcinile de același semn se resping, cele de semne opuse se atrag.';
  }else if(k===5||k===6){
   const moved=p>=.5?2:0,na=(k===5?6:10)-moved,nb=6+moved;
   s=chargeBox(25,'Corp A',6,na)+chargeBox(363,'Corp B',6,nb)+A(279,163,360,163,blue)+T(295,143,'2 e⁻',17,blue)+T(55,305,k===5?'Transfer prin frecare':'Transfer la contact',20);
   read='Numără electronii înainte și după transfer; compară totalul celor două corpuri.';
   cap='Model simbolic al unui sistem izolat, cu corpuri inițial neutre la frecare sau A încărcat la contact. Doar electronii se transferă; numărul ales este convențional, nu o măsurare fizică.';
  }else{
   const x=62+120*p;
   s=C(x,155,38,red)+T(x-10,163,'+',28,'white')+R(300,85,275,145,'#edf5f5',ink,12)+T(325,62,'Conductor neutru',20);
   for(let i=0;i<6;i++){const xx=333+i%3*87,Y=127+Math.floor(i/3)*64;s+=chargeDot(xx,Y,'+',14);}
   for(let i=0;i<6;i++){const xx=350+i%3*87-36*p,Y=105+Math.floor(i/3)*64;s+=chargeDot(xx,Y,'−',12);}
   s+=T(330,271,'Electroni mobili',18,blue)+A(465,246,365,246,blue);
   read='Compară numărul de electroni și poziția lor înainte și după apropierea corpului încărcat.';
   cap='Influență în conductor: sarcinile pozitive fixe rămân pe loc; electronii se redistribuie, fără transfer între corpuri.';
  }
 }else if(mode==='current'&&k>=2){
  const cloud=(x,y)=>C(x,y,31,'#b8cbd7')+C(x+35,y-17,41,'#b8cbd7')+C(x+72,y+4,30,'#b8cbd7')+R(x-22,y,116,26,'#b8cbd7');
  s=cloud(90,84)+T(105,39,'Nor',20);
  if(k===2)s+=cloud(418,84)+T(460,39,'Nor',20);
  else{s+=P('M25 242 H615 V286 H25 Z',ink,'#afc8a9')+T(484,279,'Sol',20);}
  if(p>.25)s+=k===2?P('M192 93 L257 75 L240 104 L347 79 L323 107 L395 96',gold,'none',5):P('M145 118 L189 154 L160 165 L213 199 L190 211 L229 242',gold,'none',5);
  read='Identifică locul descărcării electrice luminoase.';
  cap='Schemă de observare, fără reproducerea fenomenului. Trăsnetul este descărcarea dintre nor și sol.';
 }else if(['current','circuit','conductor','symbols'].includes(mode)){
  if(mode==='symbols'&&stage>=2){s=stage<4?meter('mA',0,500,10,100,currentI(k,v)):meter('V',0,6,.5,1,k?0:4.5);read='Citește indicația pe scala mărită; între gradațiile numerotate sunt diviziuni egale.';cap='Indicații ale unui circuit idealizat cu sursă de 4,5 V și consumator compatibil; valoarea intensității este parametru didactic al consumatorului, nu rezultat măsurat într-un aparat real.';}
  else{const a=simpleCircuit(mode,k,p);s=a.s;
   read=mode==='symbols'?'Identifică simbolurile și conexiunile celor două aparate.':mode==='conductor'?'Urmărește întrerupătorul și becul; clasifică materialul după observarea efectului.':'Urmărește legăturile, întrerupătorul și becul.';
   cap=mode==='current'?'Săgeți roșii: curent convențional, de la + la − în circuitul exterior. Puncte albastre: electroni, în sens opus. Viteza animației nu reprezintă viteza reală.':mode==='symbols'?'Ampermetrul și voltmetrul sunt ideale. Simbolurile sunt legate în serie, respectiv în paralel, nu direct între bornele sursei.':mode==='conductor'?'Test la joasă tensiune, într-un model ideal de baterie și bec. Grafitul poate conduce; luminozitatea reală și conductivitatea depind de material. Nu testa la priză.':'Generatorul furnizează energie, întrerupătorul controlează calea, iar consumatorul transformă energia. Model cu sursă și bec compatibili.';
  }
 }else if(mode==='series'&&stage>=4){
  const source=stage>=6;
  s=meter('mA',0,500,10,100,source?totalI(k,v):branchI(k,v))+T(71,95,source?'A în serie cu generatorul':'A₁ în serie cu becul B₁',17);
  read=source?'Citește intensitatea totală din calea sursei.':'Citește intensitatea prin B₁; becurile sunt identice. La paralel, ramurile active identice au aceeași intensitate.';
  cap='Model ideal cu becuri identice, aproximând fiecare bec printr-un element cu rezistență constantă: în paralel ramurile active identice au aceeași intensitate; în serie intensitatea este mai mică când se adaugă becuri. Valorile sunt convenționale, nu citiri de laborator real.';
 }else if(mode==='series'){
  const parallel=k>=2,broken=k%2===1&&p>=.5,n=broken?(parallel?v-1:0):v;
  if(!parallel){
   const y=95,x0=85,x1=555,gap=(x1-x0)/(v+1);
   s=L(x0,y,x0,151)+sourceV(x0,162)+L(x0,173,x0,245)+L(x0,245,x1,245)+L(x1,245,x1,y);
   let prev=x0;
   for(let i=0;i<v;i++){const x=x0+(i+1)*gap,dead=broken&&i===1;s+=L(prev,y,x-21,y)+lamp(x,y,!broken,dead)+T(x-14,y-34,'B'+(i+1),17);prev=x+21;}
   s+=L(prev,y,x1,y);
   if(!broken){s+=A(165,142,255,142,teal)+A(365,218,250,218,teal);
    for(let i=0;i<10;i++){const X=x0+((i/10+p)%1)*(x1-x0);if(!Array.from({length:v},(_,j)=>x0+(j+1)*gap).some(z=>Math.abs(X-z)<24))s+=C(X,y,3,teal);}
   }
  }else{
   const xl=120,xr=535,yb=274,step=173/(v-1);
   s=L(xl,42,xl,yb)+L(xr,42,xr,yb)+L(xl,yb,309,yb)+sourceH(320,yb)+L(331,yb,xr,yb);
   for(let i=0;i<v;i++){const y=42+i*step,dead=broken&&i===1;s+=L(xl,y,299,y)+lamp(320,y,!dead,dead)+L(341,y,xr,y)+C(xl,y,4,ink)+C(xr,y,4,ink)+T(354,y-9,'B'+(i+1),16);if(!dead){s+=A(175,y-11,245,y-11,teal);for(let j=0;j<7;j++){const X=xl+((j/7+p)%1)*(xr-xl);if(Math.abs(X-320)>24)s+=C(X,y,3,teal);}}}
  }
  s+=T(35,319,parallel?'Două noduri comune, ramuri distincte':'O singură cale prin consumatori',18);
  read='Numără becurile și urmărește căile complete ale curentului (săgeți verzi).';
  cap='Becurile aprinse sunt marcate cu galben, B₂ întrerupt are filament discontinuu. Nu sunt simulate luminozități măsurate. Marcajele verzi indică sensul convențional, nu purtători de sarcină. Sursa este ideală, iar circuitul este didactic.';
 }else if(mode==='safety'){
  const idx=Math.min(2,Math.floor(p*3)),labels=[['Păstrează distanța','Nu atinge cablul','Anunță un adult'],['Nu atinge','Apelează 112','Urmează indicațiile'],['Caută adăpost','Evită pericolele','Rămâi în siguranță']][k];
  if(k===0){s=L(90,139,255,139,ink,19)+L(385,139,550,139,ink,19)+L(255,139,286,130,red,5)+L(385,139,355,150,red,5)+T(197,89,'Cablu deteriorat',23);}
  else if(k===1){s=C(256,130,20,gray,ink)+L(277,138,353,159,ink,9)+L(311,149,300,189,ink,6)+L(353,159,400,178,ink,6)+P('M411 120 L469 151 L436 179',red,'none',4)+T(170,69,'Accident electric',23)+R(47,103,64,88,'#f4f8fa',ink,9)+T(54,148,'112',26,teal);}
  else{s=C(270,78,40,'#b8cbd7')+C(320,61,51,'#b8cbd7')+C(380,82,40,'#b8cbd7')+R(232,83,187,29,'#b8cbd7')+P('M330 112 L293 161 L328 158 L301 202',gold,'none',5)+P('M460 147 L512 101 L564 147 V203 H460 Z',ink,'#b4d7c9')+T(439,222,'Adăpost sigur',18);}
  for(let i=0;i<3;i++){const x=37+i*199;s+=R(x,249,185,52,i===idx?'#d8f0ea':gray,i===idx?teal:'none')+T(x+9,280,labels[i],15);}
  read='Exersează recunoașterea pericolului fără să reproduci situația.';
  cap='Activitate de prevenție. Elevii nu intervin asupra instalațiilor și nu ating persoanele aflate posibil în contact cu sursa. În caz de urgență: 112.';
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" role="img" aria-label="Instrument și reprezentare experimentală">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw,investigation,seriesStride:1};
})();
