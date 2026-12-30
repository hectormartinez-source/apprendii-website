window.motionScene6=function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort=new AbortController();
// Scene 6. Two fictional calls demonstrate the team's new decision guide.
const pilotDuration=70;
const pilotBeats=[
 {start:0,end:9,label:"Try the new workflow",shot:"intro",speaker:"MAYA · THINKING",line:"I’ll keep our guide handy as I try it on my next calls.",captionAt:3.7,description:"Back at her workstation, Maya keeps a printed copy of the team decision guide beside her computer. It is a job aid, separate from the applications."},
 {start:9,end:26,label:"A routine question",shot:"ai",speaker:"CUSTOMER",line:"What payment options are available?",changeAt:4.2,speaker2:"MAYA",line2:"Let me check the current options for you.",changeAt2:10.3,speaker3:"MAYA",line3:"You can pay online by card or bank transfer. I can explain either option.",description:"On her first call, Maya consults the printed guide, then opens the service assistant. She checks the approved payment policy before replying. The payment options are fictional example content."},
 {start:26,end:43,label:"A question about an account",shot:"account",speaker:"CUSTOMER",line:"I see two charges for the same order. One is still pending. Will I be charged twice?",changeAt:7.4,speaker2:"MAYA",line2:"Let me check the account. I don’t want to assume both charges went through.",description:"A different customer asks about an apparent duplicate charge. Maya consults the printed guide, then opens the separate account system. She checks the actual transaction record rather than relying on general AI guidance."},
 {start:43,end:56,label:"Verify before responding",shot:"verify",speaker:"MAYA",line:"I can see one completed charge and one still pending. I’ll check its status before we request a correction.",changeAt:8.2,speaker2:"MAYA · THINKING",line2:"The assistant can help me find information, but I still need to check the account.",description:"Maya explains what she can establish from the record and what needs verification. She does not promise an outcome that the information cannot support."},
 {start:56,end:70,label:"Share what worked",shot:"message",speaker:"MAYA · THINKING",line:"I’ll share what happened so we can keep improving the guide.",changeAt:8.3,speaker2:"DANIEL · MESSAGE",line2:"Thanks, Maya. Let’s keep collecting examples and see what’s working.",description:"Maya messages Daniel to share the two examples. He acknowledges the feedback and invites the team to continue learning from real calls."}
];
const pilotMessages={maya:"The guide helped today. I used the assistant for payment options and checked the actual account for a pending charge.",daniel:"Thanks, Maya. Let’s keep collecting examples and see what’s working."};
const pilotClamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const pilotEase=n=>{n=pilotClamp(n);return n*n*(3-2*n)};
const pilotFrame=t=>{t=pilotClamp(t,0,pilotDuration);let i=pilotBeats.findIndex(b=>t<b.end);if(i<0)i=pilotBeats.length-1;const b=pilotBeats[i];return{t,b,index:i,local:t-b.start,done:t>=pilotDuration}};

