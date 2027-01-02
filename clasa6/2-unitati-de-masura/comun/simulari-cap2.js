/* Activități experimentale formative, fără dependențe externe. */
(()=>{'use strict';
const modes={
 ruler:['Poziția inițială',['La zero','La 2 cm'],'Lungime',2,8,6],
 area:['Formă',['Dreptunghi','Formă neregulată'],'Coloane',2,6,4],
 volume:['Vas gradat',['Vas A','Vas B'],'Volum',5,25,15],
 timer:['Moment inițial',['Cronometru pornit de la zero','Cronometru pornit anterior'],'Durată',2,10,7],
 errors:['Direcția privirii oblice',['Din dreapta','Din stânga'],'Lungime',3,8,6],
 average:['Unitatea citirilor',['Centimetri','Milimetri'],'Citire',9,13,11],
 dimensions:['Mărime',['Aria bazei','Volum'],'Lungime',2,6,4]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',pale='#b2dfdf';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}"/>`;
const T=(x,y,t,z=20,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c=ink,f='none',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const f=n=>Number(n.toFixed(2)).toLocaleString('ro-RO');
const rnd=n=>Math.round((n+Number.EPSILON)*100)/100;
function data(mode,k,v){
 if(mode==='ruler'){const a=k*2,b=rnd(a+v-.3);return {a,b,length:rnd(b-a)}}
 if(mode==='area'){const whole=3*(v-(k?1:0)),parts=k?3:0;return {whole,parts,area:whole+parts/2}}
 if(mode==='volume'){const initial=k?45:35;return {initial,final:initial+v,volume:v}}
 if(mode==='timer'){const period=[1.5,2,2.5][v%3],n=4,start=k?12:0,duration=n*period;return {start,duration,n,period,end:start+duration}}
 if(mode==='errors'){const ref=v-.2,apparent=rnd(ref+(k?.5:-.5));return {ref,apparent,error:.5,relative:rnd(50/ref)}}
 if(mode==='average'){
  const sets=[[0,0,1,3],[0,1,1,2],[0,1,2,3]],raw=sets[v%3].map(x=>v-2+x),scale=k?1:.1;
  const vals=raw.map(x=>rnd(x*scale)),mean=vals.reduce((a,b)=>a+b)/4,deltas=vals.map(x=>Math.abs(x-mean)),err=deltas.reduce((a,b)=>a+b)/4;
  return {vals,mean,deltas,err,unit:k?'mm':'cm'}
 }
 return {length:v,width:3,height:2,area:v*3,volume:v*6};
}
const task=(label,unit,answer,stage,extra={})=>({label,unit,answer,stage,...extra});
function investigation(mode,k,v){
 const d=data(mode,k,v),t=task;
 switch(mode){
 case 'ruler':return [t('Citește gradația capătului stâng','cm',d.a,0),t('Citește gradația capătului drept','cm',d.b,1),t('Calculează lungimea: x₂ − x₁','cm',d.length,2)];
 case 'area':return [t('Numără pătratele complet acoperite','',d.whole,0),...(k?[t('Numără pătratele acoperite parțial','',d.parts,1)]:[]),t(k?'Estimează aria la cea mai apropiată jumătate de cm² (abatere acceptată: 0,5 cm²)':'Calculează aria','cm²',d.area,2,k?{tolerance:.5,increment:.5}:{})];
 case 'volume':return [t('Citește volumul inițial la baza meniscului','mL',d.initial,0,{eye:true}),t('Citește volumul final la baza meniscului','mL',d.final,1,{eye:true}),t('Calculează volumul solidului: V₂ − V₁','cm³',d.volume,2)];
 case 'timer':return [t('Citește momentul inițial','s',d.start,0),t('Urmărește pendulul până la oprire și citește momentul final','s',d.end,1,{animate:true,duration:d.duration}),t('Câte oscilații complete ai observat? Poți revedea animația.','',d.n,2,{animate:true,duration:d.duration}),t('Calculează intervalul Δt = t₂ − t₁','s',d.duration,3),t('Calculează perioada T = Δt / N','s',d.period,4)];
 case 'errors':return [t('Citește perpendicular: valoarea de referință','cm',d.ref,0),t('Citește indicația aparentă pe linia roșie','cm',d.apparent,1),t('Calculează eroarea absolută: numărul mai mare minus cel mai mic','cm',d.error,2),t('Calculează eroarea relativă în procente (două zecimale)','%',d.relative,2)];
 case 'average':return [...d.vals.map((a,i)=>t('Citește poziția punctului '+(i+1),d.unit,a,i)),t('Calculează media celor patru citiri (două zecimale)',d.unit,rnd(d.mean),4),...d.deltas.map((a,i)=>t('Calculează abaterea citirii '+(i+1)+' față de media exactă (două zecimale)',d.unit,rnd(a),5+i)),t('Calculează abaterea medie (două zecimale)',d.unit,rnd(d.err),9)];
 case 'dimensions':return [t('Numără unitățile de lungime','cm',d.length,0),t('Numără unitățile de lățime','cm',d.width,1),...(k?[t('Numără unitățile de înălțime','cm',d.height,2)]:[]),t(k?'Calculează volumul: L × l × h':'Calculează aria: L × l',k?'cm³':'cm²',k?d.volume:d.area,3)];
 default:return [];
 }
}
function draw(mode,k,v,p=0,opts={}){let s='',read='',cap='';const d=data(mode,k,v),stage=opts.stage??0,eye=opts.eye??0;
 if(mode==='ruler'){
  const scale=51,x=55+d.a*scale,y=55+d.b*scale;
  s=R(42,183,550,82,'#f8eab2',ink)+R(x,120,y-x,32,teal);
  for(let i=0;i<=100;i++){const X=55+i*5.1;s+=L(X,183,X,183+(i%10===0?36:i%5===0?24:12),ink,i%10===0?2:1);if(i%10===0)s+=T(X-5,250,i/10,15)}
  s+=T(601,251,'cm',14)+L(x,152,x,183,stage===0?red:blue,2,'4 3')+L(y,152,y,183,stage===1?red:blue,2,'4 3');
  read='Citește ambele capete și scade gradația mai mică din cea mai mare.';cap='Diviziunea riglei este 1 mm = 0,1 cm.';
 }else if(mode==='area'){
  const x=125,y=80,sz=60,right=x+v*sz,last=right-sz,bottom=y+3*sz;
  // Fiecare curbă în S are simetrie centrală în pătratul său: acoperă exact jumătate.
  const path=k?`M${x} ${y} H${last} C${last+6} ${y+24} ${right-6} ${y+36} ${right} ${y+60} C${right-6} ${y+84} ${last+6} ${y+96} ${last} ${y+120} C${last+6} ${y+144} ${right-6} ${y+156} ${right} ${bottom} H${x} Z`:`M${x} ${y} H${right} V${bottom} H${x} Z`;
  s=P(path,teal,pale,3);
  for(let i=0;i<=v;i++)s+=L(x+i*sz,y,x+i*sz,bottom,ink,1);
  for(let i=0;i<=3;i++)s+=L(x,y+i*sz,right,y+i*sz,ink,1);
  s+=T(x,44,'Fiecare pătrat: 1 cm²',22)+L(x,273,x+sz,273,blue,2)+L(x,267,x,279,blue)+L(x+sz,267,x+sz,279,blue)+T(x+5,296,'1 cm',16);
  read=k?'Separă pătratele întregi de cele parțiale. Estimează fracțiunile, apoi adună.':'Numără pătratele întregi sau înmulțește numărul pe rând cu numărul de rânduri.';
  cap=k?'Conturul curbat traversează fiecare dintre ultimele trei pătrate aproximativ pe jumătate.':'Suprafață dreptunghiulară pe caroiaj.';
 }else if(mode==='volume'){
  const level=stage===0?d.initial:d.final,bottom=320,scale=3,y=bottom-level*scale,left=190,right=370,mid=280,h=v*scale*(right-left)/100;
  // Curba are baza exact la y: la mijloc, media ponderată a cotelor este y.
  s=P(`M${left} ${y-9} Q${mid} ${y+9} ${right} ${y-9} V${bottom} H${left} Z`,'none','#abd9ed')+P(`M${left} ${y-9} Q${mid} ${y+9} ${right} ${y-9}`,blue,'none',3);
  if(stage===0)s+=R(473,155-h/2,100,h,'#7b8b92',ink)+T(450,242,'Corp separat',17);
  else s+=R(230,bottom-h-5,100,h,'#687b86',ink);
  s+=P('M190 65 V320 H370 V65',ink,'none',3);
  for(let i=0;i<=80;i++){const yy=bottom-i*scale;s+=L(right-(i%10===0?27:i%5===0?18:8),yy,right,yy,ink,1);if(i%10===0)s+=T(382,yy+5,i,14)}
  s+=T(379,62,'mL',16);
  const ey=y+(eye===1?-36:eye===2?36:0),sx=right,ap=y+(y-ey)*(sx-mid)/(mid-72);
  // Linia de vizare trece prin baza meniscului și intersectează planul scării.
  s+=C(72,ey,9,ink)+L(72,ey,mid,y,red,2,'5 4')+L(mid,y,sx,ap,red,2,'5 4')+C(mid,y,3,blue);
  read=eye?'Privirea este oblică. Așază ochiul la nivelul bazei meniscului înainte să validezi citirea.':stage===0?'Citește nivelul apei înainte de introducerea corpului.':'Corpul este complet scufundat; citește noul nivel.';
  cap='Diviziunea cilindrului este 1 mL. Meniscul apei este concav; citirea se face la partea sa inferioară. Model schematic, nu măsurătoare fizică reală.';
 }else if(mode==='timer'){
  const q=stage===0?0:(stage===1||stage===2)?p:1,now=d.start+d.duration*q,theta=.52*Math.cos(2*Math.PI*d.n*q),cx=315,cy=65,l=175,bx=cx+l*Math.sin(theta),by=cy+l*Math.cos(theta);
  s=R(30,22,180,65,'#e5f3ed',ink)+T(49,62,f(now)+' s',32)+T(35,110,'Cronometru',17)+L(270,65,360,65,ink,4)+L(cx,cy,cx,250,blue,1,'4 5')+L(cx,cy,bx,by,ink,3)+C(bx,by,17,teal)+C(cx,cy,5,ink);
  s+=L(cx+l*Math.sin(.52),cy+l*Math.cos(.52)+20,cx+l*Math.sin(.52),272,red,2,'4 3')+T(368,292,'Reper de plecare',17);
  read=stage===0?'Observă momentul inițial.':(stage===1||stage===2)&&q<1?'Urmărește oscilațiile până la oprire și numără revenirile complete la reper.':'Pendulul s-a oprit în reprezentarea didactică. Folosește citirile consemnate.';
  cap='O oscilație completă: revenirea în poziția de plecare, după parcurgerea traseului dus–întors. Model sinusoidal idealizat.';
 }else if(mode==='errors'){
  const scale=51,x=55,end=x+d.ref*scale,objectY=145,rulerY=245,eyeY=45,oblique=stage>0,ex=end+(oblique?(k?-25.5:25.5):0),ap=end+(end-ex)*(rulerY-objectY)/(objectY-eyeY);
  s=R(42,rulerY,550,82,'#f8eab2',ink)+R(x,110,end-x,35,teal);
  for(let i=0;i<=100;i++){const xx=x+i*5.1;s+=L(xx,rulerY,xx,rulerY+(i%10===0?35:i%5===0?23:11),ink,i%10===0?2:1);if(i%10===0)s+=T(xx-5,313,i/10,15)}
  s+=T(601,313,'cm',14)+C(ex,eyeY,11,ink)+L(ex,eyeY,end,objectY,red,2,'5 4')+L(end,objectY,ap,rulerY,red,2,'5 4')+L(end,objectY,end,rulerY,blue,1,'3 5')+C(ap,rulerY,4,red);
  read=oblique?'Linia roșie arată citirea aparentă; albastrul arată proiecția perpendiculară.':'Linia de vizare este perpendiculară pe riglă.';
  cap='Paralaxa apare când reperul și gradația nu se află în același plan, iar privirea este oblică. Distanțele verticale sunt exagerate pentru claritate.';
 }else if(mode==='average'){
  const min=rnd(Math.min(...d.vals)),step=k?1:.1,mi=a=>115+(a-min)/step*95;
  s=T(40,28,'Citiri repetate ('+d.unit+')',21)+L(110,248,530,248);
  for(let i=0;i<=4;i++){const val=rnd(min+i*step);s+=L(mi(val),46,mi(val),248,'#b9d1da',1,'3 4')+T(mi(val)-10,275,f(val),15)}
  d.vals.forEach((a,i)=>{const yy=62+i*45;s+=T(40,yy+5,'x'+(i+1),17)+C(mi(a),yy,stage===i?9:6,stage===i?red:teal)+L(mi(a),yy+10,mi(a),248,teal,1,'4 4')});
  if(stage>=5)s+=L(mi(d.mean),42,mi(d.mean),248,red,3)+T(42,310,'Linia roșie: media exactă',18,red);
  read=stage<4?'Citește pozițiile celor patru puncte pe aceeași scară.':stage===4?'Calculează media aritmetică din tabel.':'Compară distanțele dintre fiecare punct și media exactă.';
  cap='Păstrează media exactă în calcule; introdu răspunsurile rotunjite la două zecimale. Abaterea se calculează scăzând numărul mai mic din cel mai mare.';
 }else if(mode==='dimensions'){
  // Baza are 3 rânduri, înălțimea corpului două unități. Proiecția oblică folosește vector constant.
  const x=125,y=85,sz=47,w=v*sz,dep=d.width,dx=24,dy=-18;
  if(k){
   const h=d.height*sz,base=245,top=base-h,xx=x+dep*dx,yy=top+dep*dy;
   s+=P(`M${x} ${top} l${dep*dx} ${dep*dy} h${w} l${-dep*dx} ${-dep*dy} Z`,ink,'#d7e8ef')+P(`M${x+w} ${top} l${dep*dx} ${dep*dy} v${h} l${-dep*dx} ${-dep*dy} Z`,ink,'#89b9c9');
   for(let i=0;i<=v;i++)s+=L(x+i*sz,top,xx+i*sz,yy,ink,1);
   for(let i=0;i<=dep;i++){s+=L(x+i*dx,top+i*dy,x+w+i*dx,top+i*dy,ink,1)+L(x+w+i*dx,top+i*dy,x+w+i*dx,base+i*dy,ink,1)}
   for(let j=0;j<d.height;j++)for(let i=0;i<v;i++)s+=R(x+i*sz,top+j*sz,sz,sz,pale,ink);
   for(let j=1;j<d.height;j++)s+=L(x+w,top+j*sz,x+w+dep*dx,top+j*sz+dep*dy,ink,1);
   s+=T(x,285,'Lungime',18)+T(x+w+dep*dx-24,yy-12,'Lățime',17)+T(x-110,top+45,'Înălțime',17);
  }else{
   for(let j=0;j<dep;j++)for(let i=0;i<v;i++)s+=R(x+i*sz,y+j*sz,sz,sz,pale,ink);
   s+=T(x,260,'Lungime',18)+T(14,150,'Lățime',18);
  }
  s+=T(45,34,k?'Fiecare cub are muchia de 1 cm.':'Fiecare pătrat are latura de 1 cm.',21);
  read=k?'Numără unitățile pe cele trei direcții ale paralelipipedului.':'Numără unitățile pe laturile dreptunghiului.';
  cap=k?'Reprezentarea este în perspectivă; numără muchiile unitate, nu măsura lungimea lor pe ecran.':'Rezultatul se calculează din lungimile măsurate în aceeași unitate.';
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" role="img" aria-label="Instrument sau reprezentare experimentală">${s}</svg>`,read,cap};
}
function summary(mode,k,v){
 if(mode!=='average')return '';
 const {mean,err,unit}=data(mode,k,v),fmt=n=>rnd(n).toLocaleString('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
 return 'Rezultatul măsurării: ('+fmt(mean)+' ± '+fmt(err)+') '+unit+'.';
}
window.LessonScenes={modes,draw,investigation,data,summary};
})();
