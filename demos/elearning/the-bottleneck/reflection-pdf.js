import {diagnoses, interventions, adaptations, evidence} from './scenario.js';
const total=q=>q.intake+q.review;
export function outcomeFocus(w,z){
 const better=[],unresolved=[],attention=[];
 if(z.closed>400)better.push((z.closed-400)+' more cases completed per week than before.');else if(z.closed<400)unresolved.push((400-z.closed)+' fewer completed cases per week than before.');
 if(z.repeat<100)better.push((100-z.repeat)+' fewer repeat checks than before.');else if(z.repeat>100)unresolved.push((z.repeat-100)+' more repeat checks than before.');
 if(total(z.end)<150)better.push((150-total(z.end))+' fewer unresolved returns than at the starting point.');
 unresolved.push(total(z.end)+' returns still unresolved: '+z.end.intake+' at intake, '+z.end.review+' at verification.');
 if(z.closed<z.arrivals)attention.push('Week 2 received '+(z.arrivals/5)+' returns per day and completed '+(z.closed/5)+'. The backlog is growing.');else if(z.closed>z.arrivals)attention.push('Week 2 completed more cases than arrived. Check whether the pace can be sustained.');else attention.push('Week 2 completed as many cases as arrived, leaving the existing backlog unresolved.');
 if(z.end.intake)attention.push('Do not overlook work waiting at intake.');
 if(w.overtime)attention.push('Week 1 used '+w.overtime+' overtime checks; that approval expired.');
 attention.push('Continue tracking quality, missing information, customer wait times and both queues.');
 return {better:better.length?better:['No improvement on these three measures versus the baseline.'],unresolved,attention};
}

