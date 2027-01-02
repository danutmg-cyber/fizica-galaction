/* Scheme interactive de mecanică; toate calculele și desenele funcționează local. */
(()=>{'use strict';
const modes={
 reference:['Reper',['Șosea','Autobuz'],'Viteza',1,5,3],trajectory:['Traseu',['Dreaptă','Cerc','Curbă'],'',1,1,1],
 distance:['Traseu',['Dus','Dus–întors'],'Lungime',2,10,5],speed:['Comparație',['Două mobile'],'Viteza B',1,5,3],
 uniform:['Sens',['Spre gradații mai mari','Spre gradații mai mici'],'Viteza',0,4,2],
 acceleration:['Mișcare',['Pornire','Frânare'],'Accelerație',1,3,2],inertia:['Situație',['Frânare','Pornire'],'',1,1,1],
 mass:['Comparație',['Aceeași acțiune'],'Masa B',2,6,4],balance:['Corp de măsurat',['Corp A','Corp B'],'Etaloane',1,5,3],
 density:['Material',['Material A','Material B'],'Volum',10,40,20],interaction:['Fenomen',['Minge','Burete','Magnet și fier'],'',1,1,1],
 force:['Sens',['Spre dreapta','Spre stânga'],'Forță',1,5,3],forces:['Forță',['Greutate','Frecare','Forță elastică'],'Alungire',1,4,2],
 dynamometer:['Instrument',['0–5 N'],'Forță',0,25,11],weight:['Loc',['Pământ','Lună'],'Masă',1,6,2]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',gold='#eeb846',pale='#b2dfdf';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" rx="3"/>`;
const T=(x,y,t,z=19,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c=ink,f='none',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const A=(x,y,u,z,c=red)=>{const a=Math.atan2(z-y,u-x),head=Math.min(10,Math.hypot(u-x,z-y)*.65);return L(x,y,u,z,c,3)+P(`M${u-head*Math.cos(a-.45)} ${z-head*Math.sin(a-.45)} L${u} ${z} L${u-head*Math.cos(a+.45)} ${z-head*Math.sin(a+.45)}`,c,'none',3)};
const car=(x,y,c=teal)=>R(x-35,y-30,70,25,c)+R(x-21,y-44,42,15,c)+C(x-21,y-4,9,ink)+C(x+21,y-4,9,ink);
const f=x=>x.toLocaleString('ro-RO',{maximumFractionDigits:2});
function draw(mode,k,v,p=0,opts={}){if(investigated.includes(mode)&&(opts.stage!==undefined||mode!=='uniform'))return drawPractice(mode,k,v,p,opts);let s='',read='',cap='';
 if(mode==='reference'){
 const dx=v*4*p*14,bus=k?155:155+dx,tree=k?530-dx:530;
 s=L(35,240,605,240)+R(bus-60,130,120,82,teal)+C(bus-37,218,12,ink)+C(bus+37,218,12,ink)+R(bus-40,142,80,40,'#d7eff2')+C(bus,158,12,gold)+R(bus-9,170,18,24,gold)+R(tree-6,85,12,44,'#846750')+C(tree,69,27,'#79ab7f')+T(tree-20,31,'Copac',14)+T(42,40,k?'Reper: autobuz':'Reper: șosea')+T(42,68,'t = '+f(4*p)+' s')+T(bus-33,255,'Autobuz',16)+L(bus,218,bus,240,blue,1,'4 4');
 read=k?'Călătorul este în repaus față de autobuz; copacul se deplasează relativ.':`Autobuzul a parcurs ${f(v*4*p)} m față de șosea.`;
 cap='Cele două reprezentări descriu aceeași situație fizică, în repere diferite. Timpul afișat este timpul modelului.';
 }else if(mode==='trajectory'){
 let x,y;if(k===0){x=65+510*p;y=170;s=L(65,170,575,170,blue,3,'7 5');}
 else if(k===1){const a=2*Math.PI*p;x=320+105*Math.cos(a);y=155+105*Math.sin(a);s=`<circle cx="320" cy="155" r="105" fill="none" stroke="${blue}" stroke-dasharray="7 5" stroke-width="3"/>`;}
 else{x=65+510*p;y=235-580*p*(1-p);s=P('M65 235 Q320 -55 575 235',blue,'none',3);}
 for(let i=0;i<=Math.floor(p*8);i++){const q=i/8;let xx,yy;if(k===0){xx=65+510*q;yy=170}else if(k===1){xx=320+105*Math.cos(2*Math.PI*q);yy=155+105*Math.sin(2*Math.PI*q)}else{xx=65+510*q;yy=235-580*q*(1-q)}s+=C(xx,yy,4,blue)}s+=C(x,y,13,gold);read=['Traiectorie rectilinie.','Traiectorie circulară.','Traiectorie curbilinie.'][k];cap='Punctele mici arată poziții succesive la intervale egale de timp. Linia este traiectoria, nu graficul vitezei.';
 }else if(mode==='distance'){
 const pos=k?(p<=.5?2*p:2*(1-p)):p,x=80+460*pos;
 s=L(80,205,540,205,blue,4)+car(x,200)+T(50,246,'0 m')+T(505,246,v+' m')+L(80,200,80,225)+L(540,200,540,225)+T(52,55,'Distanță parcursă: '+f(v*p*(k?2:1))+' m');
 read=`Poziție: ${f(v*pos)} m; distanță parcursă: ${f(v*p*(k?2:1))} m.`;cap='La întoarcere, coordonata scade, dar distanța parcursă continuă să crească.';
 }else if(mode==='speed'||mode==='mass'){
 const t=4*p,xa=65+(mode==='mass'?p*p*150:2*t*22),xb=65+(mode==='mass'?p*p*300/v:v*t*22);
 s=L(45,133,600,133)+L(45,262,600,262)+T(45,38,mode==='mass'?'A: 2 kg':'A: 2 m/s')+T(45,172,mode==='mass'?'B: '+v+' kg':'B: '+v+' m/s')+car(xa,128)+car(xb,257,blue);
 if(mode==='mass'){s+=R(xb-15,210-v*2,30,12+v*2,gold);for(let i=0;i<=5;i++){const X=65+i*30;s+=L(X,133,X,143,ink,1)+L(X,262,X,272,ink,1)}s+=A(xa,75,xa+30,75,red)+A(xb,204,xb+30,204,red)+T(465,38,'Aceeași forță',15);read=v===2?'Mase egale: schimbări egale ale vitezei.':'Masa lui B este mai mare: viteza se schimbă mai puțin.';cap='Model ideal: forțe egale, pornire din repaus, același timp, frecări neglijate.';}
 else{read=`t = ${f(t)} s; dA = ${f(2*t)} m; dB = ${f(v*t)} m.`;cap='Ambele trasee au aceeași scară; mobilele pornesc simultan.';}
 }else if(mode==='uniform'){
 // Sens separat de valoarea vitezei. Toate gradațiile sunt între 0 și 20 m.
 const t=4*p,x0=k?20:0,d=v*t,x=k?x0-d:x0+d;
 const roadX=q=>65+q*10,ax=350,ay=245,tx=57,sy=9;
 s=T(35,42,'Poziția pe axă',18)+T(35,76,'x = '+f(x)+' m',20)+T(35,106,'d = '+f(d)+' m',18);
 s+=A(58,195,280,195,ink)+T(252,248,'x (m)',15);
 for(let q=0;q<=20;q+=5){const X=roadX(q);s+=L(X,195,X,207)+T(X-(q<10?4:7),226,String(q),13);}
 s+=car(roadX(x),190)+C(roadX(x0),195,4,blue);
 if(v!==0){const u=roadX(x);s+=A(u,127,u+(k?-30:30),127,teal);}
 else s+=T(60,130,'Repaus',16,teal);
 s+=A(ax,ay,600,ay,ink)+A(ax,255,ax,25,ink)+T(598,265,'t (s)',15)+T(315,22,'x (m)',15);
 for(let i=0;i<=4;i++){const X=ax+i*tx;s+=L(X,ay,X,ay+5)+T(X-4,ay+22,i,14);}
 for(let q=0;q<=20;q+=5){const Y=ay-q*sy;if(q!==0)s+=L(ax,Y,ax+4*tx,Y,'#d6e4e9',1);s+=L(ax-4,Y,ax,Y)+T(ax-28,Y+5,String(q),13);}
 s+=L(ax,ay-x0*sy,ax+4*tx,ay-(k?x0-4*v:x0+4*v)*sy,teal,3)+C(ax+t*tx,ay-x*sy,6,gold);
 read=`t = ${f(t)} s; x = ${f(x)} m; v = ${f(v)} m/s; d = ${f(v)} × ${f(t)} = ${f(d)} m.`;
 cap=v===0?'Repaus: poziția nu se schimbă, iar distanța parcursă este zero.':k?'Mobilul merge spre gradații mai mici. Distanța se află scăzând poziția mai mică din cea mai mare.':'Mobilul merge spre gradații mai mari. Distanța se află scăzând poziția mai mică din cea mai mare.';
 }else if(mode==='acceleration'){
 const t=4*p,vel=k?v*(4-t):v*t,pos=q=>k?v*(4*q-q*q/2):v*q*q/2,px=q=>50+pos(q)*9;
 s=L(48,153,290,153)+car(px(t),149)+T(40,40,k?'Frânare':'Pornire');
 for(let i=0;i<=4;i++)s+=C(px(i),171,4,blue);
 const ax=340,ay=250,sy=15,tx=60;
 s+=A(ax,ay,600,ay,ink)+A(ax,ay,ax,43,ink)+T(555,285,'t (s)')+T(297,30,'v (m/s)',17);
 for(let i=0;i<=4;i++)s+=L(ax+i*tx,ay,ax+i*tx,ay+6)+T(ax+i*tx-4,ay+24,i,15);
 for(let i=0;i<=12;i+=3)s+=L(ax,ay-i*sy,580,ay-i*sy,'#d6e4e9',1)+T(ax-24,ay-i*sy+4,i,14);
 s+=L(ax,ay-(k?4*v:0)*sy,580,ay-(k?0:4*v)*sy,teal,3)+C(ax+t*tx,ay-vel*sy,7,gold);
 read=`t = ${f(t)} s; v = ${f(vel)} m/s; valoarea accelerației = ${v} m/s² (${k?'frânare':'pornire'}).`;cap='Model cu creșterea sau scăderea uniformă a vitezei, fără schimbarea sensului.';
 }else if(mode==='inertia'){
 const x=125+280*(k?p*p:2*p-p*p),shift=Math.sin(Math.PI*p)*42*(k?-1:1);
 s=R(x-78,128,156,100,teal)+R(x-58,140,116,54,'#e5f4f4')+C(x-49,230,12,ink)+C(x+49,230,12,ink)+C(x+shift,153,12,gold)+L(x+shift,166,x,192,gold,9)+L(35,248,605,248)+A(x-50,100,x+50,100,blue)+L(x,137,x,194,blue,1,'4 4')+T(42,43,k?'Pornire: călătorul rămâne în urmă':'Frânare: călătorul se deplasează înainte față de autobuz',18);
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
const investigated=['distance','speed','uniform','acceleration','balance','density','force','forces','dynamometer','weight'];
const tt=(label,unit,answer,stage,extra={})=>({label,unit,answer,stage,...extra});
const anim=(from,to,duration)=>({animate:true,from,to,duration});
const round=x=>Math.round(x*100)/100;
function experimentData(mode,k,v){
 if(mode==='distance')return {length:v,total:k?2*v:v,time:k?4:2};
 if(mode==='speed')return {a:2,b:v,time:4};
 if(mode==='uniform')return {x0:k?20:0,xs:Array.from({length:5},(_,i)=>k?20-v*i:v*i),distance:4*v,speed:v};
 if(mode==='acceleration')return {start:k?4*v:0,end:k?0:4*v,t:4,a:v};
 if(mode==='balance')return {mass:80+v*20+k*10};
 if(mode==='density')return {rho:k?4:2,vol:v,m:(k?4:2)*v,initial:30,final:30+v};
 if(mode==='force')return {force:v};
 if(mode==='forces')return {stiffness:25*v,force:v};
 if(mode==='dynamometer')return {reading:round(v*.2)};
 return {mass:v,g:k?1.6:10,weight:round(v*(k?1.6:10)),other:round(v*(k?10:1.6))};
}
function investigation(mode,k,v){
 const d=experimentData(mode,k,v);
 switch(mode){
 case 'distance':return [tt('Citește poziția inițială','m',0,0),tt('Citește gradația la capătul drumului dus','m',v,1,anim(0,k?.5:1,2)),...(k?[tt('Citește poziția după întoarcere','m',0,2,anim(.5,1,2))]:[]),tt('Calculează distanța totală parcursă','m',d.total,3,{position:1}),tt('Citește durata totală a mișcării','s',d.time,4,{position:1})];
 case 'speed':return [tt('Urmărește mobilele; citește distanța parcursă de A','m',8,0,anim(0,1,4)),tt('Citește distanța parcursă de B','m',4*v,1,{position:1}),tt('Citește durata mișcării','s',4,2,{position:1}),tt('Calculează viteza lui A','m/s',2,3,{position:1}),tt('Calculează viteza lui B','m/s',v,4,{position:1}),tt('Ce distanță parcurge B în 6 s, la aceeași viteză?','m',6*v,5,{position:1}),tt('În cât timp parcurge B distanța de '+(8*v)+' m?','s',8,6,{position:1}),tt('Transformă viteza mobilului B în km/h','km/h',round(v*3.6),7,{position:1}),tt('Transformă viteza de '+f(round(7.2*v))+' km/h în m/s','m/s',2*v,8,{position:1})];
 case 'uniform':return [...d.xs.map((x,i)=>tt('Citește poziția la t = '+i+' s','m',x,i,i===0?{position:0}:anim((i-1)/4,i/4,1))),tt('Calculează distanța totală (scade poziția mai mică din cea mai mare)','m',d.distance,5,{position:1}),tt('Calculează viteza în cele 4 s','m/s',v,6,{position:1}),tt('Calculează distanța parcursă în 6 s','m',6*v,7,{position:1}),...(v?[tt('Calculează durata parcurgerii a '+(8*v)+' m','s',8,8,{position:1})]:[])];
 case 'acceleration':return [tt('Citește viteza inițială de pe grafic','m/s',d.start,0),tt('Urmărește pornirea sau frânarea; citește viteza finală','m/s',d.end,1,anim(0,1,4)),tt('Citește durata schimbării vitezei','s',4,2,{position:1}),tt('Calculează cu cât s-a modificat viteza','m/s',4*v,3,{position:1}),tt('Calculează valoarea accelerației medii','m/s²',v,4,{position:1})];
 case 'balance':return [tt('Reglează etaloanele până la echilibru, apoi citește masa corpului','g',d.mass,0,{adjust:{min:0,max:250,step:10,initial:0,target:d.mass}}),tt('Transformă masa în kilograme','kg',d.mass/1000,1)];
 case 'density':return [tt('Citește masa de pe cântar','g',d.m,0),tt('Citește volumul inițial al apei','mL',d.initial,1),tt('Citește volumul final la baza meniscului','mL',d.final,2),tt('Calculează volumul solidului','cm³',d.vol,3),tt('Calculează densitatea','g/cm³',d.rho,4),tt('Transformă densitatea în SI','kg/m³',d.rho*1000,5),tt('Calculează masa unui corp de '+(2*v)+' cm³ din același material','g',d.rho*2*v,6),tt('Calculează volumul unui corp de '+(3*d.m)+' g din același material','cm³',3*v,7),tt('Transformă densitatea de '+(d.rho*1500)+' kg/m³ în g/cm³','g/cm³',d.rho*1.5,8)];
 case 'force':return [tt('Numără intervalele unitate ale săgeții; citește valoarea forței','N',v,0),tt('Cât măsoară săgeata pe hârtie la scara 2 cm pentru 1 N?','cm',2*v,1)];
 case 'forces':return k===2?[...Array.from({length:3},(_,i)=>[tt('Măsurarea '+(i+1)+': citește alungirea resortului','cm',i+1,i*2),tt('Măsurarea '+(i+1)+': citește valoarea forței de pe dinamometru','N',round(d.stiffness*(i+1)/100),i*2+1)]).flat(),tt('Calculează constanta resortului în SI, folosind ultima pereche F și Δl','N/m',d.stiffness,6)]:[tt('Citește valoarea forței reprezentate; o diviziune reprezintă 1 N','N',v,0)];
 case 'dynamometer':return [tt('Determină valoarea unei diviziuni mici','N',.2,0),tt('Verifică indicația dinamometrului fără sarcină','N',0,1),tt('Citește forța indicată de dinamometru după încărcare','N',d.reading,2)];
 case 'weight':return [tt('Citește masa corpului','kg',v,0),tt('Calculează greutatea în locul ales','N',d.weight,1),tt('Calculează greutatea aceluiași corp în celălalt loc','N',d.other,2),tt('Calculează masa unui corp cu greutatea '+f(d.weight*2)+' N în locul ales','kg',2*v,3)];
 default:return [];
 }
}
const svgOut=(s,read,cap)=>({svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" role="img" aria-label="Instrument și reprezentare experimentală">${s}</svg>`,read,cap});
function axisRoad(x,y,scale,max,label){let s=L(x,y,x+max*scale,y,ink,2);for(let i=0;i<=max;i++){const major=max>10?i%5===0:true;s+=L(x+i*scale,y,x+i*scale,y+(major?9:5),ink,1);if(major)s+=T(x+i*scale-(i>=10?8:4),y+25,i,14)}return s+T(x+max*scale+11,y+25,label,15);}
function graph(x,y,w,h,xmax,ymax,xstep,ystep,xlabel,ylabel){
 const X=u=>x+w*u/xmax,Y=v=>y-h*v/ymax;let s='';
 for(let i=0;i<=xmax+1e-8;i+=xstep)s+=L(X(i),y-h,X(i),y,'#d7e5ea',1)+T(X(i)-5,y+20,f(i),13);
 for(let j=0;j<=ymax+1e-8;j+=ystep)s+=L(x,Y(j),x+w,Y(j),'#d7e5ea',1)+T(x-31,Y(j)+4,f(j),13);
 s+=L(x,y,x+w+10,y,ink,2)+L(x,y,x,y-h-10,ink,2)+T(x+w-13,y+40,xlabel,15)+T(x-28,y-h-17,ylabel,15);return {s,X,Y};
}
function spring(x,y1,y2){let z=`M${x} ${y1}`;for(let i=1;i<=12;i++)z+=` L${x+(i%2?-13:13)} ${y1+(y2-y1)*i/13}`;return P(z+` L${x} ${y2}`,teal,'none',3)}
function drawPractice(mode,k,v,p,o){
 const d=experimentData(mode,k,v),stage=o.stage??0,rec=o.recorded??[];let s='',read='',cap='';
 if(mode==='distance'){
  const pos=k?(p<=.5?2*p:2*(1-p)):p,X=z=>65+510*z/v;
  s=T(45,40,'Cronometru: '+f(d.time*p)+' s',24)+axisRoad(65,210,510/v,v,'m')+car(X(v*pos),205)+L(X(v*pos),191,X(v*pos),210,red,2,'4 3');
  if(k)s+=T(230,110,p<=.5?'Drumul dus':'Drumul de întoarcere',20);
  read='Citește poziția la marcajul mobilului. Distanța totală este suma porțiunilor.';cap='La întoarcere, gradația scade; distanța parcursă crește. Scara rămâne fixă în scenariul ales.';
 }else if(mode==='speed'){
  const t=4*p,X=q=>65+q*24;
  s=T(45,32,'Cronometru: '+f(t)+' s',23)+T(45,72,'Mobilul A',20)+axisRoad(65,132,24,20,'m')+car(X(2*t),127)+L(X(2*t),110,X(2*t),132,red,2,'4 3')+T(45,203,'Mobilul B',20)+axisRoad(65,265,24,20,'m')+car(X(v*t),260,blue)+L(X(v*t),243,X(v*t),265,red,2,'4 3');
  read='Citește pozițiile ambelor mobile pe aceeași scară și timpul comun.';cap='Mobilele pornesc simultan de la zero. În calcule folosește v = d/Δt, d = v×Δt sau Δt = d/v.';
 }else if(mode==='uniform'){
  const t=4*p,x=k?20-v*t:v*t,X=q=>45+q*11,g=graph(350,257,220,200,4,20,1,5,'t (s)','x (m)');
  s=T(35,47,'t = '+f(t)+' s',22)+T(34,77,'Poziția pe axă',18)+axisRoad(45,205,11,20,'m')+car(X(x),200)+L(X(x),184,X(x),205,red,2,'4 3')+g.s;
  const n=Math.min(5,rec.length);if(n===5)s+=L(g.X(0),g.Y(rec[0]),g.X(4),g.Y(rec[4]),teal,3);
  for(let i=0;i<n;i++)s+=C(g.X(i),g.Y(rec[i]),6,teal);
  s+=C(g.X(t),g.Y(x),4,gold);
  if(v===0)s+=T(65,125,'Repaus',19);
  read='Citește poziția și validează perechea timp–poziție. Punctele verde-albăstrui sunt datele înscrise în tabel.';cap=n===5?'Graficul este construit din cele cinci citiri validate. Linia orizontală indică repausul.':'Linia graficului apare după validarea celor cinci citiri; punctul galben indică momentul curent.';
 }else if(mode==='acceleration'){
  const t=4*p,vel=k?v*(4-t):v*t,pos=q=>k?v*(4*q-q*q/2):v*q*q/2,px=q=>45+pos(q)*8,g=graph(350,257,220,180,4,12,1,1,'t (s)','v (m/s)');
  s=T(38,40,k?'Frânare':'Pornire',22)+T(38,68,'t = '+f(t)+' s',19)+L(40,190,290,190)+car(px(t),185)+g.s;
  for(let i=0;i<=4;i++)s+=C(px(i),210,4,blue);
  s+=L(g.X(0),g.Y(d.start),g.X(4),g.Y(d.end),teal,3)+C(g.X(t),g.Y(vel),7,gold);
  read='Citește viteza pe axa verticală, la momentul corespunzător.';cap='Pozițiile marcate sunt la intervale de 1 s. Calculăm valoarea accelerației din diferența pozitivă dintre viteze și durată. Evoluția uniformă a vitezei este extindere calitativă.';
 }else if(mode==='balance'){
  const et=o.adjust??0,delta=Math.max(-36,Math.min(36,(et-d.mass)*.32)),y1=135-delta,y2=135+delta;
  s=P('M270 286 L320 135 L370 286 Z',teal,teal)+L(145,y1,495,y2,ink,5)+L(145,y1,145,y1+80)+L(495,y2,495,y2+80)+R(95,y1+80,100,10,gold)+R(445,y2+80,100,10,gold)+R(120,y1+40,50,40,blue)+T(65,40,'Corp necunoscut',19)+T(447,40,'Etaloane',19)+T(449,65,et+' g',22);
  if(et>0)s+=R(464,y2+45,62,35,teal)+T(469,y2+68,et,16,'white');
  s+=L(310,135,330,135,red,2)+T(230,320,et===d.mass?'Echilibru':'Talerul mai greu coboară',18);
  read=et===d.mass?'Balanța este în echilibru.':'Reglează etaloanele până la echilibru.';cap='Brațe egale; masa necunoscută nu este afișată înainte de echilibru.';
 }else if(mode==='density'){
  s=stage===0?T(35,34,'Cântar digital',21)+R(35,80,220,150,'#dce8ed',ink)+R(67,150,155,64,'#e1f4eb',ink)+T(83,190,d.m+' g',35)+R(103,64,78,56,teal,ink):T(35,85,'Masa consemnată',21)+T(35,122,d.m+' g',30);
  const lev=stage<2?d.initial:d.final,left=355,right=510,mid=432.5,y=300-3*lev,h=v*3*(right-left)/110;
  s+=P(`M${left} ${y-8} Q${mid} ${y+8} ${right} ${y-8} V300 H${left} Z`,'none','#a8d7e8')+P(`M${left} ${y-8} Q${mid} ${y+8} ${right} ${y-8}`,blue,'none',3)+P('M355 55 V300 H510 V55',ink,'none',3);
  if(stage>=2)s+=R(377.5,295-h,110,h,teal,ink);
  for(let i=0;i<=80;i++){const Y=300-3*i;s+=L(right-(i%10===0?25:i%5===0?15:7),Y,right,Y,ink,1);if(i%10===0)s+=T(522,Y+5,i,14)}
  s+=T(524,38,'mL',16)+L(mid,y,right,y,red,1,'4 4');
  read=stage===0?'Citește masa corpului.':stage===1?'Citește volumul inițial la baza meniscului.':stage===2?'Citește volumul apei cu solidul complet scufundat.':'Folosește citirile consemnate în tabel.';
  cap='Materiale convenționale omogene, mai dense decât apa. Desenul simbolic al cântarului și al vasului nu are scară comună. 1 mL = 1 cm³.';
 }else if(mode==='force'){
  const end=320+(k?-1:1)*40*v;
  s=T(54,48,'Scara: fiecare interval = 1 N',23)+R(275,114,90,84,gold,ink)+C(320,155,5,ink);
  for(let i=-5;i<=5;i++)s+=L(320+40*i,155,320+40*i,232,'#c0d8dd',1,'3 4')+L(320+40*i,227,320+40*i,239,ink,2);
  s+=L(120,233,520,233,ink,2)+A(320,155,end,155,red)+T(k?end-21:end+12,143,'F',22,red);
  read='Identifică punctul de aplicare, direcția, sensul și valoarea forței.';cap='Numărăm intervalele de la originea săgeții până la vârf. Valoarea este pozitivă în ambele sensuri.';
 }else if(mode==='forces'&&k<2){
  const step=32,end=k?320-v*step:115+v*step;
  s=T(45,37,'Scara: fiecare interval = 1 N',22);
  if(k===0){s+=C(320,115,30,gold)+A(320,115,320,end)+T(338,end,'G',22,red);for(let i=0;i<=4;i++)s+=L(350,115+i*step,368,115+i*step,ink,1);s+=L(360,115,360,243,ink,1);}
  else{s+=R(280,100,100,70,gold)+L(70,170,580,170)+A(320,135,end,135)+A(320,74,450,74,blue)+T(462,79,'v',18)+T(end-18,124,'Ff',21,red);for(let i=0;i<=4;i++)s+=L(320-i*step,187,320-i*step,204,ink,1);s+=L(192,195,320,195);}
  read=k?'Frecarea la alunecare este opusă mișcării relative.':'Greutatea este verticală, în jos.';cap='Citește valoarea forței numărând intervalele egale ale scalei.';
 }else if(mode==='forces'){
  const n=Math.min(3,Math.floor(stage/2)+1),F=d.stiffness*n/100,y=125+n*25,g=graph(370,258,210,180,4,4,1,1,'Δl (cm)','F (N)');
  s=T(35,42,'Resort vertical',20)+L(50,62,190,62,ink,4)+spring(105,65,y)+L(105,y,105,y+16)+R(87,y+16,36,25,gold)+L(60,125,155,125,blue,1,'4 4');
  for(let i=0;i<=4;i++)s+=L(155,125+i*25,170,125+i*25,ink,2)+T(175,130+i*25,i,14);
  s+=L(163,125,163,225,ink,1)+T(149,105,'cm',16)+L(105,y,163,y,red,2,'4 4')+T(38,294,'Dinamometru ideal:',17)+R(35,302,235,32,'#e1f4eb',ink)+T(52,325,f(F)+' N',23)+g.s+C(g.X(0),g.Y(0),5,teal);
  const count=Math.floor(Math.min(6,rec.length)/2);
  for(let i=0;i<count;i++)s+=C(g.X(rec[2*i]),g.Y(rec[2*i+1]),6,teal);
  if(count===3)s+=L(g.X(0),g.Y(0),g.X(rec[4]),g.Y(rec[5]),teal,3);
  read='Citește alungirea de la reperul nedeformat și forța pe afișaj. Fiecare pereche validată adaugă un punct.';cap='Domeniul elastic de proporționalitate. Pentru k = F/Δl, transformă centimetrii în metri.';
 }else if(mode==='dynamometer'){
  const reading=stage<2?0:d.reading,y=75+reading*36;
  s=R(240,26,135,250,'#edf5f5',ink)+L(275,26,275,45)+spring(275,45,y)+L(275,y,349,y,red,3)+L(275,y,275,y+23);
  if(stage>=2&&reading>0)s+=R(256,y+23,38,28,gold,ink);
  for(let i=0;i<=25;i++){const Y=75+i*7.2;s+=L(354-(i%5===0?22:9),Y,370,Y,ink,1);if(i%5===0)s+=T(383,Y+5,i/5+' N',15)}
  s+=T(35,50,'Domeniul 0–5 N',21);read='Verifică zeroul și citește perpendicular pe scară.';cap='Între două valori întregi există cinci intervale egale. Forța cu care este încărcat instrumentul rămâne în domeniul său.';
 }else if(mode==='weight'){
  const other=stage===2,local=other?1-k:k,G=other?d.other:d.weight;s=T(40,39,local?'Lună: g ≈ 1,6 N/kg':'Pământ: g ≈ 10 N/kg',23)+R(245,70,150,57,gold,ink)+T(142,105,v+' kg',26)+C(320,99,4,ink)+A(320,99,320,99+G*2.7)+T(340,Math.max(145,112+G*2.7),'G',22,red);
  if(stage===2)s+=T(40,295,k?'Compară cu Pământul (g ≈ 10 N/kg).':'Compară cu Luna (g ≈ 1,6 N/kg).',20);
  read='Masa este aceeași în ambele locuri. Calculează greutatea folosind accelerația gravitațională locală.';cap='Greutatea este o forță, nu se exprimă în kg. Săgeata reprezintă aceeași scară în ambele cazuri.';
 }
 return svgOut(s,read,cap);
}

window.LessonScenes={modes,draw,investigation,seriesStride:1,temporal:['reference','trajectory','inertia','mass','interaction']};
})();
