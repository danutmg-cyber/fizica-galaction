(()=>{'use strict';
function pdfBlob(pages){const enc=new TextEncoder(),chunks=[],offsets=[0];let length=0;const put=x=>{const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);length+=b.length;},objs=[];objs[1]='<< /Type /Catalog /Pages 2 0 R >>';objs[2]=`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`;pages.forEach((p,i)=>{const n=3+i*3,raw=atob(p.toDataURL('image/jpeg',.9).split(',')[1]),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));objs[n]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${n+1} 0 R >> >> /Contents ${n+2} 0 R >>`;objs[n+1]={bytes,head:`<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>`};const stream='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';objs[n+2]=`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;});put('%PDF-1.4\n');for(let i=1;i<objs.length;i++){offsets[i]=length;put(`${i} 0 obj\n`);if(typeof objs[i]==='string')put(objs[i]);else{put(objs[i].head+'\nstream\n');put(objs[i].bytes);put('\nendstream');}put('\nendobj\n');}const xref=length;put(`xref\n0 ${objs.length}\n0000000000 65535 f \n`);for(let i=1;i<objs.length;i++)put(String(offsets[i]).padStart(10,'0')+' 00000 n \n');put(`trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(chunks,{type:'application/pdf'});}
function make(s,completed,api){
 const v=s.v,report=s.report;
 if(completed&&!report)throw Error('Raport nefinalizat');
 const pages=[],W=1240,H=1754,M=80,MAX=W-2*M;let ctx,y;
 function page(){const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#102e50';ctx.fillRect(0,0,W,100);ctx.fillStyle='#fff';ctx.font='bold 31px Arial, sans-serif';ctx.fillText('Fizică · Clasa a VI-a · Laborator virtual',M,62);pages.push(canvas);y=145;}
 function room(h){if(y+h>H-100)page();}
 function font(size,bold){ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif';}
 function lines(raw,size,bold){font(size,bold);const result=[];for(const paragraph of String(raw).split(/\r?\n/)){let row='';for(const word of paragraph.split(/\s+/).filter(Boolean)){const candidate=row?row+' '+word:word;if(ctx.measureText(candidate).width<=MAX){row=candidate;continue;}if(row){result.push(row);row='';}for(const letter of word){if(row&&ctx.measureText(row+letter).width>MAX){result.push(row);row='';}row+=letter;}}result.push(row);}return result;}
 function text(raw,size=25,bold=false){const wrapped=lines(raw,size,bold),height=Math.ceil(size*1.48);for(const line of wrapped){room(height);font(size,bold);ctx.fillStyle='#102e50';ctx.fillText(line,M,y+size);y+=height;}y+=8;}
 page();text((completed?'Raport experimental – ':'Fișă de experiment – ')+v.title,32,true);text('Identificator: '+s.reportId,22);text('Nume și prenume: '+s.student);text('Clasa: '+s.className+'   Nr. catalog: '+s.catalog+'   Varianta: '+s.catalog+'/32');text('Început: '+new Date(s.start).toLocaleString('ro-RO')+(completed?' · Final: '+new Date(report.end).toLocaleString('ro-RO'):''),22);
 if(completed)text(api.ro(report.score)+' / 100 p · Nota '+api.ro(report.score/10),30,true);
 text('Date simulate. Prof. Dănuț Andronie · danutmg@gmail.com',21);
 text('Scop: '+v.goal,25,true);text('Instructaj: '+v.safety);text('Materiale: '+v.equipment);
 text('Predicție: '+v.prediction.q,25,true);
 if(completed)text('Răspuns: '+v.prediction.options[Number(s.prediction)]+' · Explicație: '+v.prediction.explain);else text(v.prediction.options.join(' / ')+' · Răspuns: __________________');
 text('Măsurări',28,true);
 let index=0;
 v.trials.forEach((t,k)=>{room(200);text((k+1)+'. '+t.instruction+(completed?' Încercări: '+s.attempts[k]:''),25,true);
 t.readings.forEach((r,l)=>{if(completed){const z=report.measures[index++];text(r.label+': '+z.raw+' '+r.unit+' · reper: '+api.ro(r.value)+' '+r.unit+' · '+(z.ok?'corect':'incorect'),23);}else text(r.label+': __________________ '+r.unit,23);});});
 text('Calcule și prelucrarea datelor',28,true);text(v.formula);
 v.calculations.forEach((q,k)=>{room(145);text(q.q,25,true);if(completed){const z=report.calcs[k];text('Răspuns: '+z.raw+' '+q.unit+' · reper: '+api.ro(q.value)+' '+q.unit+' · '+(z.ok?'corect':'incorect'),23);text(q.explain,23);}else text('Rezultat: __________________ '+q.unit,23)});
 text('Interpretare',28,true);v.concepts.forEach((q,k)=>{room(145);text(q.q,25,true);if(completed){const z=report.concepts[k];text('Răspuns: '+q.options[Number(z.raw)]+' · corect: '+q.options[q.answer]+' · '+(z.ok?'corect':'incorect'),23);text(q.explain,23)}else text(q.options.join(' / ')+' · Răspuns: __________________',23)});
 text('Concluzia proprie',28,true);text(completed?s.conclusion:'________________________________________________________\n________________________________________________________\n________________________________________________________');
 if(completed)text('Punctaj: 10 p din oficiu, 30 p citiri, 40 p calcule, 20 p întrebări. Concluzia este evaluată de profesor separat.',22);
 pages.forEach((p,i)=>{const c=p.getContext('2d');c.font='19px Arial, sans-serif';c.fillStyle='#526575';c.fillText('Varianta '+s.catalog+' · Clasa '+s.className+' · Pagina '+(i+1)+'/'+pages.length,M,H-45);});return pdfBlob(pages);
}
async function save(blob,name){
 let file=null;try{if(typeof File==='function'&&navigator.share&&navigator.canShare){const f=new File([blob],name,{type:'application/pdf'});if(navigator.canShare({files:[f]}))file=f;}}catch{}
 if(file&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))){try{await navigator.share({files:[file],title:'Laborator virtual · Fizică'});return 'shared';}catch(e){if(e.name==='AbortError')return 'cancelled';}}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return 'downloaded';
}
window.LabPdf=Object.freeze({make,save});
})();