// Self-contained, browser-local PDF 1.4 writer. Uses standard Helvetica fonts,
// text and vector rules only; no external requests, libraries, or credentials.
const questions=[
 'What did I learn from this investigation?',
 'Where might similar workflow problems exist in my workplace?',
 'What evidence would I need to investigate those problems?',
 'What action could I take to improve the situation?'
];
export function reflectionData(s,focus=outcomeFocus(s.week1,s.week2)){
 if(!s.week1||!s.week2)throw Error('Complete both decisions first.');
 const w=s.week1,z=s.week2;
 return {
  diagnosis:diagnoses.find(x=>x.id===s.diagnosis).title,
  supporting:s.support.map(id=>evidence[id].title),
  intervention:interventions.find(x=>x.id===s.intervention).title,
  adjustment:adaptations.find(x=>x.id===s.adaptation).title,
  metrics:[
   ['New returns',450,w.arrivals,z.arrivals],
   ['Available inspection checks',500,w.config.reviewCap*5,z.config.reviewCap*5],
   ['Inspection checks performed',500,w.actions,z.actions],
   ['Customer cases completed',400,w.closed,z.closed],
   ['Repeat inspection checks',100,w.repeat,z.repeat],
   ['Unresolved returns at week-end',150,total(w.end),total(z.end)],
   ['Waiting at intake',0,w.end.intake,z.end.intake],
   ['Waiting at verification',150,w.end.review,z.end.review]
  ],
  better:focus.better, challenges:[...focus.unresolved,...focus.attention],questions
 };
}
export function reflectionText(s,focus){
 const d=reflectionData(s,focus);
 return ['The Bottleneck | My Decision & Reflection Summary','1. My investigation and decisions','Diagnosis: '+d.diagnosis,'Supporting evidence: '+(d.supporting.join('; ')||'None cited'),'Initial intervention: '+d.intervention,'Subsequent adjustment: '+d.adjustment,'Measure | Before | Week 1 | Week 2',...d.metrics.map(r=>r.join(' | ')),'Key improvements: '+d.better.join(' '),'Remaining operational challenges: '+d.challenges.join(' '),'2. Applying what I learned',...questions.map((q,i)=>(i+1)+'. '+q+'\n\n____________________________\n____________________________'),'Fictional simulation; results are illustrative, not predictions.'].join('\n\n');
}
// ASCII normalization avoids incompatible Unicode glyphs in standard PDF fonts.
const ascii=s=>String(s).replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/[^\x20-\x7e]/g,'?');
const literal=s=>ascii(s).replace(/[\\()]/g,'\\$&');
const wrap=(s,max=79)=>{let lines=[],line='';for(const word of ascii(s).split(/\s+/)){if(line&&line.length+word.length+1>max){lines.push(line);line=word}else line+=(line?' ':'')+word;}if(line)lines.push(line);return lines};
const navy='0.12 0.20 0.31', ink='0.14 0.17 0.21', gray='0.34 0.38 0.43', rule='0.78 0.81 0.84';
export function reflectionPDF(s,focus){
 const d=reflectionData(s,focus),pages=[];
 let commands=[],y=0;
 const t=(str,x,at,size=10.5,bold=false,color=ink)=>commands.push(`BT /${bold?'F2':'F1'} ${size} Tf ${color} rg 1 0 0 1 ${x} ${at} Tm (${literal(str)}) Tj ET`);
 const line=(x1,y1,x2,y2,color=rule)=>commands.push(`${color} RG 0.55 w ${x1} ${y1} m ${x2} ${y2} l S`);
 const fill=(x,at,w,h,color)=>commands.push(`${color} rg ${x} ${at} ${w} ${h} re f`);
 const section=(label,size=14)=>{t(label,48,y,size,true,navy);y-=20};
 const para=(str,max=79)=>{for(const l of wrap(str,max)){t(l,48,y);y-=14;}};
 const label=(name,val)=>{t(name,48,y,10.5,true,navy);y-=15;para(val);y-=7};
 const begin=(num,subtitle)=>{commands=[];t('APPRENDII  /  LEARNING EXPERIENCE STUDIO',48,748,9,true,gray);line(48,738,564,738);t('The Bottleneck | My Decision & Reflection Summary',48,714,18,true,navy);t(subtitle,48,691,12,true,gray);line(48,679,564,679);y=658;t('Fictional simulation. Results are illustrative, not predictions.',48,34,9,false,gray);t(num+' / 2',531,34,9,false,gray)};
 const end=()=>pages.push(commands.join('\n')+'\n');
 begin(1,'Section 1: My investigation and decisions');
 label('Selected diagnosis',d.diagnosis);
 label('Supporting evidence selected',d.supporting.length?d.supporting.join('; '):'No evidence cited.');
 label('Initial intervention',d.intervention);
 label('Subsequent adjustment',d.adjustment);
 section('Operational results',13);
 fill(48,y-5,516,21,'0.94 0.95 0.96');t('Measure',55,y+2,10,true);['Before','Week 1','Week 2'].forEach((v,i)=>t(v,346+72*i,y+2,10,true));y-=19;
 for(const r of d.metrics){t(r[0],55,y,10);r.slice(1).forEach((n,i)=>t(n,353+72*i,y,10));line(48,y-5,564,y-5);y-=17;}
 y-=6;section('Key improvements',12);for(const item of d.better)para(item);y-=7;
 section('Remaining operational challenges',12);for(const item of d.challenges)para(item);
 if(y<53)throw Error('Reflection summary exceeds one page');
 end();
 begin(2,'Section 2: Applying what I learned');
 t('Use the space below to connect the simulation to your own workplace.',48,y,10.5);y-=32;
 for(let i=0;i<questions.length;i++){const label=(i+1)+'. '+questions[i];for(const l of wrap(label,85)){t(l,48,y,11.5,true,navy);y-=15;}for(let n=0;n<4;n++){y-=23;line(48,y,564,y);}y-=24;}
 end();
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [5 0 R 7 0 R] /Count 2 >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 for(let i=0;i<pages.length;i++){objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+i*2} 0 R >>`);objs.push(`<< /Length ${pages[i].length} >>\nstream\n${pages[i]}endstream`)}
 let doc='%PDF-1.4\n',offsets=[0];
 for(let i=0;i<objs.length;i++){offsets.push(doc.length);doc+=(i+1)+' 0 obj\n'+objs[i]+'\nendobj\n'}
 const xref=doc.length;doc+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n';for(const off of offsets.slice(1))doc+=String(off).padStart(10,'0')+' 00000 n \n';doc+='trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return new TextEncoder().encode(doc);
}
