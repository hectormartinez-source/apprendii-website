window.motionScene3 = function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort = new AbortController();
// Fictional, internally consistent adoption report; editable narrative and timings.
const reviewDuration=53;
const reviewBeats=[
 {start:0,end:7,label:"The first review",shot:"establish",description:"At the end of the first week, Daniel opens the assistant usage report in his office.",speaker:"DANIEL · THINKING",line:"Let’s see how the first week went.",captionAt:3.8},
 {start:7,end:19,label:"The adoption report",shot:"overview",description:"The fictional report shows that 8 of 40 team members have asked the assistant at least one question. Thirty-two have not yet used it.",speaker:"DANIEL · THINKING",line:"Only eight out of forty people have tried it.",captionAt:2.6,changeAt:7,line2:"Most of the team hasn’t used it at all."},
 {start:19,end:30,label:"Usage levels off",shot:"trend",description:"The cumulative number of people who have used the assistant grows from four on Monday to eight on Thursday and stays at eight on Friday.",speaker:"DANIEL · THINKING",line:"It started well. But no one new tried it on Friday.",captionAt:2.2},
 {start:30,end:42,label:"What the report cannot tell him",shot:"reflect",description:"Daniel puts the numbers in context. Usage data tells him how many people have tried the assistant, not why others have stayed away.",speaker:"DANIEL · THINKING",line:"We tested the answers. They were accurate. So what’s getting in the way?",changeAt:6,line2:"Another reminder might help. But I still wouldn’t know why people aren’t using it."},
 {start:42,end:53,label:"Ask before assuming",shot:"message",description:"Daniel sends Maya a fictional internal message asking to speak about her experience with the assistant.",speaker:"DANIEL · THINKING",line:"I need to hear what’s actually happening during calls.",changeAt:6,line2:"I’ll start by asking Maya."}
];
const revClamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const revEase=v=>{v=revClamp(v);return v*v*(3-2*v)};
function revFrame(t){t=revClamp(t,0,reviewDuration);let index=reviewBeats.findIndex(b=>t<b.end);if(index<0)index=reviewBeats.length-1;const b=reviewBeats[index];return{t,index,b,local:t-b.start,done:t>=reviewDuration}}

