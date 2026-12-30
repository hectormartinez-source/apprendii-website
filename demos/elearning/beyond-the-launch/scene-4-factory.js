window.motionScene4 = function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort = new AbortController();
// Scene 4: Daniel visits Maya at her workstation. Fictional workplace dialogue.
const conversationDuration=59;
const conversationBeats=[
 {start:0,end:7,label:"A conversation",shot:"establish",description:"On the next working day, Daniel pulls up a chair beside Maya’s workstation. They sit at eye level.",speaker:"DANIEL · THINKING",line:"I need to understand how the new tool fits into the team’s work.",captionAt:3.7},
 {start:7,end:20,label:"Start with curiosity",shot:"wide",description:"Daniel starts with a question about Maya’s experience rather than challenging her about the usage numbers.",speaker:"DANIEL",line:"Thanks for making time, Maya. How has the new assistant been working for you?",changeAt:7,speaker2:"MAYA",line2:"It’s useful for the simple questions."},
 {start:20,end:32,label:"Listen to the experience",shot:"split",description:"Maya explains why she returns to the knowledge base during complicated calls. Daniel realizes that his testing focused on accuracy rather than the full workflow.",speaker:"MAYA",line:"But when a call gets complicated, I go back to the knowledge base. I know what to look for there.",changeAt:8.5,speaker2:"DANIEL · THINKING",line2:"I thought accurate answers would be enough."},
 {start:32,end:44,label:"Show me a real example",shot:"example",description:"Daniel asks Maya to walk him through a real situation. She shows him the billing example from the previous week.",speaker:"DANIEL",line:"Could you show me a call where it didn’t quite fit?",changeAt:4.8,speaker2:"MAYA",line2:"Sure. The assistant gave me the standard billing process. But one charge was still pending."},
 {start:44,end:59,label:"The barrier becomes clear",shot:"understand",description:"Maya explains the need for clear guidance on when to use the assistant and when her judgment is needed. Daniel wants to explore additional examples with the team.",speaker:"MAYA",line:"I need to know when I can trust the answer, and when I still need to check it myself.",changeAt:8.2,speaker2:"DANIEL",line2:"That makes sense. Let’s look at a few more situations with the team."}
];
const convClamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const convEase=v=>{v=convClamp(v);return v*v*(3-2*v)};
function convFrame(t){t=convClamp(t,0,conversationDuration);let index=conversationBeats.findIndex(b=>t<b.end);if(index<0)index=conversationBeats.length-1;const b=conversationBeats[index];return{t,index,b,local:t-b.start,done:t>=conversationDuration}}

