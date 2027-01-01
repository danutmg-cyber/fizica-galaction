/* Modele didactice originale, cu calcule locale și diagrame responsive. */
(()=>{'use strict';
const modes={
 equilibrium:['Contact',['Fără contact termic','În contact termic'],'Temperatura A',30,60,40],
 thermometer:['Scară',['Celsius (°C)','Kelvin (K)','Fahrenheit (°F)'],'Temperatura',-20,100,20],
 heat:['Transmitere',['Conducție','Convecție','Radiație'],'',1,1,1],
 dilation:['Proces',['Încălzire','Răcire'],'Modificare',1,5,3],
 phase:['Transformare',['Topire','Solidificare','Evaporare','Fierbere','Condensare','Sublimare','Desublimare'],'',1,1,1],
 water:['Model',['Apă lichidă: 0–20 °C','Înghețare','Circuitul apei'],'Temperatura',0,20,4]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',gold='#eeb846',pale='#b2dfdf',water='#a4d5ed';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none',rx=3)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${c}" stroke="${stroke}" rx="${rx}"/>`;
const T=(x,y,t,z=19,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c=ink,f='none',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const A=(x,y,u,z,c=red)=>{const a=Math.atan2(z-y,u-x);return L(x,y,u,z,c,3)+P(`M${u-9*Math.cos(a-.45)} ${z-9*Math.sin(a-.45)} L${u} ${z} L${u-9*Math.cos(a+.45)} ${z-9*Math.sin(a+.45)}`,c,'none',3)};
const f=x=>x.toLocaleString('ro-RO',{maximumFractionDigits:2});
const rgb=(temp)=>{const q=Math.min(1,Math.max(0,(temp-15)/45));return `rgb(${Math.round(71+150*q)},${Math.round(155-65*q)},${Math.round(207-135*q)})`;};
function phaseBox(state,x,y,count){
 let s=R(x,y,120,105,'#f1f7fa',ink);if(count===0)return s;
 if(state===0){const rows=Math.ceil(count/4),h=rows*14+5;s+=R(x+31,y+105-h,58,h,'#b7dfec',blue);for(let i=0;i<count;i++)s+=C(x+38+(i%4)*14,y+97-Math.floor(i/4)*14,2.4,blue);}
 else if(state===1){const h=10+count*2;s+=R(x+3,y+105-h,114,h,water);for(let i=0;i<count;i++)s+=C(x+10+(i*19)%100,y+100-(i*13)%Math.max(1,h-8),2.5,blue);}
 else{for(let i=0;i<count;i++)s+=C(x+10+(i*37)%105,y+12+(i*29)%87,2.6,blue);}
 return s;
}
function draw(mode,k,v,p=0){let s='',read='',cap='';
if(mode==='equilibrium'){
 const q=k?1-(1-p)**2:0,eq=(v+20)/2,ta=v+(eq-v)*q,tb=20+(eq-20)*q;
 s=R(65,70,200,170,rgb(ta),ink)+R(375,70,200,170,rgb(tb),ink)+T(83,103,'Corp A',20,'white')+T(393,103,'Corp B',20,'white')+T(94,159,f(ta)+' °C',32,'white')+T(404,159,f(tb)+' °C',32,'white');
 if(k){s+=R(265,140,110,25,'#d7e5df',ink);if(p<1)s+=A(280,152,360,152,red);else s+=T(291,158,'=',25,ink);}
 else{s+=L(320,55,320,250,ink,2,'5 5');}
 read=`A: ${f(ta)} °C; B: ${f(tb)} °C; diferență: ${f(ta-tb)} K.`+(k&&p===1?' Echilibru termic.':'');
 cap='Două corpuri identice, izolate de exterior; cursorul arată evoluția schematică, nu timpul real. Media finală se aplică acestui model.';
}else if(mode==='thermometer'){
 const conv=x=>k===1?x+273.15:k===2?x*1.8+32:x,unit=['°C','K','°F'][k],y=x=>247-(x+20)*1.75;
 s=R(241,29,45,230,'#f2f7fa',ink)+R(257,y(v),13,259-y(v),red)+C(264,263,22,red);
 for(let t=-20;t<=100;t+=2){const yy=y(t),major=t%20===0;s+=L(286,yy,major?308:296,yy,ink,major?2:1);if(major)s+=T(314,yy+5,f(conv(t))+' '+unit,16);}
 s+=L(226,y(v),286,y(v),red,2)+T(36,80,'Indicație',20)+T(36,116,f(conv(v))+' '+unit,29,red);
 read=`t = ${f(v)} °C; T = ${f(v+273.15)} K; t = ${f(v*1.8+32)} °F.`;
 cap='Diviziunile mici reprezintă 2 °C = 2 K = 3,6 °F. Cursorul selectează indicația, nu durata stabilizării.';
}else if(mode==='heat'){
 if(k===0){s=R(66,107,508,75,'#bad0de',ink);for(let i=0;i<12;i++){let hot=Math.max(.12,Math.min(1,p*1.35-i/12));s+=R(68+i*42.1,109,42,71,rgb(15+45*hot), 'none',0);}s+=T(60,69,'Capăt cald')+T(475,69,'Capăt rece')+A(85,226,530,226,red);
 read='Conducție: transfer de energie prin bară fără deplasarea ei ca întreg.';}
 else if(k===1){s=P('M155 45 V260 H485 V45',ink,'none',3)+R(158,82,324,176,water,'none',0)+R(160,265,90,12,red)+T(35,282,'Sursă',16)+A(205,229,205,109,red)+A(229,102,410,102,red)+A(435,110,435,230,blue)+A(410,240,229,240,blue);
 for(let i=0;i<8;i++){const a=(i/8+p)*Math.PI*2;s+=C(320+110*Math.cos(a),172+60*Math.sin(a),6,Math.cos(a)<0?red:blue);}
 read='Convecție: fluidul încălzit de jos poate urca, iar fluidul mai rece coboară.';}
 else{s=C(92,152,45,gold)+R(495,85,40,135,rgb(18+20*p),ink)+T(38,85,'Sursă')+T(464,56,'Corp')+T(233,250,'Spațiu / vid');for(let i=0;i<5;i++){const y=104+i*24;s+=A(140,y,145+340*p,y,gold);}read='Radiație: energia se poate transmite și prin vid.';}
 cap='Model calitativ: culorile și săgețile indică transferul de energie, nu deplasarea unei substanțe numite căldură.';
}else if(mode==='dilation'){
 const q=k?1-p:p,ref=110,end=430+q*v*18;
 s=L(ref,80,ref,220,ink,5)+R(ref,116,end-ref,60,rgb(20+30*q),ink)+L(430,88,430,210,blue,2,'5 4')+R(545,78,22,142,ink)+L(end,199,545,199,ink,1)+T(115,66,'Bară fixată la un capăt')+T(420,240,'Rost',18)+T(110,225,'Reper rece',16);
 if(end>430.5)s+=A(430,92,end,92);
 read=k?`Contracție: scurtare de ${f(p*v)} mm față de lungimea caldă.`:`Dilatare: alungire de ${f(p*v)} mm față de lungimea rece.`;
 cap='Modificarea este exagerată în desen; valoarea este impusă de model, nu calculată dintr-un coeficient de dilatare.';
}else if(mode==='phase'){
 const names=['Solid','Lichid','Gaz'],pairs=[[0,1],[1,0],[1,2],[1,2],[2,1],[0,2],[2,0]],pair=pairs[k],gain=[0,2,3,5].includes(k),graph=k===0||k===3;
 const x1=graph?30:80,x2=graph?190:430,y=graph?111:100;
 const q=graph?Math.max(0,Math.min(1,(p-.25)/(k===0?.5:.75))):p,converted=Math.round(q*16);
 s+=phaseBox(pair[0],x1,y,16-converted)+phaseBox(pair[1],x2,y,converted)+T(x1+15,y-12,names[pair[0]],18)+T(x2+15,y-12,names[pair[1]],18)+A(x1+122,y+52,x2-3,y+52,gain?red:blue)+T(x1+8,y+138,gain?'Primește căldură':'Cedează căldură',17);
 if(graph){const ax=370,ay=250,zero=158,xx=[ax,ax+58,ax+153,ax+218],yy=k===0?[207,zero,zero,95]:[210,zero,zero,zero],i=p<.25?0:p<.75?1:2,lo=[0,.25,.75][i],hi=[.25,.75,1][i],z=(p-lo)/(hi-lo);
 s+=A(ax,ay,605,ay,ink)+A(ax,ay,ax,49,ink)+T(343,39,'θ (°C)',17)+T(560,278,'t',18)+T(ax-24,zero+4,k===0?'0':'100',15)+L(ax,zero,588,zero,'#c7dce5',1,'4 4')+P(`M${xx[0]} ${yy[0]} L${xx[1]} ${yy[1]} L${xx[2]} ${yy[2]} L${xx[3]} ${yy[3]}`,teal,'none',3)+C(xx[i]+z*(xx[i+1]-xx[i]),yy[i]+z*(yy[i+1]-yy[i]),7,gold);
 read=p<.25?'Încălzire înainte de transformare.':p<.75?'Transformare de fază: temperatura rămâne constantă.':k===0?'Topirea s-a încheiat; lichidul se încălzește.':'Fierberea are loc la temperatură constantă; la capătul modelului, lichidul s-a vaporizat.';
 cap='Grafic schematic pentru apă pură la presiune normală; axa timpului nu este calibrată. Punctele din vase reprezintă particule în mod simbolic.';}
 else{const x=x1+20+(x2-x1)*p;s+=R(x1,262,x2+120-x1,8,'#dfe9ef')+R(x1,262,(x2+120-x1)*p,8,gain?red:blue);read=`${modes.phase[1][k]}: ${names[pair[0]]} → ${names[pair[1]]}; ${gain?'primește':'cedează'} căldură.`;cap=k===2?'Evaporarea se produce la suprafață, inclusiv sub temperatura de fierbere. Punctele reprezintă particule; nu sunt vapori vizibili.':'Schemă cu același număr total de puncte; cursorul indică progresul simbolic, nu o rată măsurată.';}
}else if(mode==='water'){
 if(k===0||k===1){const bottom=260,h0=155,h=k?h0+35*p:h0+(v<4?(4-v)*2.5:(v-4)*.85),y=bottom-h;
 s=R(100,y,220,h,k&&p===1?'#c2e6f4':water,'none',0)+P('M100 48 V260 H320 V48',ink,'none',3)+L(100,bottom-h0,320,bottom-h0,blue,2,'5 4')+L(100,y,320,y,teal,2);
 if(k){if(p>0&&p<1)s+=R(101,y+1,218,h*p,'#c2e6f4','none',0);s+=T(370,100,'Înghețare',23)+T(370,140,'Masa: constantă')+T(370,174,'Volumul: crește')+T(370,208,'Densitatea: scade');read='La înghețare volumul crește, iar densitatea scade.';}
 else{const ax=370,ay=235;s+=A(ax,ay,610,ay,ink)+A(ax,ay,ax,55,ink)+T(363,39,'V (relativ)',17)+T(540,277,'θ (°C)',17);const gx=t=>ax+t*10.8,gy=t=>195-(t<4?(4-t)*8:(t-4)*2.6);let path='M'+gx(0)+' '+gy(0);for(let t=1;t<=20;t++)path+=' L'+gx(t)+' '+gy(t);s+=P(path,teal,'none',3)+L(gx(4),gy(4),gx(4),ay,blue,1,'4 4')+T(gx(4)-4,ay+21,'4',16)+T(gx(20)-9,ay+21,'20',16)+C(gx(v),gy(v),7,gold);read=v===4?'4 °C: volum minim, densitate maximă.':v<4?`${v} °C: volumul scade la încălzire spre 4 °C.`:`${v} °C: volumul crește la încălzire peste 4 °C.`;}
 cap='Aceeași masă de apă. Grafic și niveluri calitative, diferențe mult exagerate; nu se citesc volume numerice.';
 }else{const stage=Math.min(3,Math.floor(p*4)),colors=[0,1,2,3].map(i=>i===stage?red:blue);
 s=C(65,55,27,gold)+P('M230 245 L410 100 L600 245 Z',ink,'#aac1aa')+P('M370 134 L410 100 L446 137 L425 127 L409 143 L392 128 Z',ink,'#eaf6ff')+R(32,240,335,35,water,'none',0)+P('M415 200 Q360 220 310 242 Q260 255 220 251',blue,'none',5);
 s+=C(270,60,26,'#dce8ed')+C(315,50,37,'#dce8ed')+C(359,64,28,'#dce8ed')+R(245,63,137,23,'#dce8ed')+A(145,223,145,98,colors[0])+T(28,92,'Evaporare',17,colors[0])+A(183,75,240,65,colors[1])+T(240,26,'Condensare',17,colors[1]);
 for(let i=0;i<5;i++)s+=A(330+i*12,94,350+i*12,145,colors[2]);
 s+=T(455,75,'Precipitații',17,colors[2])+A(437,221,337,243,colors[3])+T(372,282,'Scurgere / infiltrare',16,colors[3]);
 read=['Evaporare: apa ajunge în atmosferă ca vapori.','Condensare: se formează picături de apă.','Precipitații: apa revine pe sol.','Scurgere și infiltrare: apa revine în râuri, lacuri și mări.'][stage];
 cap='Soarele furnizează energia care susține evaporarea; circuitul nu are un început sau sfârșit unic.';}
}
return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="Schemă didactică">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw};
if(typeof document!=='undefined') document.addEventListener('DOMContentLoaded',()=>{
 const sim=document.querySelector('[data-scene]');if(!sim)return;
 const choice=sim.querySelector('select'),knob=sim.querySelector('[data-knob]'),evolution=sim.querySelector('[data-evolution]');
 if(choice.options.length===1)choice.closest('label').hidden=true;
 if(sim.dataset.scene==='water'){const sync=()=>{knob.closest('label').hidden=choice.value!=='0';evolution.closest('label').hidden=choice.value==='0';};choice.addEventListener('input',sync);sync();}
});
})();