const el=id=>document.getElementById(id);
const ids=['stage','pilotOffice','pilotMaya','pilotIntro','pilotLocation','pilotCutaway','pilotFace','pilotCallChip','pilotCallLabel','pilotWave','pilotPanel','pilotGuide','pilotRoutes','pilotScreenLabel','pilotAI','pilotQuery','pilotAnswer','pilotSource','pilotRecordWindow','pilotRecord1','pilotRecord2','pilotVerify','pilotMessage','pilotMsgMaya','pilotMsgDaniel','pilotTextMaya','pilotTextDaniel','pilotMsgState','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(id=>[id,el(id)]));
let t=0,playing=false,last=0,raf=0,current=-1,lineKey='',reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=()=>matchMedia('(max-width:760px) and (orientation:portrait)').matches;
const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const place=(node,opacity,x=0,y=0,s=1)=>{node.style.opacity=String(opacity);node.style.transform='translate('+x+'%,'+y+'%) scale('+s+')'};
const showAt=(node,l,delay,span=.85,x=0,y=5)=>{const a=reduced?(l>=delay?1:0):pilotEase((l-delay)/span);node.style.visibility=a<.03?'hidden':'visible';place(node,a,x*(1-a),y*(1-a));return a};
const routes=[...E.pilotRoutes.querySelectorAll('.pilot-route')];
const queryText="What payment options are available?";
E.pilotTextMaya.textContent=pilotMessages.maya;E.pilotTextDaniel.textContent=pilotMessages.daniel;
function motionText(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.b;current=f.index;E.stage.dataset.shot=b.shot;E.beatLabel.textContent=String(f.index+1).padStart(2,'0')+' / 05 · '+b.label;
 E.prev.disabled=f.index===0;if(updateNext)updateNext(E.next,f.index===pilotBeats.length-1);else E.next.disabled=f.index===pilotBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===current);if(i===current)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.live.textContent=b.label+'. '+b.description;lineKey='';
}
function render(){
 const f=pilotFrame(t),b=f.b,l=f.local,p=portrait();if(current!==f.index)setup(f);
 const opening=b.shot==='intro',settle=reduced?0:pilotEase(l/(b.end-b.start)),drift=reduced?0:Math.sin(t*.33)*.34;
 const appearance=opening?(reduced?1:pilotEase((l-2.8)/2.3)):1;
 const title=opening?(reduced?(l<3?1:0):1-pilotEase((l-2)/1.2)):0;
 place(E.pilotOffice,1,drift*.65+(opening?2*(1-appearance):0),0,1.025+.04*settle);
 place(E.pilotMaya,appearance,(p?1.2:3)*(1-appearance)+drift*.35,1.1+1.3*(1-appearance),opening?.91+.035*appearance:.945+.012*settle);
 place(E.pilotIntro,title,3*(1-title));E.pilotIntro.setAttribute('aria-hidden',String(title<.05));E.pilotLocation.style.opacity=String(opening?(reduced?1:1-pilotEase((l-2.2)/1.0)):0);
 const cutaway=!opening;
 const alpha=cutaway?(reduced?1:pilotEase(l/1.1)):0;E.stage.dataset.cutaway=String(cutaway);E.pilotCutaway.hidden=!cutaway;place(E.pilotCutaway,alpha,1.7*(1-alpha));
 if(cutaway){
  place(E.pilotFace,1,0,0,1+(reduced?0:.024*settle));
  const message=b.shot==='message',ai=b.shot==='ai',account=b.shot==='account'||b.shot==='verify';
  const guide=(ai&&l<5)||(b.shot==='account'&&l<6.6);
  E.pilotPanel.dataset.view=guide?'guide':ai?'ai':account?'account':'message';
  E.pilotGuide.hidden=!guide;E.pilotScreenLabel.hidden=guide||message;E.pilotAI.hidden=!(ai&&!guide);E.pilotRecordWindow.hidden=!(account&&!guide);E.pilotMessage.hidden=!message;
  if(guide)place(E.pilotGuide,reduced?1:pilotEase(l/.6),0,0,reduced?1:.985+.015*pilotEase(l/.6));
  if(ai&&!guide)place(E.pilotAI,reduced?1:pilotEase((l-5)/.45),0,reduced?0:2*(1-pilotEase((l-5)/.45)));
  if(account&&!guide)place(E.pilotRecordWindow,(b.shot==='verify'||reduced)?1:pilotEase((l-6.6)/.45));
  E.pilotCallChip.hidden=message;E.pilotCallLabel.textContent=ai?'Call 1 · Routine question':'Call 2 · Account question';
  [...E.pilotWave.children].forEach((n,i)=>{n.style.height=(reduced?10:5+12*Math.abs(Math.sin(t*4.1+i*1.1)))+'px'});
  routes.forEach(n=>{const active=n.dataset.route===(ai?'ai':'account');n.classList.toggle('active',active);if(active)n.setAttribute('aria-current','true');else n.removeAttribute('aria-current')});
  if(ai){
   const qStart=5.1,qEnd=6.5;
   const shown=reduced?(l>=qStart?queryText.length:0):Math.ceil(pilotClamp((l-qStart)/(qEnd-qStart))*queryText.length);
   const q=queryText.slice(0,shown);if(E.pilotQuery.textContent!==q)E.pilotQuery.textContent=q;
   showAt(E.pilotQuery,l,qStart,.55,4,0);showAt(E.pilotAnswer,l,6.9,1,0,6);showAt(E.pilotSource,l,8.8,1,0,5);
  }
  if(account){
   const verify=b.shot==='verify';showAt(E.pilotRecord1,l,verify?-1:7.5,.85,4,0);showAt(E.pilotRecord2,l,verify?-1:9.3,.85,4,0);
   E.pilotVerify.hidden=!verify;showAt(E.pilotVerify,l,2,1,0,5);
  }
  if(message){
   showAt(E.pilotMsgMaya,l,2.1,1.1,4,0);showAt(E.pilotMsgDaniel,l,7.8,1.1,-4,0);showAt(E.pilotMsgState,l,10.1,.8,0,2);
  }
 }
 const third=b.line3&&l>=b.changeAt2,second=b.line2&&l>=b.changeAt;
 const speaker=third?b.speaker3:second?b.speaker2:b.speaker,line=third?b.line3:second?b.line2:b.line;
 E.caption.dataset.person=speaker.startsWith('CUSTOMER')?'customer':speaker.startsWith('MAYA')?'maya':'daniel';
 E.caption.classList.toggle('thinking-caption',speaker.includes('THINKING'));const visible=b.captionAt==null||l>=b.captionAt;E.caption.style.visibility=visible?'visible':'hidden';E.caption.style.opacity=String(visible?(reduced?1:Math.max(.6,pilotEase((l-(b.captionAt||0))/.55))):0);
 const key=f.index+':'+line;if(key!==lineKey){E.by.textContent=speaker;E.line.textContent=line;lineKey=key;if(visible)E.live.textContent=b.label+'. '+speaker+': '+line}
 E.seek.value=t.toFixed(2);E.time.textContent=stamp(t)+' / '+stamp(pilotDuration);if(f.done&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. Maya and Daniel agree to keep learning from real calls.'}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':t>=pilotDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':t>=pilotDuration?'Replay':t>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);sync();render()}
function tick(now){if(!playing)return;if(!last)last=now;t=pilotClamp(t+(now-last)/1000,0,pilotDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick)}
function start(){if(t>=pilotDuration){t=0;current=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(v){playing=false;last=0;cancelAnimationFrame(raf);t=pilotClamp(v,0,pilotDuration);render();sync()}
function chapter(i){const b=pilotBeats[i],was=playing;const offset=[5.5,3,4,4,10.8][i];jump(b.start+(was?0:Math.min(offset,b.end-b.start-.1)));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());E.seek.addEventListener('input',e=>jump(Number(e.target.value)));
E.prev.addEventListener('click',()=>chapter(Math.max(0,current-1)));E.next.addEventListener('click',()=>{if(current===pilotBeats.length-1&&advance)advance();else chapter(Math.min(pilotBeats.length-1,current+1));});E.motion.addEventListener('click',()=>{reduced=!reduced;motionText();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
pilotBeats.forEach((b,i)=>{
 const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;const copy=s=>{const p=document.createElement('p');p.textContent=s;body.append(p)};
 copy(b.description);copy(b.speaker+': '+b.line);if(b.line2)copy(b.speaker2+': '+b.line2);if(b.line3)copy(b.speaker3+': '+b.line3);
 if(b.shot==='message')copy('MAYA · MESSAGE: '+pilotMessages.maya);art.append(title,body);E.transcriptBody.append(art);
});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});motionText();render();sync();

if(autoplay)start();
return ()=>{sceneAbort.abort();playing=false;cancelAnimationFrame(raf);};
};