const el=id=>document.getElementById(id);
const ids=['screen','stage','convOffice','convPeople','convIntro','convLocation','convSplit','danielPanel','mayaPanel','danielClose','mayaClose','convMemory','convMemoryImage','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(id=>[id,el(id)]));
let t=0,playing=false,last=0,raf=0,current=-1,lineKey='',reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=()=>matchMedia('(max-width:760px) and (orientation:portrait)').matches;
const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const style=(node,opacity,x=0,y=0,s=1)=>{node.style.opacity=String(opacity);node.style.transform='translate('+x+'%,'+y+'%) scale('+s+')'};
function motionText(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.b;current=f.index;E.stage.dataset.shot=b.shot;
 E.beatLabel.textContent=String(f.index+1).padStart(2,'0')+' / 05 · '+b.label;
 E.prev.disabled=f.index===0;if(updateNext)updateNext(E.next,f.index===conversationBeats.length-1);else E.next.disabled=f.index===conversationBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===current);if(i===current)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.live.textContent=b.label+'. '+b.description;lineKey='';
}
function render(){
 const f=convFrame(t),b=f.b,l=f.local,p=portrait();if(current!==f.index)setup(f);
 const enter=reduced?1:convEase(l/1.3),settle=reduced?0:convEase(l/(b.end-b.start)),drift=reduced?0:Math.sin(t*.34)*.42;
 const second=b.line2&&l>=b.changeAt,speaker=second?(b.speaker2||b.speaker):b.speaker,line=second?b.line2:b.line;
 const active=speaker.startsWith('MAYA')?'MAYA':'DANIEL';
 // Separate parallax plane for the office; all physical props remain with the seated pair.
 const appearance=b.shot==='establish'?(reduced?1:convEase((l-3.4)/2.4)):1;
 const wideScale=b.shot==='establish'?.96+.04*appearance:1+.018*settle;
 style(E.convOffice,1,drift*.4+(b.shot==='establish'?2*(1-appearance):0),0,1.035+.035*settle);
 style(E.convPeople,appearance,(p?1.3:4)*(1-appearance)+drift*.35,7+2*(1-appearance),wideScale);
 const intro=b.shot==='establish'?(reduced?(l<3.1?1:0):1-convEase((l-2.2)/1.2)):0;
 style(E.convIntro,intro,3*(1-intro),0);E.convIntro.setAttribute('aria-hidden',String(intro<.05));
 E.convLocation.style.opacity=String(b.shot==='establish'?(reduced?1:1-convEase((l-5.2)/1.2)):0);
 // The split frame cuts to individual faces; no discontinuous floating objects.
 const split=b.shot==='split';
 E.convSplit.hidden=!split;style(E.convSplit,enter,0,0,1);
 if(split){
  E.mayaPanel.classList.toggle('active',active==='MAYA');E.danielPanel.classList.toggle('active',active==='DANIEL');
  const emphasis=reduced?0:convEase((second?l-b.changeAt:l)/1.7);
  style(E.danielClose,1,0,0,1+(active==='DANIEL'?.025*emphasis:0));
  style(E.mayaClose,1,0,0,1+(active==='MAYA'?.025*emphasis:0));
 }
 // On the example, the exact image used in Daniel's Scene 8 flashback enters.
 // The final response returns to the eye-level two-shot to close the conversation.
 const memory=b.shot==='example'||(b.shot==='understand'&&!second);
 const mAlpha=memory?(b.shot==='understand'?1:enter):0;
 E.convMemory.hidden=!memory;style(E.convMemory,mAlpha,0,0,1);
 if(memory)style(E.convMemoryImage,1,0,0,1+(reduced?0:.035*settle));
 const show=b.captionAt==null||l>=b.captionAt;
 E.caption.dataset.person=active;E.caption.classList.toggle('thinking-caption',speaker.includes('THINKING'));
 E.caption.style.visibility=show?'visible':'hidden';
 E.caption.style.opacity=String(show?(reduced?1:Math.max(.5,convEase((l-(b.captionAt||0))/.65))):0);
 const key=f.index+':'+line;if(key!==lineKey){E.by.textContent=speaker;E.line.textContent=line;lineKey=key;if(show)E.live.textContent=speaker+': '+line}
 E.seek.value=String(t);E.time.textContent=stamp(t)+' / '+stamp(conversationDuration);
 if(f.done&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. Daniel and Maya agree to explore more examples with the team.'}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':t>=conversationDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':t>=conversationDuration?'Replay':t>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);sync();render()}
function tick(now){if(!playing)return;if(!last)last=now;t=convClamp(t+(now-last)/1000,0,conversationDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick)}
function start(){if(t>=conversationDuration){t=0;current=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(v){playing=false;last=0;cancelAnimationFrame(raf);t=convClamp(v,0,conversationDuration);render();sync()}
function chapter(i){const b=conversationBeats[i],was=playing;jump(b.start+(was?0:Math.min(4,(b.end-b.start)/2)));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());E.seek.addEventListener('input',e=>jump(Number(e.target.value)));
E.prev.addEventListener('click',()=>chapter(Math.max(0,current-1)));E.next.addEventListener('click',()=>{if(current===conversationBeats.length-1&&advance)advance();else chapter(Math.min(conversationBeats.length-1,current+1));});E.motion.addEventListener('click',()=>{reduced=!reduced;motionText();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
conversationBeats.forEach((b,i)=>{
 const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;const copy=s=>{const p=document.createElement('p');p.textContent=s;body.append(p)};
 copy(b.description);copy(b.speaker+': '+b.line);if(b.line2)copy((b.speaker2||b.speaker)+': '+b.line2);art.append(title,body);E.transcriptBody.append(art);
});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});motionText();render();sync();

if(autoplay)start();
return ()=>{sceneAbort.abort();playing=false;cancelAnimationFrame(raf);};
};
