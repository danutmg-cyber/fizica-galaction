/* Instrumente SVG originale. Indicațiile sunt citibile pe gradații sau afișaje, nu sunt completate în tabel. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.LabInstrumente=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const ink='#173b52',teal='#087d80',blue='#377fae',red='#b34234',gold='#ffd76b',pale='#dbeef2',gray='#7b96a6',dark='#394d61',orange='#d48913';
const L=(x,y,u,z,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${z}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c,st='none',rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${st}"/>`;
const C=(x,y,r,c,st='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${st}" stroke-width="2"/>`;
const T=(x,y,t,size=17,c=ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
const P=(pts,c,st='none')=>`<polygon points="${pts}" fill="${c}" stroke="${st}"/>`;
const A=(x,y,u,z,c=orange,w=2)=>{const a=Math.atan2(z-y,u-x),q=9;return L(x,y,u,z,c,w)+P(`${u},${z} ${u-q*Math.cos(a-.45)},${z-q*Math.sin(a-.45)} ${u-q*Math.cos(a+.45)},${z-q*Math.sin(a+.45)}`,c)};
const ro=x=>String(Number(x.toFixed(2))).replace('.',',');
function digital(x,y,w,value,unit,title){return R(x,y,w,78,'#203c49',ink,12)+R(x+10,y+10,w-20,39,'#e2f5df','none',5)+T(x+w/2,y+39,value,25,'#143c36','middle')+T(x+w/2,y+67,unit,15,'#fff','middle')+T(x+w/2,y-9,title,16,ink,'middle')}
function rulerH(x,y,width,max,step=1,major=10,unit='mm'){
 let s=R(x,y,width,58,'#fcf3d9',ink,4);
 for(let v=0;v<=max;v+=step){const px=x+v*width/max,big=v%major===0;s+=L(px,y,px,y+(big?22:11),ink,big?1.5:1);if(big)s+=T(px,y+42,v,12,ink,'middle')}
 return s+T(x+width/2,y+75,unit,15,ink,'middle')
}
function scaleV(x,top,bottom,min,max,step,major,right=true,unit=''){
 let s=L(x,top,x,bottom,ink,1.3);
 for(let v=min;v<=max+1e-8;v+=step){const y=bottom-(v-min)/(max-min)*(bottom-top),big=Math.abs(v/major-Math.round(v/major))<1e-7;s+=L(x,y,x+(right?1:-1)*(big?12:6),y,ink,big?1.5:.8);if(big)s+=T(x+(right?16:-16),y+4,ro(v),12,ink,right?'start':'end')}
 return s+T(x+(right?15:-15),top-13,unit,14,ink,right?'start':'end');
}
function cylinder(x,bottom,top,value,max=140,label=''){
 const w=82,h=bottom-top,y=bottom-h*value/max;
 let s=R(x,bottom,110,12,gray,ink,3)+R(x+14,top,w,h,'#f1fafc',ink,4)+R(x+15,y,w-2,bottom-y,'#97d8e6');
 s+=`<path d="M${x+15} ${y-3} Q${x+55} ${y+3} ${x+95} ${y-3}" fill="none" stroke="${blue}" stroke-width="2"/>`;
 s+=scaleV(x+96,top,bottom,0,max,2,10,true,'mL')+T(x+55,bottom+34,label,16,ink,'middle');return s;
}
function thermometer(x,top,bottom,min,max,val,label){
 const y=bottom-(val-min)/(max-min)*(bottom-top);
 let s=R(x-13,top-5,26,bottom-top+16,'#f2f7fa',ink,13)+R(x-4,y,8,bottom-y+12,red,'none',4)+C(x,bottom+13,17,red,ink)+scaleV(x+14,top,bottom,min,max,1,5,true,'°C');
 return s+T(x,bottom+46,label,16,ink,'middle');
}
function lamp(x,y,on,broken=false){
 let s=C(x,y,21,on?'#fff0ad':'#edf1f3',ink);
 if(broken)s+=L(x-12,y-12,x-4,y-4,red,2)+L(x+4,y+4,x+12,y+12,red,2)+L(x-12,y+12,x-4,y+4,red,2)+L(x+4,y-4,x+12,y-12,red,2);
 else s+=L(x-12,y-12,x+12,y+12,ink,2)+L(x-12,y+12,x+12,y-12,ink,2);
 return s
}
const sourceH=(x,y)=>L(x-10,y-20,x-10,y+20,ink,3)+L(x+10,y-12,x+10,y+12,ink,4)+T(x-31,y-24,'+',16)+T(x+17,y-24,'−',16);
function draw(v,k,setting,p=0,ready=false){
 const t=v.trials[k],mode=v.mode;let s='',caption='';
 if(mode==='lungime'){
  const x=42,scale=3.1,y=185,left=x+scale*setting,right=left+scale*t.length;
  s+=R(left,110,right-left,65,'#82c4c6',teal,4)+L(left,110,left,y,teal,1,'4 3')+L(right,110,right,y,teal,1,'4 3')+rulerH(x,y,620,200,1,20,'mm');
  s+=T((left+right)/2,100,'Corp',18,ink,'middle')+T(352,30,'Rigla: 1 mm/diviziune',20,ink,'middle');caption='Citește gradația de sub fiecare capăt. Capătul drept poate fi între două marcaje mari; folosește diviziunile de 1 mm.';
 }else if(mode==='arie'){
  const cell=23,x=90,y=55;
  for(let row=0;row<7;row++)for(let col=0;col<14;col++){
   const filled=row<t.h&&col<t.w&&!(row>=t.h-t.cut&&col>=t.w-t.cut);
   s+=R(x+col*cell,y+row*cell,cell,cell,filled?'#83cfc6':'#fff',gray)
  }
  s+=T(490,76,'Pătrat etalon',19,ink,'middle')+R(455,98,70,70,'#fff',ink)+T(490,188,setting+' cm',16,ink,'middle')+T(490,222,'Latura grilei',16,ink,'middle');
  caption='Numără numai pătratele colorate integral. Grila reprezintă latura selectată; desenul nu are scară fizică pe ecran.';
 }else if(mode==='volum'){
  const after=setting+(ready||p>0?t.vol*p:0);
  s+=cylinder(125,262,36,setting,140,'Înainte de scufundare')+cylinder(415,262,36,after,140,'După scufundare');
  if(p>0){const cy=262-24*p;s+=R(441,cy-26*p,42,26*p,dark,ink,4)}
  caption='Diviziune: 2 mL. Citește partea inferioară a meniscului. Corpul din dreapta este complet scufundat la final.';
 }else if(mode==='perioada'){
  const pivotX=235,pivotY=55,len=185,angle=.28*Math.cos(2*Math.PI*setting*p),bx=pivotX+len*Math.sin(angle),by=pivotY+len*Math.cos(angle);
  s+=L(125,55,345,55,ink,4)+C(pivotX,pivotY,5,ink)+L(pivotX,pivotY,bx,by,ink,3)+C(bx,by,18,blue,ink)+L(pivotX,pivotY,pivotX,pivotY+len,gray,1,'5 4');
  s+=digital(440,98,220,ro(setting*t.T*p),'s','Cronometru simulat')+T(550,210,'Oscilații complete: '+Math.floor(setting*p+1e-8),18,ink,'middle');
  caption='Animația este accelerată pe ecran; cronometrul arată timpul simulat. O oscilație completă revine la starea inițială.';
 }else if(mode==='viteza'){
  const x=45,scale=5,travel=setting*p,cart=x+scale*travel;
  s+=L(x,150,645,150,ink,4)+R(cart-16,108,32,28,teal,ink,4)+C(cart-9,144,7,dark)+C(cart+9,144,7,dark)+rulerH(x,163,600,120,5,20,'cm');
  const duration=setting===t.d?t.time:Math.round(setting/t.speed*100)/100;
  s+=digital(270,260,180,ro(duration*p),'s','Timp simulat');
  caption='Pista are gradații de 5 cm; animația este accelerată, iar cronometrul indică durata simulată.';
 }else if(mode==='densitate'){
  const sample=v.trials[Math.max(0,Math.min(v.trials.length-1,setting-1))];
  s+=R(50,130,200,15,gray,ink,4)+R(65,145,170,100,pale,ink,9)+R(120,100,60,30,dark,ink,4)+digital(80,170,140,p>0?ro(sample.mass):'0','g','Balanță');
  s+=cylinder(330,260,45,sample.initial,100,'Înainte')+cylinder(530,260,45,sample.initial+sample.vol*p,100,'După');
  if(p>0)s+=R(557,235,35,25,dark,ink,3);
  caption='Balanță cu indicație în g; cilindri cu diviziuni de 2 mL. Sunt două citiri de nivel, nu volumul înscris direct.';
 }else if(mode==='elastic'){
  const force=setting/100,elong=setting/50*(t.elong/(t.mass/50)),L0=t.L0,top=45,scale=1.5,Y=top+(L0+elong*p)*scale;
  s+=L(70,top,410,top,ink,4)+L(225,top,225,top+8,ink,2);
  let pts=`225,${top+8}`;for(let z=1;z<=16;z++)pts+=` ${225+(z%2?13:-13)},${top+8+(Y-top-16)*z/17}`;pts+=` 225,${Y}`;
  s+=`<polyline points="${pts}" fill="none" stroke="${teal}" stroke-width="3"/>`+R(205,Y,40,25,gray,ink,3)+L(260,top+L0*scale,365,top+L0*scale,gray,1,'5 3')+L(245,Y,365,Y,red,1,'5 3');
  // Scale zero is at the suspension point and increases downwards.
  s+=R(370,top,56,240,'#fcf3d9',ink,4);
  for(let mm=0;mm<=160;mm+=1){const yy=top+mm*scale;s+=L(370,yy,370+(mm%20===0?17:mm%5===0?12:6),yy,ink,1);if(mm%20===0)s+=T(390,yy+4,mm,12);}
  s+=T(398,307,'mm',15,ink,'middle')+digital(470,125,185,ro(force*p),'N','Dinamometru');
  caption='Linia gri marchează lungimea inițială; cea roșie lungimea cu sarcină. Rigla are diviziuni de 1 mm; citește indicația dinamometrului în N.';
 }else if(mode==='termic'){
  let initial=v.trials[0],eq=t.eq,delta=(initial.hot-initial.cold)/2;
  const time=setting,d=time<=2?delta*(1-time/4):delta/2*Math.max(0,(6-time)/4),hot=eq+d,cold=eq-d;
  s+=R(85,62,220,230,'#f9e1d6',red,12)+R(415,62,220,230,'#d7eaf6',blue,12);
  s+=thermometer(185,55,254,0,60,hot,'Corp inițial cald')+thermometer(515,55,254,0,60,cold,'Corp inițial rece');
  if(d>0)s+=A(310,150,410,150,orange,3);else s+=T(360,150,'=',28,teal,'middle');
  s+=T(360,44,'Moment: '+setting+' min',18,ink,'middle');caption='Termometre cu gradație de 1 °C. Săgeata arată sensul transferului de energie; model idealizat, nu predicție a unei legi de răcire.';
 }else if(mode==='topire'){
  const first=v.trials[0],last=v.trials[3],temp=setting<=t.start?first.T*(1-setting/t.start):setting<=t.end?0:(last.T*Math.min(1,(setting-t.end)/3));
  s+=thermometer(425,52,268,-10,20,temp,'Termometru')+R(100,111,200,166,'#e5f6fa',ink,12);
  if(setting<t.end){const count=setting<=t.start?5:Math.max(1,Math.ceil(5*(t.end-setting)/(t.end-t.start)));for(let z=0;z<count;z++)s+=R(118+z%3*52,180+Math.floor(z/3)*40,42,34,'#c7e9f4',blue,5);}
  if(setting>=t.start)s+=R(102,228,196,47,'#9bd8e7');
  s+=T(200,100,setting<t.start?'Gheață':setting<t.end?'Gheață și apă':'Apă lichidă',18,ink,'middle')+T(200,306,'t = '+setting+' min',18,ink,'middle');
  caption='Gradația termometrului este de 1 °C. Momentele de la începutul și sfârșitul topirii sunt alese de protocol; desenul de stare este schematic.';
 }else if(mode==='busola'){
  const x=360,y=168,r=124;
  s+=C(x,y,r+5,'#eef5f8',ink)+C(x,y,r-34,'white',teal);
  for(let angle=0;angle<360;angle+=10){const z=(angle+setting)*Math.PI/180,big=angle%30===0;s+=L(x+(r-4)*Math.sin(z),y-(r-4)*Math.cos(z),x+(r-(big?18:11))*Math.sin(z),y-(r-(big?18:11))*Math.cos(z),ink,big?2:1);if(big)s+=T(x+(r-29)*Math.sin(z),y-(r-29)*Math.cos(z)+4,angle,12,ink,'middle');}
  s+=P('360,78 348,168 372,168',red,red)+P('360,258 348,168 372,168',blue,blue)+C(x,y,6,ink)+T(376,103,'N',17,red);
  s+=A(120,180,120,91,teal,3)+T(120,78,'Nord magnetic',15,ink,'middle')+T(360,325,'Rotire orară: '+setting+'°',17,ink,'middle');
  caption='Scala carcasei se rotește, acul rămâne fix în câmpul reprezentat. Diviziuni de 10°; cifra 0 corespunde direcției N a carcasei.';
 }else if(mode==='conductor'){
  let on=p>=1&&setting===t.setup&&t.I>0;
  s+=L(90,85,270,85)+R(270,72,115,26,'#b8cbd0',ink,3)+L(385,85,480,85)+L(480,85,480,155)+lamp(480,176,on)+L(480,197,480,270)+L(480,270,300,270)+sourceH(290,270)+L(280,270,90,270)+L(90,270,90,85);
  s+=T(327,59,v.range.options[setting]||'Probă',18,ink,'middle')+T(290,308,'Baterie virtuală',15,ink,'middle')+C(90,176,22,'white',ink)+T(90,183,'A',18,ink,'middle')+digital(520,158,177,p>=1&&setting===t.setup?t.I:'—','mA','Indicație A');
  caption='Circuit didactic închis cu probă inserată. Indicațiile ampermetrului sunt valori ale modelului, nu proprietăți măsurate ale materialelor reale.';
 }else if(mode==='serie'){
  const count=setting,parallel=t.kind!=='serie intact',broken=t.kind.includes('întrerupt'),on=p>=1;
  if(!parallel){
   const y=100,x0=65,x1=475,gap=(x1-x0)/(count+1);let prev=x0;
   s+=L(x0,y,x0,265)+L(x1,y,x1,265);
   for(let z=0;z<count;z++){const x=x0+(z+1)*gap;s+=L(prev,y,x-21,y)+lamp(x,y,on)+T(x,y-34,'B'+(z+1),15,ink,'middle');prev=x+21}
   s+=L(prev,y,x1,y);
  }else{
   const xl=65,xr=475,dy=168/(count-1);s+=L(xl,45,xl,265)+L(xr,45,xr,265);
   for(let z=0;z<count;z++){const y=45+z*dy,dead=broken&&z===1;s+=L(xl,y,249,y)+lamp(270,y,on&&!dead,dead)+L(291,y,xr,y)+C(xl,y,3,ink)+C(xr,y,3,ink)+T(306,y-9,'B'+(z+1),15);}
  }
  s+=L(65,265,190,265)+C(211,265,21,'white',ink)+T(211,272,'A',18,ink,'middle')+L(232,265,330,265)+sourceH(340,265)+L(350,265,475,265);
  s+=digital(520,136,180,p>=1&&setting===t.count?t.I:'—','mA','Curent total');
  caption='Becurile sunt identice, sursa aproximativ ideală. A este în serie cu sursa; desenul indică numărul de căi și becurile aprinse, nu luminozități măsurate.';
 }else if(mode==='umbra'){
  const xs=55,xe=515,xc=xs+setting*4.6,y=145,h=t.h,ys=2,H=h*100/setting;
  s+=P(`${xc},${y-h*ys/2} ${xe},${y-H*ys/2} ${xe},${y+H*ys/2} ${xc},${y+h*ys/2}`,dark,'none')+L(xs,y,xe,y-H*ys/2,orange,1.4)+L(xs,y,xe,y+H*ys/2,orange,1.4)+C(xs,y,6,gold,orange)+R(xc-3,y-h*ys/2,6,h*ys,dark)+R(xe,y-H*ys/2,8,H*ys,dark)+L(xe,30,xe,270,gray,2);
  s+=T(xs,280,'Sursă',15,ink,'middle')+T(xc,280,'Obiect',15,ink,'middle')+T(xe,280,'Ecran',15,ink,'middle')+T(220,310,'D = 100 cm; x = '+setting+' cm',16,ink,'middle');
  // Two independently scaled measuring rulers, zero aligned to lower end.
  const scale1=10,scale2=Math.min(9,220/Math.max(H+5,20));
  s+=R(565,263-h*scale1,12,h*scale1,teal)+scaleV(578,263-18*scale1,263,0,18,1,2,true,'cm')+T(565,291,'Corp',13,ink,'middle');
  const max=Math.ceil((H+3)/5)*5,sy=263-max*scale2;
  s+=R(645,263-H*scale2,11,H*scale2,dark)+scaleV(657,sy,263,0,max,1,max>30?10:5,true,'cm')+T(650,291,'Umbră',13,ink,'middle');
  caption='Sursă punctiformă; cele două rigle din dreapta au scări grafice diferite, fiecare cu zero la baza corpului sau umbrei.';
 }else if(mode==='optica'){
  const cx=360,cy=170,r=130,iAngle=setting,knd=t.kind,incident=iAngle*Math.PI/180;
  s+=R(35,cy,650,150,knd==='oglindă'?'#dce4e8':knd==='aer → apă'?'#d5eff9':'#f1f5f8');
  if(knd==='apă → aer')s+=R(35,20,650,150,'#d5eff9');
  s+=C(cx,cy,r,'none',gray)+L(35,cy,685,cy,ink,3)+L(cx,20,cx,320,gray,1,'5 4')+T(cx+10,25,'Normală',15);
  for(let half of [0,1])for(let sign of [-1,1])for(let deg=0;deg<=90;deg++){
   if(deg===0&&sign===1)continue;const a=deg*Math.PI/180,big=deg%10===0,dir=half?1:-1;
   let px=cx+sign*r*Math.sin(a),py=cy+dir*r*Math.cos(a),q=r-(big?10:4);
   s+=L(px,py,cx+sign*q*Math.sin(a),cy+dir*q*Math.cos(a),gray,big?1.2:.6);
   if(big&&deg!==90)s+=T(cx+sign*(r+15)*Math.sin(a),cy+dir*(r+15)*Math.cos(a)+4,deg,11,ink,'middle');
  }
  const len=130;s+=A(cx-len*Math.sin(incident),cy-len*Math.cos(incident),cx,cy,orange,3);
  if(knd==='oglindă')s+=A(cx,cy,cx+len*Math.sin(incident),cy-len*Math.cos(incident),teal,3);
  else {
   const ratio=(knd==='aer → apă'?1/1.33:1.33)*Math.sin(incident);
   if(ratio>1)s+=A(cx,cy,cx+len*Math.sin(incident),cy-len*Math.cos(incident),teal,3);
   else{const ri=Math.round(Math.asin(ratio)*180/Math.PI)*Math.PI/180;s+=A(cx,cy,cx+len*Math.sin(ri),cy+len*Math.cos(ri),blue,3);s+=L(cx,cy,cx+len*Math.sin(incident),cy-len*Math.cos(incident),'#b2bec6',1)}
  }
  s+=T(38,42,knd==='apă → aer'?'Apă':'Aer',16)+T(38,312,knd==='oglindă'?'Oglindă':knd==='aer → apă'?'Apă':'Aer',16)+T(620,39,'Incidentă',15,orange,'middle')+T(620,61,knd==='oglindă'?'Reflectată':'Refractată',15,knd==='oglindă'?teal:blue,'middle');
  caption='Discul are gradații de 1° și marcaje la 10°. Prelungirea razei până la scală indică unghiul; în modelul refracției folosim indici 1 și 1,33, cu citire la grad întreg.';
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 340" role="img" aria-label="Instrument virtual">${s}</svg>`,caption};
}
return {draw};
});
