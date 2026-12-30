window.motionScene2 = function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort = new AbortController();
// Fictional training story; screen content is staged, not connected to a live system.
const routineDuration=57;
const routineBeats=[
 {start:0,end:7,label:"One week later",shot:"establish",description:"Morning at the customer service office. Maya is back at her workstation, with the new assistant available.",speaker:"MAYA · THINKING",line:"The new assistant is there if I need it. I haven’t used it much yet.",captionAt:3.8},
 {start:7,end:17,label:"A call that needs judgment",shot:"call",description:"A customer calls about a possible duplicate charge. One transaction is still pending.",speaker:"CUSTOMER",line:"I can see two charges for the same order. One says pending. Will I be charged twice?",changeAt:7.5,speaker2:"MAYA",line2:"Let me check that for you."},
 {start:17,end:31,label:"Trying the assistant",shot:"assistant",description:"Maya asks the service assistant about the possible duplicate charge. It returns the standard guidance for two confirmed charges, but one charge is pending.",speaker:"MAYA · THINKING",line:"Let’s see what the assistant says.",changeAt:7.4,line2:"That’s the standard process. But one charge is still pending."},
 {start:31,end:44,label:"The familiar knowledge base",shot:"guide",description:"Maya opens the company knowledge base. She finds the guidance for transactions that are still pending.",speaker:"MAYA · THINKING",line:"I remember seeing an exception for pending charges.",changeAt:6.4,line2:"There it is. I know when to use this guidance."},
 {start:44,end:57,label:"Back to the usual routine",shot:"return",description:"Maya returns to the customer with a clear next step. Although she has found the information, she still has questions about when to use the new assistant.",speaker:"MAYA",line:"I’ll check the status of that charge before we request a correction.",changeAt:6,speaker2:"MAYA · THINKING",line2:"I know the old process. I’m still not sure when I should rely on the assistant."}
];
const routineClamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const routineEase=v=>{v=routineClamp(v);return v*v*(3-2*v)};
const routineFrame=t=>{t=routineClamp(t,0,routineDuration);let index=routineBeats.findIndex(b=>t<b.end);if(index<0)index=routineBeats.length-1;return {t,index,b:routineBeats[index],local:t-routineBeats[index].start,done:t>=routineDuration}};