const el=id=>document.getElementById(id);
const ids=['screen','stage','revOffice','revDesk','revIntro','revLocation','revPanel','revLabel','revOverview','revTrend','revMessage','revRing','revPercent','revUsed','revUnused','revChart','revSend','revBubble','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(id=>[id,el(id)]));
let time=0,playing=false,last=0,raf=0,current=-1,lineKey='',reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=()=>matchMedia('(max-width:760px) and (orientation:portrait)').matches;
const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const style=(node,opacity,x=0,y=0,s=1)=>{node.style.opacity=String(opacity);node.style.transform='translate('+x+'%,'+y+'%) scale('+s+')'};
function motionText(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.b;current=f.index;E.stage.dataset.shot=b.shot;
 E.beatLabel.textContent=String(f.index+1).padStart(2,'0')+' / 05 · '+b.label;
 E.prev.disabled=f.index===0;if(updateNext)updateNext(E.next,f.index===reviewBeats.length-1);else E.next.disabled=f.index===reviewBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===current);if(i===current)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.live.textContent=b.label+'. '+b.description;lineKey='';
}
function render(){
 const f=revFrame(time),b=f.b,l=f.local,p=portrait();if(current!==f.index)setup(f);
 const enter=reduced?1:revEase(l/1.4),settle=reduced?0:revEase(l/(b.end-b.start)),drift=reduced?0:Math.sin(time*.32)*.5;
 const panel=['overview','trend','message'].includes(b.shot),reusedPanel=b.shot==='trend',cut=panel?(reusedPanel?1:enter):0;
 let x=0,y=0,scale=1,alpha=1;
 if(b.shot==='establish'){const e=reduced?1:revEase((l-3.5)/2.5);x=7*(1-e);y=2+2*(1-e);scale=.92+.08*e;alpha=e}
 if(panel){x=p?0:-22*cut;y=p?0:6*cut;scale=p?1:1+.035*cut}
 if(b.shot==='reflect'){x=0;y=3;scale=1+.025*settle}
 style(E.revOffice,1,drift*.35-2*cut,0,1.035+.035*settle+.035*cut);
 style(E.revDesk,alpha,x+drift*.6,y,scale);
 const intro=b.shot==='establish'?(reduced?(l<3.2?1:0):1-revEase((l-2.3)/1.2)):0;
 style(E.revIntro,intro,4*(1-intro),0);
 E.revIntro.setAttribute('aria-hidden',String(intro<.05));
 E.revLocation.style.opacity=String(b.shot==='establish'?(reduced?1:1-revEase((l-5.4)/1.1)):0);
 E.revPanel.hidden=!panel;
 if(panel){
  style(E.revPanel,cut,p?0:10*(1-cut),p?3*(1-cut):0);
  E.revOverview.hidden=b.shot!=='overview';E.revTrend.hidden=b.shot!=='trend';E.revMessage.hidden=b.shot!=='message';
  E.revLabel.textContent=b.shot==='message'?'INTERNAL MESSAGE':'ASSISTANT USAGE REPORT';
  if(b.shot==='overview'){
   const progress=reduced?1:revEase((l-.6)/2.1);
   E.revRing.style.setProperty('--progress',20*progress+'%');E.revPercent.textContent=Math.round(20*progress)+'%';
   E.revUsed.textContent=String(Math.round(8*progress));E.revUnused.textContent=String(40-Math.round(8*progress));
   E.revRing.setAttribute('aria-label','20 percent, eight of forty people used the assistant');
  }
  if(b.shot==='trend'){
   style(E.revTrend,enter,0,2*(1-enter));
   [...E.revChart.querySelectorAll('.review-column-fill')].forEach((n,i)=>{
    const v=Number(n.dataset.value),q=reduced?1:revEase((l-.6-i*.37)/1.05);n.style.height=String(v/10*100*q)+'%';n.querySelector('span').style.opacity=String(q);
   });
  }
  if(b.shot==='message'){
   const q=reduced?1:revEase((l-.8)/1.1);
   style(E.revBubble,q,3*(1-q),5*(1-q));
   E.revSend.style.opacity=String(reduced?1:revEase((l-3.2)/.65));
  }
 }
 const second=b.line2&&l>=b.changeAt,line=second?b.line2:b.line,key=f.index+':'+line;
 const show=b.captionAt==null||l>=b.captionAt;
 E.caption.classList.toggle('thinking-caption',b.speaker.includes('THINKING'));
 E.caption.style.visibility=show?'visible':'hidden';
 E.caption.style.opacity=String(show?(reduced?1:Math.max(.5,revEase((l-(b.captionAt||0))/.65))):0);
 if(key!==lineKey){E.by.textContent=b.speaker;E.line.textContent=line;lineKey=key;if(show)E.live.textContent=b.speaker+': '+line}
 E.seek.value=String(time);E.time.textContent=stamp(time)+' / '+stamp(reviewDuration);
 if(f.done&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. Daniel plans to listen to Maya before deciding what to do next.'}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':time>=reviewDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':time>=reviewDuration?'Replay':time>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);sync();render()}
function tick(now){if(!playing)return;if(!last)last=now;time=revClamp(time+(now-last)/1000,0,reviewDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick)}
function start(){if(time>=reviewDuration){time=0;current=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(t){playing=false;last=0;cancelAnimationFrame(raf);time=revClamp(t,0,reviewDuration);render();sync()}
function chapter(i){const b=reviewBeats[i],was=playing;jump(b.start+(was?0:Math.min(4,(b.end-b.start)/2)));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());E.seek.addEventListener('input',e=>jump(Number(e.target.value)));
E.prev.addEventListener('click',()=>chapter(Math.max(0,current-1)));E.next.addEventListener('click',()=>{if(current===reviewBeats.length-1&&advance)advance();else chapter(Math.min(reviewBeats.length-1,current+1));});E.motion.addEventListener('click',()=>{reduced=!reduced;motionText();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
reviewBeats.forEach((b,i)=>{
 const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;
 const copy=s=>{const p=document.createElement('p');p.textContent=s;body.append(p)};copy(b.description);copy(b.speaker+': '+b.line);
 if(b.shot==='overview')copy('First week: 8 of 40 team members asked at least one question (20%). 32 have not tried it yet.');
 if(b.shot==='trend')copy('Total unique team members who used the assistant by day: Monday 4, Tuesday 6, Wednesday 7, Thursday 8, Friday 8.');
 if(b.shot==='message')copy('Daniel to Maya: Hi Maya. Could we talk for ten minutes about how the assistant fits into your calls? I’d like to understand what’s working and what isn’t.');
 if(b.line2)copy(b.speaker+': '+b.line2);art.append(title,body);E.transcriptBody.append(art);
});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});motionText();render();sync();

if(autoplay)start();
return ()=>{sceneAbort.abort();playing=false;cancelAnimationFrame(raf);};
};
