window.motionScene7 = function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort=new AbortController();
// Scene 7: early pilot evidence, not proof of a causal improvement.
// The first-week baseline is established in Scene 3; later figures are fictional.
const measureDuration=64;
const measureBeats=[
 {start:0,end:8,label:"A different kind of review",shot:"establish",description:"Daniel returns to his office to review the team’s early experience with the decision guide, after the initial pilot.",speaker:"DANIEL · THINKING",line:"We’ve started testing our new way of working. What has actually changed?",captionAt:3.5},
 {start:8,end:21,label:"Look beyond the usage figure",shot:"adoption",description:"The illustrative cumulative adoption report compares eight of forty people (20%) in week one with twenty-four of forty people (60%) at the early pilot review. This measures people who have tried the assistant, not skill or effectiveness.",speaker:"DANIEL · THINKING",line:"More people have tried the assistant. That’s encouraging.",changeAt:6.5,line2:"But it doesn’t tell me whether the work is getting better."},
 {start:21,end:36,label:"Examine the work",shot:"work",description:"Daniel reviews the two call examples Maya shared in Scene 6: approved guidance for routine payments and actual account verification for the pending charge. These are early observations, not a measured quality improvement.",speaker:"DANIEL · THINKING",line:"Maya found the payment guidance and checked the account when it mattered.",changeAt:7.5,line2:"I need to see if that holds up across more calls."},
 {start:36,end:51,label:"Listen to the team",shot:"feedback",description:"Daniel reviews Maya’s follow-up feedback and asks the team where the guide needs clarification. Her observation is an example of employee feedback, not a representative survey.",speaker:"DANIEL · THINKING",line:"The guide is helping Maya decide what to do. I want to hear from the others, too.",changeAt:8,line2:"Where are we still creating extra work or uncertainty?"},
 {start:51,end:64,label:"Keep measuring what matters",shot:"together",description:"Daniel keeps three sources of evidence in view: adoption, observed work and team feedback. He plans to review more calls and refine the workflow with the team.",speaker:"DANIEL · THINKING",line:"Usage is only one part of the picture. Better work is what we’re after.",changeAt:7,line2:"Let’s keep checking the quality of our decisions and learning from the team."}
];
const measureClamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const measureEase=v=>{v=measureClamp(v);return v*v*(3-2*v)};
function measureFrame(t){t=measureClamp(t,0,measureDuration);let index=measureBeats.findIndex(b=>t<b.end);if(index<0)index=measureBeats.length-1;const b=measureBeats[index];return{t,index,b,local:t-b.start,done:t>=measureDuration}}
const el=id=>document.getElementById(id);
const ids=['screen','stage','msOffice','msDesk','msIntro','msLocation','msRecall','msPanel','msLabel','msAdoption','msWork','msFeedback','msTogether','msBar1','msBar2','msWork1','msWork2','msQuote','msPrompt','msSummary1','msSummary2','msSummary3','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(id=>[id,el(id)]));
let time=0,playing=false,last=0,raf=0,current=-1,lineKey='',reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=()=>matchMedia('(max-width:760px) and (orientation:portrait)').matches;
const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const style=(node,opacity,x=0,y=0,s=1)=>{node.style.opacity=String(opacity);node.style.transform='translate('+x+'%,'+y+'%) scale('+s+')'};
function motionText(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.b;current=f.index;E.stage.dataset.shot=b.shot;
 E.beatLabel.textContent=String(f.index+1).padStart(2,'0')+' / 05 · '+b.label;
 E.prev.disabled=f.index===0;if(updateNext)updateNext(E.next,f.index===measureBeats.length-1);else E.next.disabled=f.index===measureBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===current);if(i===current)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.live.textContent=b.label+'. '+b.description;lineKey='';
}
function render(){
 const f=measureFrame(time),b=f.b,l=f.local,p=portrait();if(current!==f.index)setup(f);
 const enter=reduced?1:measureEase(l/1.1),settle=reduced?0:measureEase(l/(b.end-b.start));
 const panel=b.shot!=='establish',cut=panel?(b.shot==='adoption'?enter:1):0;
 const drift=reduced?0:Math.sin(time*.24)*.45;
 const opening=b.shot==='establish'?(reduced?1:measureEase((l-2.5)/2.1)):1;
 style(E.msOffice,1,drift*.35-2*cut,0,1.035+.035*settle+.035*cut);
 style(E.msDesk,opening,p?0:-22*cut+drift*.6,p?0:6*cut,1+(p?0:.035*cut)+.015*settle);
 const intro=b.shot==='establish'?(reduced?(l<3?1:0):1-measureEase((l-2.3)/1.2)):0;
 style(E.msIntro,intro,4*(1-intro),0);E.msIntro.setAttribute('aria-hidden',String(intro<.05));
 E.msLocation.style.opacity=String(b.shot==='establish'?(reduced?1:1-measureEase((l-5.5)/1.1)):0);
 E.msRecall.hidden=b.shot!=='work';
 if(b.shot==='work')style(E.msRecall,enter,0,0,1+.015*settle);
 E.msPanel.hidden=!panel;
 const labels={adoption:'ASSISTANT ADOPTION',work:'OBSERVED WORK',feedback:'EMPLOYEE FEEDBACK',together:'THE NEXT REVIEW'};
 if(panel){
   style(E.msPanel,cut,p?0:7*(1-cut),p?2*(1-cut):0);
   E.msLabel.textContent=labels[b.shot];
   [['adoption',E.msAdoption],['work',E.msWork],['feedback',E.msFeedback],['together',E.msTogether]].forEach(([shot,n])=>{n.hidden=b.shot!==shot;if(!n.hidden)style(n,enter,0,1.2*(1-enter))});
   const reveal=(n,start)=>{const q=reduced?1:measureEase((l-start)/.8);style(n,q,2*(1-q),0)};
   if(b.shot==='adoption'){
     E.msBar1.style.width=(20*(reduced?1:measureEase((l-.4)/1.2)))+'%';
     E.msBar2.style.width=(60*(reduced?1:measureEase((l-1.6)/1.6)))+'%';
   }
   if(b.shot==='work'){reveal(E.msWork1,.5);reveal(E.msWork2,3.4)}
   if(b.shot==='feedback'){reveal(E.msQuote,.5);reveal(E.msPrompt,5)}
   if(b.shot==='together'){reveal(E.msSummary1,.4);reveal(E.msSummary2,1.5);reveal(E.msSummary3,2.6)}
 }
 const second=b.line2&&l>=b.changeAt,line=second?b.line2:b.line,key=f.index+':'+line;
 const show=b.captionAt==null||l>=b.captionAt;
 E.caption.classList.toggle('thinking-caption',true);
 E.caption.style.visibility=show?'visible':'hidden';E.caption.style.opacity=show?'1':'0';
 if(key+':'+show!==lineKey){E.by.textContent=b.speaker;E.line.textContent=line;lineKey=key+':'+show;if(show)E.live.textContent=b.speaker+': '+line}
 E.seek.value=String(time);E.time.textContent=stamp(time)+' / '+stamp(measureDuration);
 if(f.done&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. Daniel will keep measuring adoption, work performance and team feedback.'}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':time>=measureDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':time>=measureDuration?'Replay':time>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);sync();render()}
function tick(now){if(!playing)return;if(!last)last=now;time=measureClamp(time+(now-last)/1000,0,measureDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick)}
function start(){if(time>=measureDuration){time=0;current=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(t){playing=false;last=0;cancelAnimationFrame(raf);time=measureClamp(t,0,measureDuration);render();sync()}
function chapter(i){const b=measureBeats[i],was=playing;jump(b.start+(was?0:Math.min(4,(b.end-b.start)/2)));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());E.seek.addEventListener('input',e=>jump(Number(e.target.value)));
E.prev.addEventListener('click',()=>chapter(Math.max(0,current-1)));E.next.addEventListener('click',()=>{if(current===measureBeats.length-1&&advance)advance();else chapter(Math.min(measureBeats.length-1,current+1));});E.motion.addEventListener('click',()=>{reduced=!reduced;motionText();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
measureBeats.forEach((b,i)=>{
 const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;
 const copy=s=>{const p=document.createElement('p');p.textContent=s;body.append(p)};copy(b.description);copy(b.speaker+': '+b.line);
 if(b.shot==='feedback')copy('Maya’s message: The guide helped today. I used the assistant for payment options and checked the actual account for a pending charge.');
 if(b.line2)copy(b.speaker+': '+b.line2);art.append(title,body);E.transcriptBody.append(art);
});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});motionText();render();sync();


if(autoplay)start();
return ()=>{sceneAbort.abort();playing=false;cancelAnimationFrame(raf);};
};
