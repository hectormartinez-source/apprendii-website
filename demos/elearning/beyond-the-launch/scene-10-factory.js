window.motionScene10=function(){
// A private, local reflection. No AI generation, storage, telemetry or network request.
function reflectionPlan(fields){
 const clean=(v,max)=>String(v??'').trim().slice(0,max);
 const challenge=clean(fields.challenge,180),action=clean(fields.action,220),evidence=clean(fields.evidence,180),timing=clean(fields.timing,40);
 if(!challenge||!action||!evidence||!['Within a week','Within two weeks','Within a month'].includes(timing))return null;
 return {challenge,action,evidence,timing};
}
function reflectionText(p){
 return ['BEYOND THE LAUNCH — MY LEADERSHIP COMMITMENT','','My team’s AI adoption challenge',p.challenge,'','My first action',p.action,'','What I will look for',p.evidence,'','When I will check in',p.timing,'','Introducing a new AI tool is also an adoption challenge.'].join('\n');
}
// Local PDF export: vector text, no network, no external dependency.
const commitmentWidths=[761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,761,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,556,222,556,333,1000,556,556,333,1000,667,333,1000,556,611,556,556,222,222,333,333,350,556,1000,333,1000,500,333,944,556,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500];
const commitmentExtra='€\u0000‚ƒ„…†‡ˆ‰Š‹Œ\u0000Ž\u0000\u0000‘’“”•–—˜™š›œ\u0000žŸ';
function commitmentByte(c){
 const n=c.codePointAt(0);if(n>=32&&n<=126||n>=160&&n<=255)return n;
 const i=commitmentExtra.indexOf(c);return i>=0&&c!=='\u0000'?128+i:null;
}
function commitmentPdf(plan){
 const W=612,H=792, margin=44, width=524, encoder=new TextEncoder(), ops=[], images=[];
 const navy='#153347',ink='#213e50',gold='#d6ad71',muted='#526877',white='#ffffff';
 function color(h){return h.match(/[0-9a-f]{2}/gi).map(v=>(parseInt(v,16)/255).toFixed(4)).join(' ')}
 function rect(x,y,w,h,c){ops.push(color(c)+' rg '+x+' '+(H-y-h)+' '+w+' '+h+' re f')}
 function pdfText(x,y,value,size,font='F1',c=ink){
  const bytes=Array.from(value,c=>commitmentByte(c)??63);
  ops.push('BT /'+font+' '+size+' Tf '+color(c)+' rg 1 0 0 1 '+x+' '+(H-y)+' Tm <'+bytes.map(n=>n.toString(16).padStart(2,'0')).join('')+'> Tj ET');
 }
 function measure(s,size){return Array.from(s,c=>commitmentWidths[commitmentByte(c)??63]).reduce((a,b)=>a+b,0)*size/1000}
 function wrap(value,max,measureLine){
  const words=value.trim().replace(/\s+/gu,' ').split(' '),lines=[];let line='';
  for(const word of words){
   if(line&&measureLine(line+' '+word)<=max){line+=' '+word;continue}
   if(line){lines.push(line);line=''}
   for(const ch of Array.from(word)){
    if(line&&measureLine(line+ch)>max){lines.push(line);line=''}
    line+=ch;
   }
  }
  if(line)lines.push(line);return lines.length?lines:[''];
 }
 rect(0,0,W,H,'#fbfaf7');rect(0,0,W,150,navy);rect(margin,30,34,3,gold);
 pdfText(margin,52,'APPRENDII',11,'F2',gold);
 pdfText(margin,89,'Beyond the Launch',30,'F3',white);
 pdfText(margin,119,'My leadership commitment',18,'F1','#e6edf1');
 pdfText(margin,174,'Put your learning into practice with your team.',11,'F1',muted);
 const sections=[
 ['My team’s AI adoption challenge',plan.challenge,'#edf4f5','#427b83'],
 ['My first action',plan.action,'#f9f2e7','#b18349'],
 ['What I will look for',plan.evidence,'#ecf0f7','#5976a0'],
 ['When I will check in',plan.timing,'#f1eef5','#88739e']
 ];
 let y=194;
 for(const [label,value,bg,accent] of sections){
  const text=String(value), unicode=Array.from(text).some(c=>commitmentByte(c)===null&&!/\s/u.test(c));
  const size=13,leading=18,available=width-40;
  let canvas,ctx,lines;
  if(unicode){
   canvas=document.createElement('canvas');ctx=canvas.getContext('2d');
   ctx.font=size+'px Arial, sans-serif';lines=wrap(text,available,s=>ctx.measureText(s).width);
  }else lines=wrap(text,available,s=>measure(s,size));
  const h=43+leading*lines.length;
  rect(margin,y,width,h,bg);rect(margin,y,4,h,accent);
  pdfText(margin+20,y+23,label,11,'F2',navy);
  if(unicode){
   const scale=3;canvas.width=Math.ceil(available*scale);canvas.height=Math.ceil((leading*lines.length+4)*scale);
   ctx=canvas.getContext('2d');ctx.scale(scale,scale);ctx.fillStyle=bg;ctx.fillRect(0,0,available+1,leading*lines.length+4);
   ctx.fillStyle=ink;ctx.font=size+'px Arial, sans-serif';ctx.textBaseline='alphabetic';
   lines.forEach((line,i)=>ctx.fillText(line,0,size+leading*i));
   const raw=atob(canvas.toDataURL('image/jpeg',0.98).split(',')[1]);
   const name='I'+(images.length+1),data=Uint8Array.from(raw,c=>c.charCodeAt(0));
   const ih=canvas.height/scale;
   images.push({name,data,w:canvas.width,h:canvas.height});
   ops.push('q '+(canvas.width/scale)+' 0 0 '+ih+' '+(margin+20)+' '+(H-y-35-ih)+' cm /'+name+' Do Q');
  }else lines.forEach((line,i)=>pdfText(margin+20,y+45+leading*i,line,size,'F1',ink));
  y+=h+10;
 }
 const takeawayY=Math.max(y+12,687);
 rect(margin,takeawayY,width,2,gold);
 pdfText(margin,takeawayY+23,'Introducing a new AI tool is also an adoption challenge.',13,'F2',navy);
 pdfText(margin,766,'APPRENDII  /  LEARNING EXPERIENCE STUDIO',9,'F2',muted);
 const stream=encoder.encode(ops.join('\n'));
 const objects=[null,'<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> /XObject << '+images.map((im,i)=>'/'+im.name+' '+(8+i)+' 0 R').join(' ')+' >> >> /Contents 7 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>',
  [encoder.encode('<< /Length '+stream.length+' >>\nstream\n'),stream,encoder.encode('\nendstream')],
  ...images.map(im=>[encoder.encode('<< /Type /XObject /Subtype /Image /Width '+im.w+' /Height '+im.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.data.length+' >>\nstream\n'),im.data,encoder.encode('\nendstream')])
 ];
 const chunks=[],offsets=[0];let length=0;
 function push(data){if(typeof data==='string')data=encoder.encode(data);chunks.push(data);length+=data.length}
 push('%PDF-1.4\n%âãÏÓ\n');
 objects.slice(1).forEach((object,i)=>{offsets.push(length);push((i+1)+' 0 obj\n');if(Array.isArray(object))object.forEach(push);else push(object);push('\nendobj\n')});
 const xref=length;push('xref\n0 '+objects.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+objects.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 const output=new Uint8Array(length);let pos=0;for(const data of chunks){output.set(data,pos);pos+=data.length}return output;
}
if(typeof module!=='undefined')module.exports={commitmentPdf};
const root=document.querySelector('.reflection-experience');
const q=id=>root.querySelector('#'+id);
const form=q('reflectionForm'),result=q('reflectionResult'),heading=q('reflectionQuestion'),resultHeading=q('reflectionResultHeading');
const challenge=q('reflectionChallenge'),action=q('reflectionAction'),evidence=q('reflectionEvidence'),timing=q('reflectionTiming');
let plan=null;
function read(){return reflectionPlan({challenge:challenge.value,action:action.value,evidence:evidence.value,timing:timing.value})}
function refresh(){for(const field of [challenge,action,evidence]){q(field.id+'Count').textContent=field.value.length+' / '+field.maxLength;}q('reflectionCreate').disabled=!read();}
form.addEventListener('input',refresh);form.addEventListener('change',refresh);
form.addEventListener('submit',e=>{
 e.preventDefault();plan=read();if(!plan)return;
 q('planChallenge').textContent=plan.challenge;q('planAction').textContent=plan.action;q('planEvidence').textContent=plan.evidence;q('planTiming').textContent=plan.timing;
 form.hidden=true;result.hidden=false;root.dataset.reflectionState='result';
 q('reflectionStatus').textContent='Your leadership commitment is ready.';q('reflectionDownloadStatus').textContent='';
 resultHeading.focus({preventScroll:false});
});
q('reflectionEdit').addEventListener('click',()=>{
 result.hidden=true;form.hidden=false;root.dataset.reflectionState='form';q('reflectionStatus').textContent='Edit your reflection.';heading.focus({preventScroll:false});refresh();
});
q('reflectionDownload').addEventListener('click',()=>{
 if(!plan)return;
 const file=new Blob([commitmentPdf(plan)],{type:'application/pdf'});const url=URL.createObjectURL(file);
 const a=document.createElement('a');a.href=url;a.download='Beyond-the-Launch-Leadership-Commitment.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);q('reflectionDownloadStatus').textContent='Your PDF is ready to save.';
});
refresh();

return ()=>{};
};
