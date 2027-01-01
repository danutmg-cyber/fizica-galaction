/* Scheme interactive de mecanică; toate calculele și desenele funcționează local. */
(()=>{'use strict';
const modes={
 reference:['Reper',['Șosea','Autobuz'],'Viteza',1,5,3],trajectory:['Traseu',['Dreaptă','Cerc','Curbă'],'',1,1,1],
 distance:['Traseu',['Dus','Dus–întors'],'Lungime',2,10,5],speed:['Comparație',['Două mobile'],'Viteza B',1,5,3],
 uniform:['Grafic',['x(t), cu x₀ = 0','x(t), cu x₀ = 4 m'],'Viteza',1,4,2],
 acceleration:['Mișcare',['Pornire','Frânare'],'Accelerație',1,3,2],inertia:['Situație',['Frânare','Pornire'],'',1,1,1],
 mass:['Comparație',['Aceeași acțiune'],'Masa B',2,6,4],balance:['Balanță',['Corp de măsurat'],'Etaloane',50,250,100],
 density:['Material',['A: 1 g/cm³','B: 4 g/cm³'],'Volum',10,40,20],interaction:['Fenomen',['Minge','Burete','Magnet și fier'],'',1,1,1],
 force:['Sens',['Spre dreapta','Spre stânga'],'Forță',1,5,3],forces:['Forță',['Greutate','Frecare','Forță elastică'],'Alungire',1,4,2],
 dynamometer:['Instrument',['0–5 N'],'Forță',0,5,2],weight:['Loc',['Pământ','Lună'],'Masă',1,6,2]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',gold='#eeb846',pale='#b2dfdf';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" rx="3"/>`;
const T=(x,y,t,z=19,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c=ink,f='none',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const A=(x,y,u,z,c=red)=>{const a=Math.atan2(z-y,u-x);return L(x,y,u,z,c,3)+P(`M${u-10*Math.cos(a-.45)} ${z-10*Math.sin(a-.45)} L${u} ${z} L${u-10*Math.cos(a+.45)} ${z-10*Math.sin(a+.45)}`,c,'none',3)};
const car=(x,y,c=teal)=>R(x-35,y-30,70,25,c)+R(x-21,y-44,42,15,c)+C(x-21,y-4,9,ink)+C(x+21,y-4,9,ink);
const f=x=>x.toLocaleString('ro-RO',{maximumFractionDigits:2});
function draw(mode,k,v,p=0){let s='',read='',cap='';
 if(mode==='reference'){
 const dx=v*4*p*14,bus=k?155:155+dx,tree=k?500-dx:500;
 s=L(35,240,605,240)+R(bus-60,130,120,82,teal)+C(bus-37,218,12,ink)+C(bus+37,218,12,ink)+R(bus-40,142,80,40,'#d7eff2')+C(bus,158,12,gold)+R(bus-9,170,18,24,gold)+R(tree-6,145,12,90,'#846750')+C(tree,126,37,'#79ab7f')+T(42,40,k?'Reper: autobuz':'Reper: șosea')+T(42,68,'t = '+f(4*p)+' s');
 read=k?'Călătorul este în repaus față de autobuz; copacul se deplasează relativ.':`Autobuzul a parcurs ${f(v*4*p)} m față de șosea.`;
 cap='Cele două reprezentări descriu aceeași situație fizică, în repere diferite.';
 }else if(mode==='trajectory'){
 let x,y;if(k===0){x=65+510*p;y=170;s=L(65,170,575,170,blue,3,'7 5');}
 else if(k===1){const a=2*Math.PI*p;x=320+105*Math.cos(a);y=155+105*Math.sin(a);s=`<circle cx="320" cy="155" r="105" fill="none" stroke="${blue}" stroke-dasharray="7 5" stroke-width="3"/>`;}
 else{x=65+510*p;y=235-580*p*(1-p);s=P('M65 235 Q320 -55 575 235',blue,'none',3);}
 s+=C(x,y,13,gold);read=['Traiectorie rectilinie.','Traiectorie circulară.','Traiectorie curbilinie.'][k];cap='Linia arată pozițiile succesive, nu graficul vitezei.';
 }else if(mode==='distance'){
 const pos=k?(p<=.5?2*p:2*(1-p)):p,x=80+460*pos;
 s=L(80,205,540,205,blue,4)+car(x,200)+T(50,246,'0 m')+T(505,246,v+' m')+L(80,200,80,225)+L(540,200,540,225)+T(52,55,'Distanță parcursă: '+f(v*p*(k?2:1))+' m');
 read=`Poziție: ${f(v*pos)} m; distanță parcursă: ${f(v*p*(k?2:1))} m.`;cap='La întoarcere, coordonata scade, dar distanța parcursă continuă să crească.';
 }else if(mode==='speed'||mode==='mass'){
 const t=4*p,xa=65+(mode==='mass'?p*p*150:2*t*22),xb=65+(mode==='mass'?p*p*300/v:v*t*22);
 s=L(45,133,600,133)+L(45,262,600,262)+T(45,38,mode==='mass'?'A: 2 kg':'A: 2 m/s')+T(45,172,mode==='mass'?'B: '+v+' kg':'B: '+v+' m/s')+car(xa,128)+car(xb,257,blue);
 if(mode==='mass'){s+=R(xb-15,210-v*2,30,12+v*2,gold);read=v===2?'Mase egale: schimbări egale ale vitezei.':'Masa lui B este mai mare: viteza se schimbă mai puțin.';cap='Model ideal: forțe egale, pornire din repaus, același timp, frecări neglijate.';}
 else{read=`t = ${f(t)} s; dA = ${f(2*t)} m; dB = ${f(v*t)} m.`;cap='Ambele trasee au aceeași scară; mobilele pornesc simultan.';}
 }else if(mode==='uniform'){
 const t=4*p,x0=k?4:0,x=x0+v*t,ax=330,ay=245,tx=62,sy=9;
 s=L(64,195,264,195)+car(64+x*10,190)+T(35,108,'x = '+f(x)+' m')+T(60,226,'0')+T(245,226,'20 m',15);
 s+=A(ax,ay,600,ay,ink)+A(ax,ay,ax,40,ink)+T(560,280,'t (s)')+T(293,35,'x (m)');
 for(let i=0;i<=4;i++){s+=L(ax+i*tx,ay,ax+i*tx,ay+5)+T(ax+i*tx-4,ay+25,i,15);s+=L(ax,ay-i*5*sy,ax+248,ay-i*5*sy,'#d6e4e9',1)+T(ax-26,ay-i*5*sy+4,i*5,14)}
 s+=L(ax,ay-x0*sy,ax+248,ay-(x0+4*v)*sy,teal,3)+C(ax+t*tx,ay-x*sy,7,gold);
 read=`t = ${f(t)} s; x = ${f(x)} m; d = ${f(v*t)} m; v = ${v} m/s.`;cap='Graficul x(t) este reprezentarea coordonatei în timp, nu forma drumului.';
 }else if(mode==='acceleration'){
 const t=4*p,vel=k?v*(4-t):v*t,pos=q=>k?v*(4*q-q*q/2):v*q*q/2,px=q=>50+pos(q)*9;
 s=L(48,153,290,153)+car(px(t),149)+T(40,40,k?'Frânare':'Pornire');
 for(let i=0;i<=4;i++)s+=C(px(i),171,4,blue);
 const ax=340,ay=250,sy=15,tx=60;
 s+=A(ax,ay,600,ay,ink)+A(ax,ay,ax,43,ink)+T(555,285,'t (s)')+T(297,30,'v (m/s)',17);
 for(let i=0;i<=4;i++)s+=L(ax+i*tx,ay,ax+i*tx,ay+6)+T(ax+i*tx-4,ay+24,i,15);
 for(let i=0;i<=12;i+=3)s+=L(ax,ay-i*sy,580,ay-i*sy,'#d6e4e9',1)+T(ax-24,ay-i*sy+4,i,14);
 s+=L(ax,ay-(k?4*v:0)*sy,580,ay-(k?0:4*v)*sy,teal,3)+C(ax+t*tx,ay-vel*sy,7,gold);
 read=`t = ${f(t)} s; v = ${f(vel)} m/s; a = ${k?-v:v} m/s².`;cap='Model cu accelerație constantă pe dreaptă, în sensul pozitiv al axei.';
 }else if(mode==='inertia'){
 const x=125+280*(k?p*p:2*p-p*p),shift=Math.sin(Math.PI*p)*42*(k?-1:1);
 s=R(x-78,128,156,100,teal)+R(x-58,140,116,54,'#e5f4f4')+C(x-49,230,12,ink)+C(x+49,230,12,ink)+C(x+shift,153,12,gold)+L(x+shift,166,x,192,gold,9)+L(35,248,605,248)+A(x-50,100,x+50,100,blue);
 read=k?'La pornire, călătorul tinde să păstreze repausul.':'La frânare, călătorul tinde să își păstreze mișcarea.';cap='Schemă calitativă, nu simulare de accident. Centura ajută corpul să își schimbe mișcarea.';
 }else if(mode==='balance'){
 const delta=(v-150)*.35,y1=132-delta,y2=132+delta;
 s=P('M270 275 L320 132 L370 275 Z',teal,teal)+L(145,y1,495,y2,ink,5)+L(145,y1,145,y1+80)+L(495,y2,495,y2+80)+R(95,y1+80,100,10,gold)+R(445,y2+80,100,10,gold)+R(120,y1+40,50,40,blue)+R(464,y2+45,62,35,teal)+T(80,38,'Corp')+T(440,38,v+' g');
 read=v===150?'Echilibru: masa corpului este 150 g = 0,15 kg.':v<150?'Talerul corpului este mai coborât. Adaugă etaloane.':'Talerul etaloanelor este mai coborât. Îndepărtează etaloane.';cap='Balanță ideală cu brațe egale, zero reglat.';
 }else if(mode==='density'){
 const rho=k?4:1,w=105*Math.cbrt(v/10),x=245-w/2,y=95,n=Math.round(v*rho/3),cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
 s=R(x,y,w,w*.85,pale,ink)+P(`M${x} ${y} l32 -27 h${w} l-32 27Z`,ink,'#d9ecee')+P(`M${x+w} ${y} l32 -27 v${w*.85} l-32 27Z`,ink,'#91bac6');
 for(let i=0;i<n;i++)s+=C(x+9+(i%cols)*(w-16)/Math.max(1,cols-1),y+9+Math.floor(i/cols)*(w*.85-16)/Math.max(1,rows-1),3,teal);
 s+=T(400,105,'V = '+v+' cm³')+T(400,147,'m = '+v*rho+' g')+T(400,189,'ρ = '+rho+' g/cm³',17);
 read=`ρ = ${rho*1000} kg/m³; m = ${f(v*rho/1000)} kg; V = ${v} cm³.`;cap='Materiale convenționale; punctele sunt un cod vizual al masei, nu atomi.';
 }else if(mode==='interaction'){
 if(k===0){s=C(135+p*348,185,28,gold)+A(55,185,103,185,blue)+L(40,218,600,218);read='Efect dinamic: mingea își schimbă mișcarea.';}
 else if(k===1){s=R(240-p*20,125+p*45,160+p*40,90-p*45,gold)+A(320,55,320,118+p*45,blue)+L(60,215,580,215);read='Efect static: buretele se deformează.';}
 else{s=R(110,135,80,75,red)+R(190,135,80,75,blue)+T(135,180,'N',25,'white')+T(215,180,'S',25,'white')+C(500-160*p,172,23,'#83949f')+A(470-160*p,230,415-160*p,230,blue);read='Interacțiune magnetică de la distanță.';}
 cap='Desenul evidențiază efectul studiat, nu toate interacțiunile.';
 }else if(mode==='force'){
 const x=320,dx=(k?-1:1)*v*40;s=R(260,105,120,90,gold)+C(x,150,5,ink)+A(x,150,x+dx,150)+T(50,55,'1 N ↔ 40 unități în desen')+T(k?x+dx-5:x+dx+12,143,'F',22,red);read=`F = ${v} N; direcție orizontală, sens spre ${k?'stânga':'dreapta'}.`;cap='Originea săgeții este punctul de aplicare; lungimea este proporțională cu forța.';
 }else if(mode==='forces'){
 if(k===0){s=C(320,110,35,gold)+A(320,110,320,238)+T(336,216,'G',22,red);read='Greutatea: vertical în jos.';cap='Alungirea nu se aplică acestei situații.';}
 else if(k===1){s=R(260,120,125,70,gold)+L(60,195,580,195)+A(320,155,190,155)+A(320,80,450,80,blue)+T(460,84,'v')+T(165,145,'Ff',21,red);read='Frecarea la alunecare este opusă mișcării relative.';cap='Alungirea nu se aplică acestei situații.';}
 else{let end=260+v*32;s=L(80,75,80,230)+L(80,150,100,150);let path='M100 150';for(let i=1;i<=12;i++)path+=` L${100+(end-100)*i/13} ${i%2?131:169}`;path+=` L${end} 150`;s+=P(path,teal,'none',3)+R(end,115,65,70,gold)+L(260,103,260,197,blue,1,'4 4')+A(end+8,205,end+8-v*25,205)+T(85,55,'k = 50 N/m')+T(260,240,'Δl = '+v+' cm');read=`Fₑ = 50 × ${f(v/100)} = ${f(v*.5)} N.`;cap='Schemă în domeniul de proporționalitate al resortului; reperul punctat este lungimea nedeformată.';}
 }else if(mode==='dynamometer'){
 const y=95+v*29;
 s=R(235,25,145,244,'#edf5f5',ink)+L(285,25,285,45);
 let path='M285 45';for(let i=1;i<=12;i++)path+=` L${i%2?271:299} ${45+(y-45)*i/13}`;path+=` L285 ${y}`;s+=P(path,teal,'none',3)+L(285,y,352,y,red,3)+L(285,y,285,y+16)+R(265,y+16,40,20,gold);
 for(let i=0;i<=25;i++){const Y=95+i*5.8;s+=L(355-(i%5===0?19:8),Y,370,Y,ink,1);if(i%5===0)s+=T(383,Y+5,i/5+' N',15);}
 read=`F = ${v} N; domeniu 0–5 N; diviziune 0,2 N.`;cap='Indicatorul este legat de capătul resortului și se deplasează proporțional cu forța.';
 }else if(mode==='weight'){
 const g=k?1.6:10,G=v*g;s=R(285,60,70,60,gold)+C(320,90,4,ink)+A(320,90,320,90+G*2.2)+T(335,100+G*2.2,'G',21,red)+T(40,55,k?'Lună: g ≈ 1,6 N/kg':'Pământ: g ≈ 10 N/kg')+T(40,250,'m = '+v+' kg');
 read=`G ≈ ${f(G)} N; m = ${v} kg.`;cap='Aceeași scară a săgeții pe Pământ și pe Lună. Masa nu se schimbă.';
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="Schemă didactică">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw};
if(typeof document!=='undefined') document.addEventListener('DOMContentLoaded',()=>{
 const sim=document.querySelector('[data-scene]');if(!sim)return;
 const choice=sim.querySelector('select'),knob=sim.querySelector('[data-knob]');
 if(choice.options.length===1)choice.closest('label').hidden=true;
 if(sim.dataset.scene==='forces'&&knob){const sync=()=>knob.closest('label').hidden=choice.value!=='2';choice.addEventListener('input',sync);sync();}
});
})();
