/* Scheme didactice locale, fără dependențe externe. */
(()=>{'use strict';
const modes={
 ruler:['Capăt',['La 0 cm','La 2 cm'],'Lungime',2,8,6],
 area:['Formă',['Dreptunghi','Formă neregulată'],'Coloane',2,6,4],
 volume:['Etapă',['Înainte de scufundare','După scufundare'],'Volum',5,25,15],
 timer:['Start',['0 s','12 s'],'Durată',2,10,7],
 errors:['Privire',['Perpendiculară','Oblică'],'Lungime',3,8,6],
 average:['Serie',['Centimetri','Milimetri'],'Citire',9,13,11],
 dimensions:['Mărime',['Aria bazei','Volum'],'Lungime',2,6,4]
};
const ink='#17394b',teal='#087d80',blue='#397fb8',red='#b34234',pale='#b2dfdf';
const L=(x,y,x2,y2,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const R=(x,y,w,h,c=pale,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}"/>`;
const T=(x,y,t,z=20,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="system-ui,sans-serif" fill="${c}">${t}</text>`;
const C=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c=ink,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${f}"/>`;
const f=n=>n.toLocaleString('ro-RO',{maximumFractionDigits:2});
function draw(mode,k,v,p=0){let s='',read='',cap='';
 if(mode==='ruler'||mode==='errors'){
 const a=mode==='ruler'?k*2:0,b=a+v,x=55+a*51,y=55+b*51;
 s=R(42,183,545,82,'#f8eab2',ink)+R(x,120,y-x,32,teal);
 for(let i=0;i<=100;i++){const X=55+i*5.1;s+=L(X,183,X,183+(i%10===0?36:i%5===0?24:12),ink,i%10===0?2:1);if(i%10===0)s+=T(X-5,250,i/10,15)}
 s+=T(567,251,'cm',13)+L(x,152,x,183,red,2,'4 3')+L(y,152,y,183,red,2,'4 3');
 if(mode==='errors'){const eye=k?y+55:y;s+=C(eye,55,10,ink)+L(eye,65,y,152,blue,2,'5 4')+L(y,152,k?y-20:y,183,red,2,'5 4');read=k?'Privire oblică: citirea aparentă poate fi deplasată.':'Privire perpendiculară: capătul este aliniat cu gradația.';cap='Schemă de paralaxă; deplasarea nu este o măsurare numerică.';}
 else{read=`x₁ = ${a} cm; x₂ = ${b} cm; L = ${v} cm.`;cap='Diviziunea riglei este 1 mm. Diferența citirilor reprezintă lungimea.';}
 }else if(mode==='area'||mode==='dimensions'){
 const x=150,y=105,d=36,count=3*v-(mode==='area'&&k?1:0);
 if(mode==='dimensions'&&k){s+=P(`M${x} ${y} l42 -42 h${v*d} l-42 42Z`,ink,'#d7e8ef')+P(`M${x+v*d} ${y} l42 -42 v108 l-42 42Z`,ink,'#89b9c9');for(let i=1;i<v;i++)s+=L(x+i*d,y,x+i*d+42,y-42);s+=L(x+21,y-21,x+v*d+21,y-21)+L(x+v*d+21,y-21,x+v*d+21,y+87);for(let r=1;r<3;r++)s+=L(x+v*d,y+r*d,x+v*d+42,y+r*d-42);}
 for(let j=0;j<3;j++)for(let i=0;i<v;i++){if(mode==='area'&&k&&i===v-1&&j===0)continue;s+=R(x+i*d,y+j*d,d,d,pale,ink)}
 if(mode==='dimensions'&&k){s+=T(x+v*d+48,115,'2 cm',16)+T(x+30,245,`L = ${v} cm; l = 3 cm`,19);read=`V = ${v} × 3 × 2 = ${v*6} cm³.`;cap='Paralelipiped: lungime, lățime, înălțime; fiecare cub are muchia 1 cm.';}
 else{s+=T(x,252,`${count} pătrate × 1 cm²`,21);read=`A = ${count} cm².`;cap='Pătratele au latura de 1 cm și aria de 1 cm².';}
 }else if(mode==='volume'){
 const level=40+(k?v:0),bottom=280,scale=3,y=bottom-level*scale;
 s=R(190,y,180,bottom-y,'#abd9ed')+P('M190 38 V280 H370 V38',ink)+L(190,y,370,y,blue,2);
 for(let i=0;i<=80;i++){let yy=bottom-i*scale;s+=L(370-(i%10===0?27:i%5===0?18:8),yy,370,yy,ink,1);if(i%10===0)s+=T(380,yy+5,i,14)}
 s+=T(410,38,'mL',16)+L(155,160,370,160,blue,1,'4 4')+T(42,165,'40 mL',17);
 const h=v*3*180/120;s+=R(220,k?bottom-h-4:6,120,h,k?'#687b86':'#7b8b92',ink);
 // corpul de deasupra este reprezentat separat, ca să nu se suprapună peste scară
 if(!k){s=R(190,y,180,bottom-y,'#abd9ed')+P('M190 38 V280 H370 V38',ink)+L(190,y,370,y,blue,2);for(let i=0;i<=80;i++){let yy=bottom-i*scale;s+=L(370-(i%10===0?27:i%5===0?18:8),yy,370,yy,ink,1);if(i%10===0)s+=T(380,yy+5,i,14)}s+=T(410,38,'mL',16)+R(35,25,120,h,'#7b8b92',ink)+T(30,155,'Corp separat',15)}
 read=k?`V₂ = ${level} mL; V = ${level} − 40 = ${v} cm³.`:'V₁ = 40 mL.';
 cap='Model cu pereți verticali, diviziune 1 mL; solidul este complet în apă la a doua citire.';
 }else if(mode==='timer'){
 const start=k?12:0,now=start+v*p, x=60+p*430;
 s=R(220,35,200,75,'#e5f3ed',ink)+T(248,83,f(now)+' s',36)+L(50,235,590,235,ink,3)+R(x,187,78,32,teal)+R(x+12,169,48,18,teal)+C(x+14,222,10,ink)+C(x+64,222,10,ink)+T(50,272,'Start',17)+T(530,272,'Final',17);
 read=`t₁ = ${start} s; t = ${f(now)} s; Δt = ${f(v*p)} s.`;cap='Cursorul reprezintă scurgerea timpului, nu un cronometru real.';
 }else if(mode==='average'){
 const vals=k?[10,v,9]:[10,v,12],avg=vals.reduce((a,b)=>a+b)/3,delta=vals.reduce((s,x)=>s+Math.abs(x-avg),0)/3,u=k?'mm':'cm',min=8,mi=x=>75+(x-min)*80;
 s=L(65,235,540,235);for(let i=min;i<=min+5;i++)s+=L(mi(i),230,mi(i),241)+T(mi(i)-9,266,i,16);vals.forEach((a,i)=>{let yy=82+i*42;s+=C(mi(a),yy,9,teal)+L(mi(a),yy+10,mi(a),235,teal,1,'4 4')+T(15,yy+5,'x'+(i+1),15)});s+=L(mi(avg),48,mi(avg),240,red,3)+T(60,35,'Media (roșu): '+f(avg)+' '+u,20);read=`Citiri: ${vals.join('; ')} ${u}. Media ≈ ${f(avg)} ${u}; abaterea medie ≈ ${f(delta)} ${u}.`;cap='Calculele se fac fără rotunjiri intermediare; afișare la maximum două zecimale.';
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="Schemă didactică">${s}</svg>`,read,cap};
}
window.LessonScenes={modes,draw};
})();
