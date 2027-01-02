/* Investigații de optică geometrică. Modele locale; mărimi și scări precizate în fiecare scenă. */
(()=>{'use strict';
const modes={
 light:['Material',['Transparent','Translucid','Opac'],'Distanța sursă–material (cm)',15,70,40],
 propagation:['Model',['Fascicul paralel','Fascicul divergent','Fascicul convergent','Trei orificii','Cameră obscură'],'Serie',0,5,2],
 shadow:['Sursă',['Punctiformă','Întinsă (4 cm)'],'Serie',0,3,1],
 eclipse:['Model',['Eclipsă de Soare (umbră)','Eclipsă de Lună','Eclipsă de Soare (antumbră)'],'Serie',0,3,0],
 optics:['Situație',['Reflexie pe oglindă','Imagine în oglindă','Aer → apă','Apă → aer'],'Serie',0,11,4]
};
const ink='#15394b',blue='#2578a4',orange='#d48913',teal='#087d80',gold='#ffd76b',red='#b34234',dark='#263952',gray='#7591a1',grid='#d7e5ea';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c,stroke='none',rx=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${c}" stroke="${stroke}" rx="${rx}"/>`;
const T=(x,y,t,z=17,c=ink,anchor='start')=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" text-anchor="${anchor}" fill="${c}">${t}</text>`;
const C=(x,y,r,c,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const P=(pts,c,stroke='none',opacity=1)=>`<polygon points="${pts}" fill="${c}" stroke="${stroke}" opacity="${opacity}"/>`;
const G=(x,y,u,z,c=orange,w=2)=>{const a=Math.atan2(z-y,u-x),q=Math.min(8,Math.hypot(u-x,z-y)*.65);return L(x,y,u,z,c,w)+P(`${u},${z} ${u-q*Math.cos(a-.45)},${z-q*Math.sin(a-.45)} ${u-q*Math.cos(a+.45)},${z-q*Math.sin(a+.45)}`,c)};
const ro=x=>String(Number(x.toFixed(2))).replace('.',','),rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI;
const tt=(label,unit,answer,stage,extra={})=>({label,unit,answer,stage,...extra}),anim=(from=0,to=1,duration=3)=>({animate:true,from,to,duration}),q=(label,options,answer,stage,extra={})=>tt(label,'',answer,stage,{options,...extra}),at=(position=1)=>({position});
const shadowDist=v=>[25,40,50,80][v],camDist=v=>20+10*v,angle=v=>[0,12,20,27,34,40,45,48,50,59,70,74][v],mirrorDist=v=>10+5*v;
const shadowSizes=(k,v)=>{const x=shadowDist(v),m=100/x,h=10*m,extra=k?4*(m-1):0;return{x,inner:h-extra,outer:h+extra}};
function refract(k,v){const i=angle(v),n1=k===2?1:1.33,n2=k===2?1.33:1,arg=n1*Math.sin(rad(i))/n2;return {i,r:arg>1?null:deg(Math.asin(arg)),critical:k===3?deg(Math.asin(n2/n1)):null}}
/* Exact common tangents of the schematic circular cross-sections. */
function tangents(S,O,inner=false){
 const dx=O.x-S.x,dy=O.y-S.y,d=Math.hypot(dx,dy),ex=dx/d,ey=dy/d,a=(S.r+(inner?O.r:-O.r))/d,b=Math.sqrt(1-a*a);
 return [-1,1].map(sign=>{const nx=a*ex-sign*b*ey,ny=a*ey+sign*b*ex;
  return {a:{x:S.x+S.r*nx,y:S.y+S.r*ny},b:{x:O.x+(inner?-1:1)*O.r*nx,y:O.y+(inner?-1:1)*O.r*ny}}});
}
const yAt=(l,x)=>l.a.y+(l.b.y-l.a.y)*(x-l.a.x)/(l.b.x-l.a.x);
function eclipseModel(k,v,p){
 const lunar=k===1,S={x:65,y:145,r:lunar?36:44},O={x:245,y:145,r:lunar?26:k===2?17:28},target={x:475,y:145,r:lunar?7:30};
 const off=(lunar?[0,14,42,120]:[0,8,25,70])[v],d=(1-p)*(lunar?120:90)+p*off;
 if(lunar)target.y+=d;else O.y-=d;
 const ext=tangents(S,O),int=tangents(S,O,true),apex={x:(ext[1].a.y-ext[0].a.y+(ext[0].b.y-ext[0].a.y)/(ext[0].b.x-ext[0].a.x)*ext[0].a.x-(ext[1].b.y-ext[1].a.y)/(ext[1].b.x-ext[1].a.x)*ext[1].a.x)/((ext[0].b.y-ext[0].a.y)/(ext[0].b.x-ext[0].a.x)-(ext[1].b.y-ext[1].a.y)/(ext[1].b.x-ext[1].a.x))};
 apex.y=yAt(ext[0],apex.x);
 let result,observer=null,apparent=null;
 if(lunar){
  const distances=ls=>[...ls].sort((a,b)=>yAt(a,target.x)-yAt(b,target.x)).map(l=>{const dx=l.b.x-l.a.x,dy=l.b.y-l.a.y;return (dx*(target.y-l.a.y)-dy*(target.x-l.a.x))/Math.hypot(dx,dy)}); // lines ordered top then bottom for horizontal setup
  const [u0,u1]=distances(ext),[p0,p1]=distances(int),umbraHit=u0>=-target.r&&u1<=target.r,penHit=p0>=-target.r&&p1<=target.r;
  result=umbraHit?(u0>=target.r&&u1<=-target.r?0:1):penHit?2:3;
 }else{
  observer={x:target.x-target.r,y:target.y};
  const ds=Math.hypot(S.x-observer.x,S.y-observer.y),dm=Math.hypot(O.x-observer.x,O.y-observer.y),as=Math.asin(S.r/ds),am=Math.asin(O.r/dm),delta=Math.atan2(O.y-observer.y,observer.x-O.x)-Math.atan2(S.y-observer.y,observer.x-S.x);
  const sep=Math.abs(delta);
  result=sep>=as+am?3:sep<=Math.abs(am-as)?(am>=as?0:2):1;
  apparent={as,am,delta};
 }
 return {S,O,target,ext,int,apex,result,observer,apparent};
}
function investigation(mode,k,v){
 if(mode==='light')return [tt('Citește distanța sursă–material pe riglă','cm',v,0,at(0)),q('Ajunge lumină directă sau împrăștiată la ecran?',['Da','Nu'],k===2?1:0,1,anim()),q('Ce se întâmplă cu lumina în acest model?',['Se transmite aproape rectiliniu','Se transmite și se împrăștie','Este blocată'],k,2,at())];
 if(mode==='propagation'){
  if(k<3)return [q('Cum sunt dispuse razele după propagare?',['Se întâlnesc','Rămân paralele','Se depărtează'],[1,2,0][k],0,anim()),tt('Lumina parcurge aproximativ 300 000 km în 1 s în vid. Ce distanță parcurge în 2 s?','km',600000,1,at()),tt('În cât timp parcurge 900 000 km în vid?','s',3,2,at())];
  if(k===3)return [q('Observă orificiile după deplasarea plăcii din mijloc. Sunt aliniate?',['Da','Nu'],v%2===0?0:1,0,anim()),q('Ajunge raza la ecran?',['Nu','Da'],v%2===0?1:0,1,at())];
  const d=camDist(v);return [tt('Citește distanța dintre obiect și orificiu','cm',50,0,at(0)),tt('Citește distanța dintre orificiu și ecran','cm',d,1,at(0)),tt('Citește înălțimea imaginii de pe rigla ecranului','cm',20*d/50,2,anim()),q('Cum este imaginea pe ecran?',['Dreaptă','Răsturnată'],1,3,at())];
 }
 if(mode==='shadow'){
  const d=shadowSizes(k,v);return [tt('Citește distanța de la sursă la obiect','cm',d.x,0,at(0)),tt('Calculează distanța de la obiect la ecran','cm',100-d.x,1,at(0)),tt('Citește înălțimea obiectului','cm',10,2,at(0)),tt(k?'Citește înălțimea umbrei complete':'Citește înălțimea umbrei pe ecran','cm',d.inner,3,anim()),...(k?[tt('Citește înălțimea totală a zonei umbră + penumbră','cm',d.outer,4,at()),tt('Calculează lățimea unei penumbre (diferența împărțită la 2)','cm',(d.outer-d.inner)/2,5,at())]:[tt('Verifică prin calcul: H = h × 100 / x₁','cm',d.inner,4,at())])];
 }
 if(mode==='eclipse'){const lunar=k===1,r=eclipseModel(k,v,1).result;return [q('Care corp se află între celelalte două?',['Luna','Pământul'],lunar?1:0,0,at(0)),q(lunar?'Ce tip de eclipsă de Lună arată modelul?':'Ce tip de eclipsă arată observatorul marcat?',lunar?['Totală','Parțială','Penumbrală','Nicio eclipsă']:['Totală','Parțială','Inelară','Nicio eclipsă'],r,1,anim(0,1,5)),q('De ce nu au loc eclipse la fiecare Lună nouă sau plină?',['Planurile orbitelor nu coincid','Soarele nu emite lumină mereu'],0,2,at())];}
 if(mode==='optics'){
  if(k===1){const d=mirrorDist(v);return [tt('Citește distanța de la obiect la oglindă','cm',d,0,at(0)),tt('Citește distanța imaginii virtuale la oglindă','cm',d,1,anim()),tt('Calculează distanța obiect–imagine','cm',2*d,2,at()),q('Cum este imaginea în oglinda plană?',['Virtuală, dreaptă, egală ca dimensiune','Reală și răsturnată'],0,3,at())];}
  const i=angle(v);if(k===0)return [tt('Citește unghiul de incidență față de normală','°',i,0,at(0)),tt('Citește unghiul de reflexie față de normală','°',i,1,anim()),tt('Calculează unghiul razei incidente cu suprafața','°',90-i,2,at()),q('Ce relație există între unghiurile de incidență și reflexie?',['Sunt egale','Sunt întotdeauna diferite'],0,3,at())];
  const d=refract(k,v);
  return [tt('Citește unghiul de incidență față de normală','°',i,0,at(0)),q('Ce observi după ce raza ajunge la suprafață?',['Există o rază refractată','Reflexie totală'],d.r===null?1:0,1,anim()),...(d.r===null?[tt('Citește unghiul razei reflectate','°',i,2,at())]:[tt('Citește unghiul de refracție la gradul cel mai apropiat','°',Math.round(d.r),2,at()),q('Compară direcția razei refractate cu cea a normalei.',['Se apropie de normală','Se depărtează de normală','Direcție neschimbată'],i===0?2:k===2?0:1,3,at())])];
 }
 return [];
}
function rulerX(x,y,scale,max,label,major=10,step=1){
 let s=L(x,y,x+max*scale,y,ink,1.7);
 for(let i=0;i<=Math.round(max/step);i++){const n=i*step,X=x+n*scale,big=Math.abs(n/major-Math.round(n/major))<1e-8;s+=L(X,y,X,y+(big?11:i%5===0?7:4),ink,1);if(big)s+=T(X,y+26,ro(n),13,ink,'middle');}
 return s+T(x+max*scale+25,y+26,label,14);
}
function rulerY(x,y,h,scale,label='cm'){
 let s=L(x,y,x,y+h*scale,ink,1.5);
 for(let i=0;i<=Math.floor(h*2+1e-8);i++){const n=i/2,Y=y+n*scale,big=i%10===0;s+=L(x,Y,x+(big?12:i%2===0?8:4),Y,ink,1);if(big)s+=T(x+16,Y+5,ro(n),13);}
 return s+T(x+16,y-7,label,14);
}
function trace(x,y,u,z,p,c=orange,w=2){return p<=0?'':G(x,y,x+(u-x)*Math.min(1,p),y+(z-y)*Math.min(1,p),c,w)}
function protractor(x,y,r,bottom=false){
 let s='';const sy=bottom?1:-1; // both scales increase away from the normal, not from the surface
 for(let a=-90;a<=90;a++){const n=Math.abs(a),th=rad(a),X=x+r*Math.sin(th),Y=y+sy*r*Math.cos(th),big=n%10===0,mid=n%5===0,len=big?10:mid?6:3;
  s+=L(X,Y,x+(r-len)*Math.sin(th),y+sy*(r-len)*Math.cos(th),gray,1);
  if((big||n===90)&&!(bottom&&n===90))s+=T(x+(r+13)*Math.sin(th),y+sy*(r+13)*Math.cos(th)+(n===90?-6:4),n,12,ink,'middle');
 }
 s+=`<path d="M${x-r} ${y} A${r} ${r} 0 0 ${bottom?0:1} ${x+r} ${y}" fill="none" stroke="${gray}" stroke-width="1"/>`;
 return s;
}
function draw(mode,k,v,p=0,o={}){
 const stage=o.stage??0;
 let s='',read='',cap='';
 if(mode==='light'){
  const xs=65,xe=565,xm=xs+v*5,y=145,targets=[95,120,145,170,195];
  s=C(xs,y,13,gold,orange)+T(xs,193,'Sursă LED',16,ink,'middle')+R(xe,45,11,200,'#d7e2e8',ink)+T(xe,34,'Ecran',16,ink,'middle')+R(xm-5,55,10,180,['#b7e9f1','#b5cdd1','#40515f'][k],gray)+T(xm,42,modes.light[1][k],17,ink,'middle');
  for(const ty of targets){const ym=y+(ty-y)*(xm-xs)/(xe-xs);
   const endX=k===2?xm-5:xm,endY=y+(ty-y)*(endX-xs)/(xe-xs);
   s+=trace(xs,y,endX,endY,p*2,orange);
   if(p>.5&&k===0)s+=trace(xm,ym,xe,ty,2*p-1,orange);
   if(p>.5&&k===1){const off=ty-y;s+=trace(xm,ym,xe,Math.max(52,Math.min(238,y+off*1.7)),2*p-1,'#ddab37');s+=trace(xm,ym,xe,Math.max(52,Math.min(238,y-off*.7+12)),2*p-1,'#ddab37',1);}
  }
  if(p===1){if(k===0)s+=R(xe-8,96,7,98,gold);else if(k===1)s+=R(xe-8,53,7,183,'#f3d9a1');}
  s+=rulerX(xs,261,5,100,'cm',10)+L(xm,235,xm,261,red,1,'4 3');
  read='Citește distanța la marcajul roșu al materialului, apoi urmărește ce lumină ajunge la ecran.';
  cap='Model simplificat al transmiterii, împrăștierii sau blocării luminii. Distanța are scară în cm; intensitățile și grosimea materialului nu sunt măsurate.';
 }else if(mode==='propagation'){
  if(k<3){
   const startX=100,endX=540,offset=25+v*4;
   s=T(320,35,modes.propagation[1][k],22,ink,'middle');
   for(let i=0;i<5;i++){const y1=k===1?145:145+(i-2)*offset,y2=k===2?145:145+(i-2)*offset;s+=trace(startX,y1,endX,y2,p,orange,3);}
   if(k===1)s+=C(startX,145,6,gold,orange);if(k===2&&p===1)s+=C(endX,145,5,gold,orange);
   read='Urmărește dispunerea razelor și sensul de propagare; compară cele trei forme ale fasciculelor.';
   cap='Model geometric cu timp de redare convențional, nu o măsurare a vitezei luminii. În calcule se folosește viteza aproximativă în vid.';
  }else if(k===3){
   const cy=145,shift=(v%2===0?0:30)*p,plates=[185,320,455],hole=[cy,cy-shift,cy],gap=9;
   s=C(65,cy,12,gold,orange)+T(65,194,'Sursă',16,ink,'middle');
   for(let i=0;i<3;i++){s+=R(plates[i]-7,38,14,hole[i]-gap-38,dark)+R(plates[i]-7,hole[i]+gap,14,252-hole[i]-gap,dark);s+=T(plates[i],31,i+1,15,ink,'middle');}
   const passes=shift<gap;
   s+=G(65,cy,passes?570:313,cy,orange,3)+R(570,38,10,214,'#d8e6e9',ink);
   if(passes)s+=C(570,cy,5,gold,orange);
   s+=T(570,273,'Ecran',16,ink,'middle');
   read='Compară pozițiile celor trei deschideri și urmărește dacă raza își continuă traseul.';
   cap='Schemă pentru o rază orizontală într-un mediu omogen, nu calculul difracției ori al intensității luminii.';
  }else{
   const y=145,xo=72,ap=272,d=camDist(v),xe=ap+4*d,h=40,ih=h*d/50;
   s+=G(xo,y+h,xo,y-h,teal,4)+T(xo,231,'Obiect',16,ink,'middle')+R(ap-4,25,8,y-5-25,dark)+R(ap-4,y+5,8,245-y-5,dark)+R(xe-3,26,6,226,'#cad7de',ink);
   if(p>0){s+=trace(xo,y-h,ap,y,p*2,orange)+trace(xo,y+h,ap,y,p*2,orange);if(p>.5){s+=trace(ap,y,xe,y+ih,p*2-1,orange)+trace(ap,y,xe,y-ih,p*2-1,orange);}}
   if(p===1){s+=G(xe,y-ih,xe,y+ih,teal,4)+rulerY(xe+16,y-ih,2*ih/4,4)+T(xe,21,'Imagine',16,ink,'middle');}
   s+=T(ap,17,'Orificiu',16,ink,'middle')+rulerX(xo,260,4,50,'',10,5)+rulerX(ap,295,4,d,'cm',10,5)+L(xe,252,xe,295,red,1,'4 3');
   read='Citește distanțele pe cele două rigle cu originea la obiect și la orificiu. După redare, măsoară imaginea pe rigla verticală.';
   cap='Scară comună de 4 unități de desen pentru 1 cm. Obiect de 20 cm; razele se intersectează în orificiu, fără a se curba.';
  }
 }else if(mode==='shadow'){
  const d=shadowSizes(k,v),xs=70,xe=470,xc=xs+4*d.x,y=150,obj=20,src=k?8:0,outer=2*d.outer,inner=2*d.inner,top=y-outer,bottom=y+outer,ti=y-inner,bi=y+inner;
  if(p>.5){s+=P(`${xc},${y-obj} ${xe},${top} ${xe},${bottom} ${xc},${y+obj}`,'#a9b5c4','none',.75)+P(`${xc},${y-obj} ${xe},${ti} ${xe},${bi} ${xc},${y+obj}`,'#384a61','none',.9);
   s+=L(xs,y+src,xe,top,orange,1.8)+L(xs,y-src,xe,bottom,orange,1.8);
   if(k)s+=L(xs,y-src,xe,ti,orange,1.5)+L(xs,y+src,xe,bi,orange,1.5);
  }else if(p>0){s+=trace(xs,y+src,xc,y-obj,p*2,orange)+trace(xs,y-src,xc,y+obj,p*2,orange);}
  s+=src?R(xs-4,y-src,8,2*src,gold,orange):C(xs,y,5,gold,orange);
  s+=R(xc-4,y-obj,8,2*obj,dark)+R(xe,32,8,236,'#dbe5e9',ink);
  if(p===1){s+=R(xe,top,8,2*outer,'#a9b5c4')+R(xe,ti,8,2*inner,dark);if(k&&stage>=4){s+=rulerY(xe+25,top,d.outer,4)+T(544,290,'Total umbră +',15)+T(544,309,'penumbră',15);}else{s+=rulerY(xe+25,ti,d.inner,4)+T(544,290,'Umbră',16);}}
  if(stage===2)s+=rulerY(xc+14,y-obj,10,4);
  s+=T(xs,289,'Sursă',15,ink,'middle')+T(xc,289,'Obiect',15,ink,'middle')+T(xe,23,'Ecran',16,ink,'middle')+rulerX(xs,304,4,100,'cm',10,5)+L(xc,y+obj,xc,304,red,1,'4 3');
  read='Citește poziția obiectului pe rigla orizontală. La măsurarea umbrei, zeroul riglei verticale este la marginea zonei măsurate.';
  cap='Scară comună de 4 unități de desen pentru 1 cm, ecran la 100 cm de sursă, obiect de 10 cm. La sursa întinsă, penumbrele sunt simetrice.';
 }else if(mode==='eclipse'){
  const {S,O,target,ext,int,apex,result,observer,apparent}=eclipseModel(k,v,p),lunar=k===1,x0=O.x,xEnd=590;
  const band=(ls,a,b,col)=>{const u0=yAt(ls[0],a),u1=yAt(ls[1],a),v0=yAt(ls[0],b),v1=yAt(ls[1],b);return P(`${a},${Math.min(u0,u1)} ${b},${Math.min(v0,v1)} ${b},${Math.max(v0,v1)} ${a},${Math.max(u0,u1)}`,col,'none',.7)};
  s+=T(S.x,18,'Soare',17,ink,'middle')+T(O.x,18,lunar?'Pământ':'Lună',17,ink,'middle')+T(target.x,18,lunar?'Lună':'Pământ',17,ink,'middle');
  s+=`<defs><clipPath id="eclipse-scena"><rect x="15" y="24" width="610" height="250"/></clipPath><clipPath id="eclipse-tinta"><circle cx="${target.x}" cy="${target.y}" r="${target.r}"/></clipPath></defs><g clip-path="url(#eclipse-scena)">`;
  s+=band(int,x0,xEnd,'#c1cbd4');
  if(apex.x>x0)s+=band(ext,x0,Math.min(apex.x,xEnd),'#46576c');
  if(apex.x<xEnd&&apex.x>x0)s+=band(ext,apex.x,xEnd,'#9b8b9b');
  for(const l of [...ext,...int])s+=L(l.a.x,l.a.y,xEnd,yAt(l,xEnd),orange,1.2);
  s+=C(S.x,S.y,S.r,gold,orange)+C(O.x,O.y,O.r,lunar?'#5199bd':'#a6aeb8',ink)+C(target.x,target.y,target.r,lunar?'#e4e6e8':'#5199bd',ink);
  if(lunar){s+=`<g clip-path="url(#eclipse-tinta)">`+band(int,x0,xEnd,'#82909d')+band(ext,x0,Math.min(apex.x,xEnd),'#36475c')+'</g>';}
  if(observer)s+=C(observer.x,observer.y,4,red)+T(target.x,observer.y+45,'Observator',15,ink,'middle');
  s+='</g>';
  s+=R(30,288,15,12,'#46576c')+T(51,299,'Umbră',15)+R(135,288,15,12,'#c1cbd4')+T(155,299,'Penumbră',15);
  if(!lunar){s+=R(30,312,15,12,'#9b8b9b')+T(51,323,'Antumbră',15)+T(246,297,'Discuri aparente',15);
   const rS=25,rM=25*apparent.am/apparent.as,sep=25*apparent.delta/apparent.as,X=497,Y=310;
   s+=C(X,Y,rS,gold,orange);
   if(result!==3)s+=C(X+sep,Y,rM,dark);
   else{s+=C(X+65,Y,Math.min(25,rM),dark)+T(246,321,'Fără suprapunere',14);}
  }else{
   const X=520,Y=310,z=25/target.r;s+=T(371,310,'Disc lunar mărit',15)+`<defs><clipPath id="eclipse-detaliu"><circle cx="${X}" cy="${Y}" r="25"/></clipPath></defs><g clip-path="url(#eclipse-detaliu)"><g transform="translate(${X} ${Y}) scale(${z}) translate(${-target.x} ${-target.y})">`+C(target.x,target.y,target.r,'#e4e6e8')+band(int,x0,xEnd,'#82909d')+band(ext,x0,Math.min(apex.x,xEnd),'#36475c')+'</g></g>'+C(X,Y,25,'none',ink);
  }
  read=lunar?'Compară discul Lunii cu zonele de umbră și penumbră.':'Compară poziția observatorului și suprapunerea schematică a discurilor aparente.';
  cap='Extindere: secțiune geometrică cu raze tangente, nu distanțe sau dimensiuni astronomice reale. Observăm numai simularea, niciodată Soarele direct.'+(lunar?' Atmosfera terestră și culoarea roșiatică a Lunii nu sunt simulate.':'');
 }else if(mode==='optics'){
  const x=320,y=182;
  if(k===1){
   const d=mirrorDist(v),D=d*3,ox=x-D,ix=x+D,oy=128,by=230;
   s=R(x-4,40,8,210,'#a4bdc8',ink)+T(x,30,'Oglindă plană',17,ink,'middle')+G(ox,by,ox,oy,teal,4)+T(ox,115,'Obiect',16,ink,'middle');
   if(p>0){for(const sign of [-1,1]){const qy=oy+sign*D*.18,ly=qy+sign*(x-49)*.18;s+=trace(ox,oy,x,qy,p*2,orange,2);if(p>.5)s+=trace(x,qy,49,ly,p*2-1,teal,2);}
    if(p===1){for(const sign of [-1,1])s+=L(x,oy+sign*D*.18,ix,oy,gray,1.5,'5 4');s+=G(ix,by,ix,oy,gray,3)+T(ix,115,'Imagine virtuală',15,ink,'middle')+L(ox,by,ix,by,gray,1,'5 4');}
   }
   for(const sign of [-1,1]){s+=L(x,263,x+sign*210,263,ink,1.5);for(let n=0;n<=70;n+=5){const X=x+sign*n*3;s+=L(X,263,X,263+(n%10===0?10:5),ink,1);if(n%10===0&&(n!==0||sign===1))s+=T(X,287,n,13,ink,'middle');}}
   s+=L(ox,by,ox,263,red,1,'4 3');if(p===1)s+=L(ix,by,ix,263,gray,1,'4 3');s+=T(545,287,'cm',14);
   read='Citește distanțele pe scările cu originea la oglindă. Liniile punctate sunt prelungiri virtuale ale razelor reflectate.';
   cap='Model la scară: 3 unități de desen pentru 1 cm pe riglă. Imaginea este punctul de intersecție al prelungirilor, nu locul unde ajunge lumina.';
  }else{
   const i=angle(v),a=rad(i),len=132,xi=x-len*Math.sin(a),yi=y-len*Math.cos(a),xr=x+len*Math.sin(a),yr=yi;
   s+=R(20,y,600,158,k===0?'#dce4e8':k===2?'#d8f0fb':'#f3f7fa');
   if(k===3)s+=R(20,25,600,y-25,'#d8f0fb');
   s+=L(20,y,620,y,ink,2.5)+L(x,25,x,340,gray,1.7,'6 4')+T(x+12,23,'Normală: 0°',15)+protractor(x,y,128,false);
   if(k!==0)s+=protractor(x,y,128,true);
   s+=G(xi,yi,x,y,orange,3)+T(35,47,'Incidentă',18,orange);
   if(k===0){
    if(p>0)s+=i===0?G(x,y,x,y-85*p,teal,2):trace(x,y,xr,yr,p,teal,3);
    s+=T(479,47,'Reflectată',18,teal)+T(26,322,'Oglindă',17);
    if(i===0&&p===1)s+=T(341,112,'Traseu comun, sensuri opuse',15,teal);
    read='Citește unghiurile de pe scala cu 0° la normală, nu la suprafață.';
    cap='Raportor cu diviziuni de 1°, marcaje mai mari din 5 în 5° și cifre din 10 în 10°. La incidență normală, razele sunt suprapuse, în sensuri opuse.';
   }else{
    const d=refract(k,v);
    s+=T(27,155,k===2?'Aer':'Apă',17)+T(27,320,k===2?'Apă':'Aer',17);
    if(p>0){if(d.r===null){s+=trace(x,y,xr,yr,p,teal,3)+T(455,47,'Reflectată',18,teal);}
     else {const b=rad(d.r);s+=trace(x,y,x+len*Math.sin(b),y+len*Math.cos(b),p,blue,3)+trace(x,y,xr,yr,p,'#8fa6af',1.2)+T(465,320,'Refractată',18,blue);}}
    read='Citește unghiul de incidență în semicercul superior și, dacă apare, unghiul refractat în semicercul inferior. Rotunjește citirea la gradul cel mai apropiat.';
    cap='Model geometric: n(aer) = 1, n(apă) = 1,33; legea refracției este calculată intern, fără trigonometrie cerută elevului. Intensitățile nu sunt simulate.';
   }
  }
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350" role="img" aria-label="Instrument și reprezentare optică">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw,investigation,seriesStride:1};
})();
