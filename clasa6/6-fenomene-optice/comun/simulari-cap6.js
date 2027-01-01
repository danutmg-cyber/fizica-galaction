/* Optică geometrică, modele interactive locale. Lungimile sunt la scară numai unde se precizează. */
(()=>{'use strict';
const modes={
 light:['Material',['Transparent','Translucid','Opac'],'Distanța sursă–material (cm)',15,70,40],
 propagation:['Model',['Fascicul paralel','Fascicul divergent','Fascicul convergent','Trei orificii','Cameră obscură'],'Poziție (model)',0,40,0],
 shadow:['Sursă',['Punctiformă','Întinsă (4 cm)'],'Distanța sursă–obiect (cm)',25,80,40],
 eclipse:['Tipul eclipsei',['Eclipsă de Soare','Eclipsă de Lună'],'Decalaj transversal',0,85,0],
 optics:['Situație',['Reflexie pe oglindă','Imagine în oglindă','Aer → apă','Apă → aer'],'Unghi / distanță',0,75,35]
};
const ink='#15394b',blue='#2578a4',orange='#d48913',teal='#087d80',gold='#ffd76b',red='#b34234',dark='#263952',gray='#7591a1';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c,stroke='none',rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" rx="${rx}"/>`;
const T=(x,y,t,z=17,c=ink,anchor='start')=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" text-anchor="${anchor}" fill="${c}">${t}</text>`;
const C=(x,y,r,c,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const P=(pts,c,stroke='none',opacity=1)=>`<polygon points="${pts}" fill="${c}" stroke="${stroke}" opacity="${opacity}"/>`;
const G=(x,y,u,z,c=orange,w=2)=>{const a=Math.atan2(z-y,u-x),q=8;return L(x,y,u,z,c,w)+P(`${u},${z} ${u-q*Math.cos(a-.45)},${z-q*Math.sin(a-.45)} ${u-q*Math.cos(a+.45)},${z-q*Math.sin(a+.45)}`,c)};
const ro=x=>String(Number(x.toFixed(2))).replace('.',',');
const rad=a=>a*Math.PI/180;
function draw(mode,k,v,p=0){let s='',read='',cap='';
if(mode==='light'){
 const xs=65,xe=565,xm=xs+v*5,y=145;
 s=C(xs,y,20,gold,orange)+T(xs,193,'Sursă LED',16,ink,'middle')+R(xe,45,11,200,'#d7e2e8',ink)+T(xe,270,'Ecran',16,ink,'middle');
 const targets=[95,120,145,170,195];
 for(const ty of targets){const ym=y+(ty-y)*(xm-xs)/(xe-xs);
 s+=G(xs+20,y+(ty-y)*20/(xe-xs),xm-6,ym,orange);
 if(k===0)s+=G(xm+6,ym,xe,ty,orange);
 else if(k===1){const off=ty-y;s+=G(xm+6,ym,xe,Math.max(52,Math.min(238,y+off*1.7)), '#ddab37');s+=L(xm+6,ym,xe,Math.max(52,Math.min(238,y-off*.7+12)),'#e6bd64',1);}
 }
 s+=R(xm-6,55,12,180,['#b7e9f1','#b5cdd1','#40515f'][k],gray)+T(xm,42,modes.light[1][k],17,ink,'middle');
 if(k===0)s+=R(xe-8,96,7,98,gold);else if(k===1)s+=R(xe-8,53,7,183,'#f3d9a1');
 s+=L(xs,252,xm,252,gray,1)+T((xs+xm)/2,270,v+' cm',16,ink,'middle');
 read=['Lumina se transmite, iar un obiect privit prin material rămâne clar.','O parte din lumină se transmite, dar direcțiile se împrăștie; contururile nu sunt clare.','În model, lumina nu trece prin material; ecranul nu este luminat direct.'][k];
 cap='Trasee schematice; intensitățile și transparența nu sunt măsurate.';
}else if(mode==='propagation'){
 if(k<3){
 const startX=100,endX=540,offset=28+v*.45;
 const ys=k===1?[145,145,145,145,145]:[145-2*offset,145-offset,145,145+offset,145+2*offset];
 for(let i=0;i<5;i++){const y1=ys[i],y2=k===2?145:145+(i-2)*offset;s+=G(startX,y1,endX,y2,orange,3);}
 s+=T(320,35,modes.propagation[1][k],20,ink,'middle');
 if(k===1)s+=C(startX,145,8,gold,orange);if(k===2)s+=C(endX,145,5,gold,orange);
 read=['Razele rămân paralele.','Razele pleacă dintr-o zonă comună și se depărtează.','Razele se apropie și se întâlnesc într-un punct.'][k];
 }else if(k===3){
 const cy=145,shift=v*2,plates=[185,320,455],hole=[cy,cy-shift,cy],gap=9;
 s=C(65,cy,14,gold,orange)+T(65,194,'Sursă',16,ink,'middle');
 for(let i=0;i<3;i++){s+=R(plates[i]-7,38,14,hole[i]-gap-38,dark)+R(plates[i]-7,hole[i]+gap,14,252-hole[i]-gap,dark);}
 const passes=shift<=gap;
 s+=G(79,cy,passes?570:313,cy,orange,3)+R(570,38,10,214,'#d8e6e9',ink);
 if(passes)s+=C(570,cy,5,gold,orange);
 s+=T(570,273,'Ecran',16,ink,'middle');
 read=passes?'Raza orizontală trece prin toate cele trei orificii.':'Placa din mijloc blochează raza orizontală; ea nu se curbează pentru a trece.';
 }else{
 const y=145,xo=82,ap=290,xe=430+v*3,h=75,ih=h*(xe-ap)/(ap-xo);
 s+=G(xo,y+h,xo,y-h,teal,4)+T(xo,265,'Obiect',16,ink,'middle');
 s+=R(ap-5,25,10,113,dark)+R(ap-5,152,10,118,dark)+R(xe,26,6,238,'#cad7de',ink);
 s+=G(xo,y-h,ap,y,orange)+G(ap,y,xe,y+ih,orange)+G(xo,y+h,ap,y,orange)+G(ap,y,xe,y-ih,orange);
 s+=G(xe+16,y-ih,xe+16,y+ih,teal,4)+T(xe+10,282,'Imagine',16,ink,'middle')+T(ap,22,'Orificiu',16,ink,'middle');
 read='Razele se intersectează în orificiu. Imaginea este răsturnată; la ecran mai îndepărtat imaginea este mai mare.';
 }
 cap='Schemă de raze în optica geometrică. Deplasarea cursorului modifică geometria modelului, nu viteza luminii.';
}else if(mode==='shadow'){
 const xs=70,xe=470,xc=xs+4*v,y=145,obj=20,src=k===0?0:8,ratio=100/v;
 const outer=obj*ratio+src*(ratio-1),inner=obj*ratio-src*(ratio-1);
 const top=y-outer,bottom=y+outer,ti=y-inner,bi=y+inner;
 s=P(`${xc},${y-obj} ${xe},${top} ${xe},${bottom} ${xc},${y+obj}`,'#a9b5c4','none',.75);
 s+=P(`${xc},${y-obj} ${xe},${ti} ${xe},${bi} ${xc},${y+obj}`,'#384a61','none',.9);
 s+=L(xs,y+src,xc,y-obj,orange,1.8)+L(xc,y-obj,xe,top,orange,1.8)+L(xs,y-src,xc,y+obj,orange,1.8)+L(xc,y+obj,xe,bottom,orange,1.8);
 if(k){s+=L(xs,y-src,xc,y-obj,orange,1.6)+L(xc,y-obj,xe,ti,orange,1.6)+L(xs,y+src,xc,y+obj,orange,1.6)+L(xc,y+obj,xe,bi,orange,1.6);}
 s+=src?R(xs-4,y-src,8,2*src,gold,orange):C(xs,y,5,gold,orange);
 s+=R(xc-4,y-obj,8,2*obj,dark)+R(xe,32,8,226,'#dbe5e9',ink)+R(xe,top,8,2*outer,'#a9b5c4')+R(xe,ti,8,2*inner,dark);
 s+=T(xs,252,'Sursă',16,ink,'middle')+T(xc,252,'Obiect',16,ink,'middle')+T(xe+17,30,'Ecran',16)+L(xs,275,xc,275,gray,1)+T((xs+xc)/2,266,'x₁ = '+v+' cm',15,ink,'middle');
 s+=T(490,146,'Umbră',17);if(k)s+=T(490,top+14,'Penumbră',15);
 read=k?'Umbră completă: '+ro(2*inner/4)+' cm; zonă totală umbră + penumbră: '+ro(2*outer/4)+' cm.':'H = 10 × 100 / '+v+' = '+ro(10*ratio)+' cm.';
 cap='Model geometric la aceeași scară orizontală și verticală; ecranul este la 100 cm de sursă. Obiect de 10 cm; sursă întinsă de 4 cm în al doilea model.';
}else if(mode==='eclipse'){
 const xs=80,xc=270,xt=515,y=145,dy=-v,rs=k?54:52,rc=k?38:32,rt=k?13:35;
 const m=(xt-xs)/(xc-xs),center=y+dy*m;
 const inner=rc-(rs-rc)*(m-1),outer=rc+(rs+rc)*(m-1);
 // Envelope of limiting rays, using a transverse-plane model (no astronomical scale).
 const yC=y+dy;
 s=P(`${xc},${yC-rc} ${xt+30},${y+dy*(xt+30-xs)/(xc-xs)-(rc+(rs+rc)*((xt+30-xs)/(xc-xs)-1))} ${xt+30},${y+dy*(xt+30-xs)/(xc-xs)+(rc+(rs+rc)*((xt+30-xs)/(xc-xs)-1))} ${xc},${yC+rc}`,'#b1b8c5','none',.45);
 const apex=xc+rc*(xc-xs)/(rs-rc),ux=Math.min(xt+30,apex),um=(ux-xs)/(xc-xs),uc=y+dy*um,ui=Math.max(0,rc-(rs-rc)*(um-1));
 s+=P(`${xc},${yC-rc} ${ux},${uc-ui} ${ux},${uc+ui} ${xc},${yC+rc}`,'#40516b','none',.68);
 for(const sign of [-1,1]){s+=L(xs,y+sign*rs,xc,yC+sign*rc,orange,1.2)+L(xc,yC+sign*rc,ux,uc+sign*ui,orange,1.2);s+=L(xs,y-sign*rs,xc,yC+sign*rc,'#cda855',1)+L(xc,yC+sign*rc,xt,center+sign*outer,'#cda855',1);}
 s+=C(xs,y,rs,gold,orange)+C(xc,yC,rc,k?'#5199bd':'#a6aeb8',ink)+C(xt,y,rt,k?'#c5c8cb':'#5199bd',ink);
 s+=`<defs><clipPath id="eclipTarget"><circle cx="${xt}" cy="${y}" r="${rt}"/></clipPath></defs><g clip-path="url(#eclipTarget)">${R(xt-rt,center-outer,2*rt,2*outer,'#82909d')}${inner>0?R(xt-rt,center-inner,2*rt,2*inner,'#36475c'):''}</g>`;
 s+=T(xs,235,'Soare',17,ink,'middle')+T(xc,235,k?'Pământ':'Lună',17,ink,'middle')+T(xt,235,k?'Lună':'Pământ',17,ink,'middle');
 const dist=Math.abs(center-y),hitUmbra=inner>0&&dist<inner+rt,hitPen=dist<outer+rt;
 read=k?(hitUmbra?(dist+rt<=inner?'Luna este complet în umbra Pământului (eclipsă totală).':'O parte din Lună intră în umbra Pământului (eclipsă parțială).'):hitPen?'Luna trece doar prin penumbră.':'Luna nu intersectează zona de umbră sau penumbră.'):(hitUmbra?'Umbra Lunii intersectează Pământul; în zona de umbră poate fi eclipsă totală, în penumbră parțială.':hitPen?'Numai penumbra intersectează Pământul, în model.':'Umbra și penumbra nu intersectează Pământul.');
 cap='Secțiune schematică prin alinieri apropiate, nu dimensiuni sau distanțe astronomice reale. Observarea directă a Soarelui nu este o activitate a lecției.';
}else if(mode==='optics'){
 const x=320,y=145;
 if(k===1){
 const d=35+v*1.8,cm=v+5;
 s+=R(x-4,38,8,220,'#a4bdc8',ink)+T(x,30,'Oglindă plană',17,ink,'middle');
 s+=G(x-d,210,x-d,95,teal,4)+G(x+d,210,x+d,95,gray,4)+L(x-d,95,x+d,95,gray,1,'5 5');
 s+=L(x-d,235,x,235,teal,1)+L(x,235,x+d,235,gray,1)+T(x-d/2,255,cm+' cm',16,ink,'middle')+T(x+d/2,255,cm+' cm',16,ink,'middle')+T(x-d,85,'Obiect',16,ink,'middle')+T(x+d,85,'Imagine virtuală',16,ink,'middle');
 read='d = '+cm+' cm; distanța obiect–imagine = '+(2*cm)+' cm. Imaginea are aceeași înălțime.';
 cap='Simetricul geometric la oglindă. Cursorul de la 0 la 75 reprezintă o distanță de 5–80 cm; desenul nu este la scară.';
 }else{
 const i=v,a=rad(i),length=120,xi=x-length*Math.sin(a),yi=y-length*Math.cos(a),xr=x+length*Math.sin(a),yr=yi;
 s+=R(20,y,600,135,k===0?'#dce4e8':k===2?'#d8f0fb':'#f3f7fa');
 if(k===3)s+=R(20,15,600,y-15,'#d8f0fb');
 s+=L(20,y,620,y,ink,3)+L(x,15,x,285,gray,1.7,'6 4')+T(x+8,26,'Normală',15);
 s+=G(xi,yi,x,y,orange,3)+T(120,35,'Rază incidentă',17);
 if(k===0){
 s+=G(x,y,xr,yr,teal,3)+T(470,35,'Reflectată',17)+T(26,270,'Oglindă',17);
 read='i = '+i+'°; r = '+i+'°; unghi față de suprafață = '+(90-i)+'°.';
 cap='Unghiurile se măsoară față de normală. La i = 0°, razele au același traseu în sensuri opuse.';
 }else{
 const n1=k===2?1:1.33,n2=k===2?1.33:1,rarg=n1*Math.sin(a)/n2;
 s+=T(24,118,k===2?'Aer':'Apă',17)+T(24,268,k===2?'Apă':'Aer',17);
 if(rarg>1){s+=G(x,y,xr,yr,teal,3)+T(450,35,'Reflexie totală',17);read='i = '+i+'° > unghiul critic '+ro(Math.asin(n2/n1)*180/Math.PI)+'°: reflexie totală.';}
 else{
 const r=Math.asin(rarg),rr=r*180/Math.PI;
 s+=G(x,y,x+length*Math.sin(r),y+length*Math.cos(r),blue,3)+T(470,268,'Refractată',17);
 s+=G(x,y,xr,yr,'#a8b7bd',1.2);
 read='i = '+i+'°; unghi de refracție ≈ '+ro(rr)+'°. '+(i===0?'Direcția nu se schimbă.':k===2?'Raza se apropie de normală.':'Raza se depărtează de normală.');
 }
 cap='Calcul intern cu legea refracției și indici aproximativi n(aer) = 1, n(apă) = 1,33; legea trigonometrică nu este cerută elevului. Intensitățile razelor nu sunt simulate.';
 }
 }
}
return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="Model optic interactiv">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw};
})();