const $=id=>document.getElementById(id);
const ids=['screen','stage','s2Office','s2World','s2Intro','s2Location','s2Call','s2Wave','s2Cutaway','s2TabAI','s2TabGuide','s2AI','s2Guide','s2Query','s2Response','s2Loading','s2Rule','s2Exception','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(id=>[id,$(id)]));
let time=0,playing=false,raf=0,last=0,cur=-1,lastLine='',reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=()=>matchMedia('(max-width:760px) and (orientation:portrait)').matches;
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const fade=(el,alpha,x=0,y=0,s=1)=>{el.style.opacity=String(alpha);el.style.transform='translate('+x+'%,'+y+'%) scale('+s+')'};
function setMotion(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.b;cur=f.index;E.stage.dataset.shot=b.shot;E.beatLabel.textContent=String(cur+1).padStart(2,'0')+' / 05 · '+b.label;
 E.prev.disabled=cur===0;if(updateNext)updateNext(E.next,cur===routineBeats.length-1);else E.next.disabled=cur===routineBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===cur);if(i===cur)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.live.textContent=b.label+'. '+b.description;
 lastLine='';
}
function render(){
 const f=routineFrame(time),b=f.b,l=f.local,p=portrait();if(cur!==f.index)setup(f);
 const enter=reduced?1:routineEase(l/1.35), settle=reduced?0:routineEase(l/(b.end-b.start)), drift=reduced?0:Math.sin(time*.4)*.45;
 // Camera group contains Maya and the monitor, never displace monitor independently.
 const cutaway=['assistant','guide'].includes(b.shot);
 const cut=cutaway?(b.shot==='guide'?1:enter):0;
 let x=0,y=0,scale=1,alpha=1;
 if(b.shot==='establish'){let e=reduced?1:routineEase((l-3.65)/2.2);x=6*(1-e);y=2*(1-e);scale=.98+.035*e;alpha=e}
 if(b.shot==='call'){scale=1.015+.035*settle}
 if(cutaway){x=p?0:-19*cut;y=p?0:-3*cut;scale=p?1.02:1.02+.08*cut}
 if(b.shot==='return'){x=p?0:-3*(1-enter);scale=1.04+.035*settle}
 fade(E.s2Office,1,-2*cut+drift*.45,0,1.025+.035*settle+.035*cut);
 fade(E.s2World,alpha,x+drift*.7,y,scale);
 E.s2Intro.style.opacity=String(b.shot==='establish'?(reduced?(l<3.2?1:0):1-routineEase((l-2.5)/1.15)):0);
 E.s2Intro.setAttribute('aria-hidden',String(b.shot!=='establish'||l>3.65));
 E.s2Location.style.opacity=String(b.shot==='establish'?(reduced?1:1-routineEase((l-5.25)/1.2)):0);
 E.s2Call.hidden=b.shot!=='call';
 fade(E.s2Call,enter,0,5*(1-enter));
 [...E.s2Wave.children].forEach((i,n)=>i.style.transform='scaleY('+(reduced||!playing?1:.45+.75*Math.abs(Math.sin(time*4+n*.95)))+')');
 E.s2Cutaway.hidden=!cutaway;
 if(cutaway){
  const guide=b.shot==='guide';
  const panelEnter=guide?1:enter;
  fade(E.s2Cutaway,panelEnter,p?0:10*(1-panelEnter),p?3*(1-panelEnter):0);
  E.s2TabGuide.classList.toggle('active',guide);E.s2TabAI.classList.toggle('active',!guide);
  E.s2AI.hidden=guide;E.s2Guide.hidden=!guide;
  if(guide){
   fade(E.s2Guide,enter,0,1.8*(1-enter));
   const visible=l>=2;
   E.s2Exception.style.visibility=visible||reduced?'visible':'hidden';
   let reveal=reduced?1:routineEase((l-2)/1.05);
   fade(E.s2Exception,reveal,0,6*(1-reveal));
  }else{
   const q=l>=1.4, a=l>=4.8;
   E.s2Query.style.visibility=q||reduced?'visible':'hidden';
   E.s2Response.style.visibility=a||reduced?'visible':'hidden';
   const qReveal=reduced?1:routineEase((l-1.4)/.7),aReveal=reduced?1:routineEase((l-4.8)/.8);
   fade(E.s2Query,qReveal,0,8*(1-qReveal));fade(E.s2Response,aReveal,0,5*(1-aReveal));
   E.s2Loading.hidden=reduced||!q||a;
   [...E.s2Loading.children].forEach((i,n)=>i.style.transform='translateY('+(playing?Math.sin(time*6-n*.5)*2:0)+'px)');
  }
 }
 const second=b.line2&&l>=b.changeAt, speaker=second?(b.speaker2||b.speaker):b.speaker, line=second?b.line2:b.line;
 const show=b.captionAt==null||l>=b.captionAt;
 // Reserve the caption area throughout to keep player controls at the same location.
 E.caption.classList.toggle('thinking-caption',speaker.includes('THINKING'));
 E.caption.style.visibility=show?'visible':'hidden';
 E.caption.style.opacity=String(show?(reduced?1:Math.max(.5,routineEase((l-(b.captionAt||0))/.65))):0);
 if(line!==lastLine){E.by.textContent=speaker;E.line.textContent=line;lastLine=line;if(show)E.live.textContent=speaker+': '+line}
 E.seek.value=String(time);E.time.textContent=stamp(time)+' / '+stamp(routineDuration);
 if(f.done&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. Maya returns to her familiar workflow.'}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':time>=routineDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':time>=routineDuration?'Replay':time>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);sync();render()}
function tick(now){if(!playing)return;if(!last)last=now;time=routineClamp(time+(now-last)/1000,0,routineDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick)}
function start(){if(time>=routineDuration){time=0;cur=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(t){playing=false;last=0;cancelAnimationFrame(raf);time=routineClamp(t,0,routineDuration);render();sync()}
function chapter(i){const b=routineBeats[i],was=playing;jump(b.start+(was?0:Math.min(b.shot==='assistant'?6:3,(b.end-b.start)/2)));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());
E.seek.addEventListener('input',e=>jump(Number(e.target.value)));
E.prev.addEventListener('click',()=>chapter(Math.max(0,cur-1)));
E.next.addEventListener('click',()=>{if(cur===routineBeats.length-1&&advance)advance();else chapter(Math.min(routineBeats.length-1,cur+1));});
E.motion.addEventListener('click',()=>{reduced=!reduced;setMotion();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
routineBeats.forEach((b,i)=>{
 const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;
 const copy=s=>{const p=document.createElement('p');p.textContent=s;body.append(p)};
 copy(b.description);copy(b.speaker+': '+b.line);
 if(b.shot==='assistant'){copy('Question: What should I do if a customer sees two charges for the same order?');copy('Assistant: If both charges are confirmed, submit a billing correction request. Source: Billing guide · Duplicate charges.')}
 if(b.shot==='guide'){copy('Knowledge base: Check the status of both transactions. If one is still pending, verify its status before starting a correction.')}
 if(b.line2)copy((b.speaker2||b.speaker)+': '+b.line2);
 art.append(title,body);E.transcriptBody.append(art);
});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});setMotion();render();sync();

if(autoplay)start();
return ()=>{sceneAbort.abort();playing=false;cancelAnimationFrame(raf);};
};
