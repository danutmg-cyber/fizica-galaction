/* Scheme didactice locale: semne, câmpuri, circuite și siguranță. */
(()=>{'use strict';
const modes={
 magnet:['Polii',['N–S','N–N','S–S'],'Distanța schematică',1,5,3],
 compass:['Vecinătatea',['Fără perturbare','Cu magnet apropiat'],'Rotirea carcasei',0,360,0],
 atom:['Starea',['Atom neutru','Pierde un electron','Primește un electron'],'Protoni',2,8,4],
 charge:['Perechea',['+ și −','+ și +','− și −','+ și neutru','− și neutru'],'',1,1,1],
 current:['Circuit',['Închis','Deschis'],'',1,1,1],
 circuit:['Circuit',['Închis','Deschis'],'',1,1,1],
 conductor:['Material',['Cupru','Aluminiu','Fier','Grafit','Plastic uscat','Sticlă uscată','Lemn uscat','Ceramică uscată'],'',1,1,1],
 symbols:['Circuit',['Închis','Deschis'],'',1,1,1],
 series:['Grupare',['Serie – intact','Serie – B₂ întrerupt','Paralel – intact','Paralel – B₂ întrerupt'],'Număr de becuri',2,4,3],
 safety:['Situație',['Cablu deteriorat','Accident electric','Furtună'],'',1,1,1]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',gold='#eeb846',pale='#b2dfdf';
const L=(x,y,x2,y2,c=ink,w=3,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none',rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" rx="${rx}"/>`;
const T=(x,y,t,z=19,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const P=(d,c=ink,f='none',w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const A=(x,y,u,z,c=red)=>{const a=Math.atan2(z-y,u-x);return L(x,y,u,z,c,3)+P(`M${u-9*Math.cos(a-.45)} ${z-9*Math.sin(a-.45)} L${u} ${z} L${u-9*Math.cos(a+.45)} ${z-9*Math.sin(a+.45)}`,c,'none',3)};
const pole=(x,y,name)=>R(x,y,72,48,name==='N'?red:blue,'none',0)+T(x+27,y+31,name,23,'white');
const lamp=(x,y,on,broken=false)=>{
 let s=C(x,y,21,on?'#fff0ad':'#edf1f3',ink);
 if(broken){s+=L(x-10,y-10,x-3,y-3,red,2)+L(x+3,y+3,x+10,y+10,red,2)+L(x+10,y-10,x+3,y-3,red,2)+L(x-3,y+3,x-10,y+10,red,2);}
 else s+=L(x-12,y-12,x+12,y+12,ink,2)+L(x+12,y-12,x-12,y+12,ink,2);
 return s;
};
const sourceV=(x,y)=>L(x-25,y-11,x+25,y-11,ink,3)+L(x-13,y+11,x+13,y+11,ink,4)+T(x+30,y-7,'+',17)+T(x+26,y+16,'−',17);
const sourceH=(x,y)=>L(x-11,y-20,x-11,y+20,ink,3)+L(x+11,y-10,x+11,y+10,ink,4)+T(x-35,y-26,'+',17)+T(x+17,y-26,'−',17);
const sw=(x,y,closed)=>C(x,y,4,ink)+C(x+65,y,4,ink)+L(x,y,x+65,closed?y:y-29,ink,3);
function draw(mode,k,v,p=0){let s='',read='',cap='';
if(mode==='magnet'){
 const leftFace=k===2?'S':'N',rightFace=k===0?'S':leftFace,opp=x=>x==='N'?'S':'N',attract=leftFace!==rightFace;
 const sep=35+v*15,shift=p*(attract?-Math.min(35,sep-12):35),gap=sep+shift;
 const lx=320-gap/2-144,rx=320+gap/2;
 s=pole(lx,112,opp(leftFace))+pole(lx+72,112,leftFace)+pole(rx,112,rightFace)+pole(rx+72,112,opp(rightFace));
 s+=A(lx+72,205,lx+72+(attract?52:-52),205)+A(rx+72,205,rx+72+(attract?-52:52),205);
 read=attract?'Poli de nume diferit: atracție.':'Poli de același nume: respingere.';cap='Săgețile ilustrează sensurile forțelor; distanța este schematică, fără scară fizică.';
}else if(mode==='compass'){
 const needle=k?55:0;
 s=C(320,150,117,'#f2f7fa',ink)+C(320,150,90,'white',teal);
 for(let i=0;i<36;i++){const a=(i*10+v)*Math.PI/180;s+=L(320+105*Math.sin(a),150-105*Math.cos(a),320+(i%9===0?92:100)*Math.sin(a),150-(i%9===0?92:100)*Math.cos(a),ink,1);}
 for(let i=0;i<4;i++){const a=(i*90+v)*Math.PI/180;s+=T(313+80*Math.sin(a),157-80*Math.cos(a),['N','E','S','V'][i],19);}
 s+=`<g transform="rotate(${needle} 320 150)">${P('M320 58 L309 150 L331 150 Z',red,red,1)}${P('M320 242 L309 150 L331 150 Z',blue,blue,1)}</g>`+C(320,150,6,ink)+A(84,150,84,66,teal)+T(22,51,'Nord magnetic',15);
 if(k)s+=pole(463,105,'S')+pole(535,105,'N')+T(467,174,'Magnet',16);
 read=k?'Acul se reorientează după câmpul magnetic local perturbat.':'Acul rămâne orientat după direcția câmpului terestru, indiferent de rotirea carcasei.';
 cap='Model calitativ: abaterea de 55° este ilustrativă, nu o predicție. Câmpul terestru local este reprezentat vertical.';
}else if(mode==='atom'){
 const e=v+(k===1?-1:k===2?1:0),q=v-e;
 s=R(65,70,230,150,'#faeeee',red)+R(345,70,230,150,'#eaf3fa',blue)+T(83,48,'Protoni în nucleu')+T(360,48,'Electroni');
 for(let i=0;i<v;i++){const x=105+i%4*51,y=112+Math.floor(i/4)*51;s+=C(x,y,18,red)+T(x-7,y+6,'+',22,'white');}
 for(let i=0;i<e;i++){const x=373+i%5*43,y=112+Math.floor(i/5)*51;s+=C(x,y,17,blue)+T(x-7,y+6,'−',22,'white');}
 s+=T(125,257,v+' protoni')+T(416,257,e+' electroni');
 read=`${v} − ${e} = ${q>0?'+':''}${q} sarcini elementare: ${q===0?'neutru':q>0?'ion pozitiv':'ion negativ'}.`;cap='Tablou de numărare; electronii nu sunt reprezentați ca planete pe orbite.';
}else if(mode==='charge'){
 const neutral=k>=3,sgn=k===2||k===4?'−':'+',sgnB=k===0?'−':sgn,attract=k===0||neutral,delta=p*(attract?55:-38),x=165+delta,y=475-delta;
 s=C(x,145,48,sgn==='+'?red:blue)+T(x-9,154,sgn,30,'white');
 if(neutral){s+=C(y,145,48,'#ecf2f6',ink);let near=sgn==='+'?'−':'+',far=sgn,shift=12+8*p;for(let i=0;i<3;i++){s+=T(y-shift-7,124+i*20,near,17,near==='+'?red:blue)+T(y+shift-4,124+i*20,far,17,far==='+'?red:blue);}s+=T(y-32,213,'neutru',17);}
 else s+=C(y,145,48,sgnB==='+'?red:blue)+T(y-9,154,sgnB,30,'white');
 s+=A(x,243,x+(attract?55:-55),243)+A(y,243,y+(attract?-55:55),243);
 read=neutral?'Corpul electrizat atrage corpul neutru prin redistribuirea sarcinilor.':attract?'Sarcini de semne opuse: atracție.':'Sarcini de același semn: respingere.';
 cap='Schemă calitativă a două corpuri; corpul neutru rămâne cu același număr total de sarcini pozitive și negative.';
}else if(['current','circuit','conductor','symbols'].includes(mode)){
 const material=mode==='conductor',sym=mode==='symbols',on=material?k<4:k===0,x=80,top=75,bottom=251,right=sym?480:548,lampY=163;
 // The generator is left of both paths; each symbol interrupts its wire at its terminals.
 s=L(x,top,x,151)+sourceV(x,162)+L(x,173,x,bottom)+L(x,bottom,right,bottom)+L(right,bottom,right,lampY+21)+lamp(right,lampY,on)+L(right,lampY-21,right,top);
 if(material){
  s+=L(x,top,245,top)+R(245,top-13,118,26,on?'#afc7d1':'#d7c6a9',ink)+L(363,top,right,top)+T(245,top-25,modes.conductor[1][k],17);
 }else{
  s+=L(x,top,175,top)+sw(175,top,on);
  if(sym){s+=L(240,top,300,top)+C(321,top,21,'white',ink)+T(313,top+7,'A',20)+L(342,top,right,top);}
  else s+=L(240,top,right,top);
 }
 if(sym){
  s+=C(right,114,4,ink)+C(right,212,4,ink)+L(right,114,570,114)+L(570,114,570,142)+C(570,163,21,'white',ink)+T(562,170,'V',20)+L(570,184,570,212)+L(570,212,right,212);
  s+=T(37,36,'Schemă electrică',19)+T(245,36,'A: serie',17)+T(514,245,'V: paralel',16);
 }else if(mode==='circuit'){
  s+=T(18,36,'Generator',17)+T(150,36,'Întrerupător',17)+T(493,125,'Consumator',16)+T(290,280,'Conductoare',17);
 }else if(mode==='current'&&on){
  // Electron flow on lower conductor: negative terminal towards lamp, opposite to I.
  for(let i=0;i<8;i++){let pos=(i/8+p)%1;s+=C(95+pos*(right-110),bottom,5,blue);}
  s+=A(360,221,215,221,red)+T(270,211,'I',19,red)+T(200,287,'electronii: spre dreapta →',17,blue);
 }
 if(mode==='conductor'){read=`${modes.conductor[1][k]}: becul ${on?'se aprinde':'rămâne stins'} în model.`;cap='Condiții didactice de joasă tensiune; nu testa materiale la priză. Grafitul poate conduce, luminozitatea reală poate diferi.';}
 else if(mode==='symbols'){read=on?'Circuit închis; A este în serie, V este în paralel cu becul.':'Circuit deschis; nu este curent continuu prin bec în model.';cap='Aparatele ideale sunt reprezentate prin simbolurile A și V; nu sunt afișate valori fictive de măsurare.';}
 else{read=on?'Circuit închis: becul este aprins.':'Circuit deschis: becul este stins.';cap=mode==='current'?'Pe conductorul de jos, electronii se deplasează de la borna − spre bec; curentul convențional are sens opus.':'Montaj didactic virtual, cu sursă și consumator compatibili. Nu se scurtcircuitează sursa.';}
}else if(mode==='series'){
 const parallel=k>=2,broken=k%2===1,onCount=broken?(parallel?v-1:0):v;
 if(!parallel){
  const y=95,x0=85,x1=555,gap=(x1-x0)/(v+1);
  s=L(x0,y,x0,151)+sourceV(x0,162)+L(x0,173,x0,245)+L(x0,245,x1,245)+L(x1,245,x1,y);
  let prev=x0;
  for(let i=0;i<v;i++){const x=x0+(i+1)*gap,dead=broken&&i===1;s+=L(prev,y,x-21,y)+lamp(x,y,!broken,dead)+T(x-14,y-34,'B'+(i+1),17);prev=x+21;}
  s+=L(prev,y,x1,y);
  if(!broken)s+=A(365,218,250,218,teal);
 }else{
  const xl=120,xr=535,yb=274,step=173/(v-1);
  s=L(xl,42,xl,yb)+L(xr,42,xr,yb)+L(xl,yb,309,yb)+sourceH(320,yb)+L(331,yb,xr,yb);
  for(let i=0;i<v;i++){const y=42+i*step,dead=broken&&i===1;s+=L(xl,y,299,y)+lamp(320,y,!dead,dead)+L(341,y,xr,y)+C(xl,y,4,ink)+C(xr,y,4,ink)+T(352,y-9,'B'+(i+1),16);if(!dead)s+=A(175,y-11,245,y-11,teal);}
 }
 read=`${parallel?'Paralel':'Serie'}: ${onCount} din ${v} becuri aprinse.`;cap='B₂ întrerupt este reprezentat cu filament discontinuu. Modelul indică continuitatea căilor, nu luminozități măsurate.';
}else if(mode==='safety'){
 const stages=[
  ['Nu atinge cablul.','Îndepărtează-te.','Anunță imediat un adult.'],
  ['Păstrează distanța, nu atinge victima.','Alertează un adult și sună la 112.','Urmează indicațiile dispecerului.'],
  ['Observi fulger sau auzi tunet: caută adăpost.','Evită copacii izolați, apa și câmpul.','Nu te întinde la sol. Intră într-un adăpost sigur.']
 ],idx=Math.min(2,Math.floor(p*3));
 s=P('M320 30 L410 175 H230 Z',red,'#fff2c7',4)+T(306,140,'!',62,red);
 const labels=[['Nu atinge','Îndepărtează-te','Anunță un adult'],['Nu atinge','Sună la 112','Urmează indicațiile'],['Caută adăpost','Evită pericolele','Adăpost sigur']][k];
 for(let i=0;i<3;i++){const x=44+i*194;s+=R(x,206,182,52,i===idx?'#d8f0ea':'#e9edf0',i===idx?teal:'none')+T(x+8,236,labels[i],i===2?15:16);}
 read=stages[k][idx];cap='Exercițiu de recunoaștere a pericolelor, nu de intervenție asupra instalațiilor. În urgență: 112.';
}
return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="Schemă didactică">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw};
})();
