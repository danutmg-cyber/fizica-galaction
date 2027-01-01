/* Scheme originale, construite din datele afișate. Nu folosesc planșe scanate. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CulegereDesene=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const ink='#173c55',teal='#087d82',blue='#2572b8',orange='#d77b1c',gray='#7694a6',bg='#eef7fa';
const ro=x=>String(Number(x.toFixed(5))).replace('.',',');
const line=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?' stroke-dasharray="'+d+'"':''}/>`;
const text=(x,y,t,c=ink,a='middle',sz=15)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${sz}">${t}</text>`;
const rect=(x,y,w,h,fill=bg,c=ink,rad=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${fill}" stroke="${c}"/>`;
const circ=(x,y,r,f='white',c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="2"/>`;
const svg=(s,label,h=240)=>`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${h}" viewBox="0 0 640 ${h}" role="img" aria-label="${label}" font-family="system-ui,sans-serif">${s}</svg><p>Schemă didactică. Valorile de calcul sunt cele din enunț.</p>`;
function draw(p,v){
 const a=v.params||[],[x,y,z,w]=a,id=p.id;let s='';
 if(id==='c2-l1-p2'){
  const scale=3.1,start=50; s+=rect(start,115,155*scale,50,'#fff6db');
  for(let n=0;n<=155;n++){const X=start+n*scale;s+=line(X,115,X,115+(n%10===0?17:n%5===0?12:7),ink,.9);if(n%20===0)s+=text(X,151,n,ink,'middle',13)}
  s+=rect(start+x*scale,67,(y-x)*scale,32,'#8bd1d2',teal)+line(start+x*scale,97,start+x*scale,115,gray,1,'4 3')+line(start+y*scale,97,start+y*scale,115,gray,1,'4 3')+text(start+x*scale,55,ro(x)+' mm')+text(start+y*scale,55,ro(y)+' mm')+text(320,190,'Rigla gradată în mm');
  return svg(s,'Corp aliniat la două gradații ale riglei',205)
 }
 if(id==='c2-l2-p3'){
  const d=Math.min(15,480/x,165/y),X=95,Y=35;
  s+=rect(X,Y,x*d,y*d,'#a9d8d8',teal,0)+rect(X+x*d*.15,Y+y*d*.18,z*d,w*d,'white',ink,0);
  s+=text(X+x*d/2,Y-10,ro(x)+' cm')+text(X-10,Y+y*d/2,ro(y)+' cm',ink,'end')+text(X+x*d*.15+z*d/2,Y+y*d*.18+15,ro(z)+' cm',ink,'middle',13)+text(X+x*d*.15+z*d/2,Y+y*d*.18+w*d-4,ro(w)+' cm',ink,'middle',13);
  return svg(s,'Dreptunghi cu un decupaj dreptunghiular')
 }
 if(['c2-l3-p1','c2-l3-p2'].includes(id)){
  const vals=id.endsWith('p1')?[x,y]:[x,y,z],max=Math.ceil((Math.max(...vals)+10)/10)*10;const width=80,hh=155;
  vals.forEach((value,i)=>{const X=vals.length===2?140+i*260:80+i*205,Y=35,base=Y+hh,level=base-value/max*hh;
   s+=rect(X,Y,width,hh,'#f1f8fb',ink,5)+rect(X+1,level,width-2,base-level-1,'#9bdae8','none',0);
   for(let j=0;j<=max;j+=10){const Y2=base-j/max*hh;s+=line(X+width,Y2,X+width+10,Y2,ink,1)+text(X+width+14,Y2+4,j,ink,'start',11)}
   if(i)s+=rect(X+25,base-36,30,22,'#47677a',ink,4);
   if(i===2)s+=rect(X+30,base-65,25,20,'#a78966',ink,4);
   s+=text(X+width/2,18,['Inițial','Cu primul corp','Cu ambele corpuri'][i])+text(X+width/2,base+22,ro(value)+' mL',teal,'middle',16)
  });return svg(s,'Indicațiile cilindrului înainte și după scufundare',230)
 }
 if(id==='c3-l3-p3'){
  const arr=[x,y,z,0],lo=Math.min(...arr)-2,hi=Math.max(...arr)+2,map=n=>60+(n-lo)*520/(hi-lo);
  s+=line(45,126,595,126)+line(595,126,584,120)+line(595,126,584,132);
  arr.forEach((n,k)=>{const X=map(n);s+=line(X,121,X,132)+text(X,153,ro(n)+' m',ink,'middle',13);if(k<3)s+=circ(X,126,5,k===0?teal:k===1?orange:blue)});
  s+=line(map(x),50,map(y),50,teal,3)+line(map(y),50,map(y)-10,44,teal,3)+line(map(y),50,map(y)-10,56,teal,3);
  s+=line(map(y),85,map(z),85,orange,3)+line(map(z),85,map(z)+10,79,orange,3)+line(map(z),85,map(z)+10,91,orange,3)+text(320,30,'Plecare și întoarcere');
  return svg(s,'Mișcare pe axă, în două sensuri',190)
 }
 if(id==='c3-l5-p2'){
  const low=Math.min(0,x),high=y*1.17,px=t=>60+t/z*470,py=n=>192-(n-low)/(high-low)*160;
  s+=line(60,192,590,192)+line(60,192,60,15)+text(600,210,'t (s)')+text(65,13,'x (m)',ink,'start');
  s+=line(px(0),py(x),px(z),py(y),teal,3)+circ(px(0),py(x),5,teal)+circ(px(z),py(y),5,teal);
  s+=line(px(z),py(y),px(z),192,gray,1,'4 4')+line(60,py(y),px(z),py(y),gray,1,'4 4')+text(50,py(x)+5,ro(x),ink,'end')+text(50,py(y)+5,ro(y),ink,'end')+text(px(z),215,ro(z))+text(60,215,'0');
  return svg(s,'Grafic poziție–timp cu cele două puncte date',235)
 }
 if(id==='c3-l5-p3'){
  s+=line(65,130,575,130,gray,3)+rect(85,92,55,30,'#9ed7df',teal)+rect(500,92,55,30,'#ffd9a8',orange);
  s+=line(145,82,265,82,teal,3)+line(265,82,255,76,teal,3)+line(265,82,255,88,teal,3)+text(205,69,ro(y)+' m/s',teal);
  s+=line(495,82,375,82,orange,3)+line(375,82,385,76,orange,3)+line(375,82,385,88,orange,3)+text(435,69,ro(z)+' m/s',orange);
  s+=line(113,153,527,153)+line(113,145,113,161)+line(527,145,527,161)+text(320,176,ro(x)+' m');
  return svg(s,'Două mobile se apropie pe aceeași pistă',200)
 }
 if(id==='c4-l5-p3'){
  const map=t=>65+510*t/z; s+=line(65,195,590,195)+line(65,195,65,20)+text(600,214,'t (min)')+text(55,18,'T');
  s+=line(map(0),160,map(x),98,teal,3)+line(map(x),98,map(y),98,teal,3)+line(map(y),98,map(z),38,teal,3);
  [x,y,z].forEach((t,i)=>{let H=[98,98,38][i];s+=line(map(t),H,map(t),195,gray,1,'4 4')+text(map(t),215,ro(t))});s+=text(65,215,'0')+text((map(x)+map(y))/2,83,'topire');
  return svg(s,'Grafic schematic cu încălzire, platou și încălzirea lichidului',235)
 }
 if(id==='c5-l6-p3'){
  const parallel=v.text.includes('în paralel'),closed1=v.text.includes('S₁ este închis')||v.text.includes('Ambele sunt închise'),closed2=v.text.includes('S₂ închis')||v.text.includes('Ambele sunt închise');
  const sw=(X,Y,c,name)=>line(X-45,Y,X,Y)+circ(X,Y,3,ink)+circ(X+36,Y,3,ink)+line(X,Y,X+36,Y-(c?0:18),teal,3)+line(X+36,Y,X+78,Y)+text(X+18,Y-23,name);
  const aX=70,bX=560,Y=55;
  s+=line(aX,Y,aX,190)+line(bX,Y,bX,190)+line(aX,190,295,190)+line(310,190,bX,190)+line(295,173,295,207,ink,3)+line(310,181,310,199,ink,3);
  if(parallel){s+=line(aX,Y,130,Y)+line(130,Y,130,125)+line(130,Y,210,Y)+sw(210,Y,closed1,'S₁')+line(130,125,165,125)+sw(210,125,closed2,'S₂')+line(288,Y,360,Y)+line(288,125,360,125)+line(360,Y,360,125)+line(360,Y,450,Y)}
  else{s+=line(aX,Y,120,Y)+sw(165,Y,closed1,'S₁')+line(243,Y,270,Y)+sw(315,Y,closed2,'S₂')+line(393,Y,450,Y)}
  s+=circ(470,Y,20)+line(457,42,483,68)+line(483,42,457,68)+line(490,Y,bX,Y)+text(303,225,'Baterie virtuală');
  return svg(s,'Schema întrerupătoarelor și a becului, fără indicarea luminozității',240)
 }
 if(['c5-l9-p2','c5-l9-p3'].includes(id)){
  const n=id.endsWith('p3')?3:x,lx=95,rx=535;const dy=120/(n-1);s+=line(lx,30,lx,188)+line(rx,30,rx,188);
  for(let i=0;i<n;i++){const Y=30+i*dy,R=Math.min(18,dy/2-3),Q=R*.65;s+=line(lx,Y,320-R,Y)+circ(320,Y,R)+line(320-Q,Y-Q,320+Q,Y+Q)+line(320+Q,Y-Q,320-Q,Y+Q)+line(320+R,Y,rx,Y)+circ(lx,Y,3,ink)+circ(rx,Y,3,ink);
   const name=id.endsWith('p3')?[ro(y)+' mA',ro(z)+' mA','?'][i]:ro(y)+' mA';s+=rect(378,Y-9,88,19,'white','none',0)+text(420,Y+5,name,ink,'middle',12)}
  s+=line(lx,188,298,188)+line(315,188,rx,188)+line(298,172,298,204,ink,3)+line(315,180,315,196,ink,3)+text(320,224,'Sursă ideală virtuală');
  return svg(s,'Circuit paralel cu ramurile din enunț',240)
 }
 if(['c6-l3-p1','c6-l3-p2','c6-l3-p3'].includes(id)){
  const D=id.endsWith('p1')?z:id.endsWith('p2')?y:w,dist=id.endsWith('p2')?x*y/z:y,H=id.endsWith('p2')?z:x*D/dist,src=55,screen=555,obj=src+500*dist/D,cy=114,sc=Math.min(3.2,138/H),h=x*sc;
  s+=line(src,cy,screen,cy-H*sc/2,orange,2)+line(src,cy,screen,cy+H*sc/2,orange,2)+circ(src,cy,6,'#ffd878',orange)+rect(obj-3,cy-h/2,6,h,'#47677a',ink,1)+line(screen,14,screen,205,gray,2)+rect(screen-4,cy-H*sc/2,8,H*sc,'#47677a',ink,1)+text(src,220,'Sursă')+text(obj,220,'Obiect')+text(screen,220,'Ecran');
  return svg(s,'Geometria umbrei, cu sursa punctiformă și ecran paralel',235)
 }
 if(['c6-l5-p1','c6-l5-p4'].includes(id)){
  const t=x*Math.PI/180,cx=320,cy=180,l=145;
  s+=rect(55,180,530,18,'#d7e5ed')+line(cx,cy,cx,20,gray,2,'5 4')+text(cx+12,30,'normală',ink,'start')+line(cx-l*Math.sin(t),cy-l*Math.cos(t),cx,cy,orange,3)+line(cx,cy,cx+l*Math.sin(t),cy-l*Math.cos(t),teal,3)+text(cx-l*Math.sin(t)-12,cy-l*Math.cos(t)-6,'incidentă',orange,'end')+text(cx+l*Math.sin(t)+12,cy-l*Math.cos(t)-6,'reflectată',teal,'start')+text(cx-21,cy-42,ro(x)+'°',ink,'end')+text(320,224,'Oglindă plană');
  return svg(s,'Raza incidentă, normala și raza reflectată',240)
 }
 return ''
}
return Object.freeze({draw})
});
