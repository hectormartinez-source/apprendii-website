window.motionScene1 = function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort=new AbortController();
// Editable timing/script; later voice files can replace timing without altering the renderer.
const launchDuration=55;
const launchBeats=[
 {start:0,end:7,label:"Morning at customer service",shot:"establish",speaker:"",line:"",description:"Morning light fills the customer service office. Agents work at their desks. The camera moves toward Maya’s workstation."},
 {start:7,end:18,label:"Introducing the assistant",shot:"present",speaker:"DANIEL · CUSTOMER SERVICE DIRECTOR",line:"We know how much time it can take to find the right answer during a call. This new assistant can help us get there faster.",description:"Daniel addresses the team, hopeful about the new tool."},
 {start:18,end:32,label:"A live demonstration",shot:"demo",speaker:"DANIEL",line:"Let’s try a question we get all the time.",line2:"There it is. The answer comes from our customer help guide.",changeAt:8.4,description:"The assistant displays a fictional invoice question and an answer with a source."},
 {start:32,end:43,label:"Maya watches",shot:"maya",speaker:"MAYA · THINKING",line:"That was quick. I wonder how it handles the questions that aren’t quite so straightforward.",description:"Maya, a senior customer service representative, watches with interest and a thoughtful expression."},
 {start:43,end:55,label:"A promising start",shot:"hope",speaker:"DANIEL · THINKING",line:"We’ve tested the answers and checked the sources. I think this is really going to help the team.",description:"Daniel looks at the team, confident that the tool will help."}
];
const clampLaunch=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const smoothLaunch=n=>{n=clampLaunch(n);return n*n*(3-2*n)};
function launchFrame(time){let t=clampLaunch(time,0,launchDuration);let index=launchBeats.findIndex(b=>t<b.end);if(index<0)index=launchBeats.length-1;let beat=launchBeats[index];return{t,index,beat,local:t-beat.start,finished:t>=launchDuration,progress:t/launchDuration}}

const el=id=>document.getElementById(id), ids=['screen','stage','location','bg','daniel','maya','mayaWorld','monitor','sunbeam','intro','tag','tagName','tagRole','demo','question','thinking','answer','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(k=>[k,el(k)]));
let t=0,playing=false,last=0,raf=0,cur=-1,lineKey='',reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0'), narrow=()=>matchMedia('(max-width:700px) and (orientation:portrait)').matches;
const style=(node,opacity,x=0,y=0,scale=1)=>{node.style.opacity=String(opacity);node.style.transform='translate('+x+'%,'+y+'%) scale('+scale+')'};
function motionText(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.beat;cur=f.index;E.stage.dataset.shot=b.shot;E.screen.dataset.shot=b.shot;
 E.beatLabel.textContent=String(cur+1).padStart(2,'0')+' / '+String(launchBeats.length).padStart(2,'0')+' · '+b.label;
 E.tag.hidden=!['present','maya'].includes(b.shot);E.tagName.textContent=b.shot==='maya'?'Maya':'Daniel';E.tagRole.textContent=b.shot==='maya'?'Senior customer service representative':'Customer service director';
 E.demo.hidden=b.shot!=='demo';
 E.prev.disabled=cur===0;if(updateNext)updateNext(E.next,cur===launchBeats.length-1);else E.next.disabled=cur===launchBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===cur);if(i===cur)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.live.textContent=b.label+'. '+b.description+(b.line?' '+b.speaker+': '+b.line:'');lineKey='';
}
function render(){
 const f=launchFrame(t),b=f.beat,l=f.local,p=narrow();if(cur!==f.index)setup(f);
 const ease=n=>reduced?1:smoothLaunch(n), close=reduced?0:smoothLaunch(l/(b.end-b.start)), intro=1-smoothLaunch((t-3.2)/1.45), enter=ease(l/1.4), pan=reduced?1:smoothLaunch(t/7), drift=reduced?0:Math.sin(t*.4)*.6;
 // Preserve the approved wide composition. Maya and the monitor share one
 // camera move, so their sizes and placement remain coherent in the close-up.
 let bgX=0,bgY=0,bgScale=1,dX=0,dY=0,dScale=1,mX=0,mY=0,mScale=1,gX=0,gY=0,gScale=1,dAlpha=0,mAlpha=0,monitorAlpha=1;
 if(b.shot==='establish'){bgX=3-6*pan;bgScale=1+.06*pan;gX=28*(1-pan);gY=7*(1-pan)}
 if(b.shot==='present'){bgScale=1+.025*close;dX=-12*(1-enter);dScale=1+.015*close;dAlpha=enter;mAlpha=ease((l-1.1)/1.25);mX=8*(1-mAlpha);gScale=1+.015*close}
 if(b.shot==='demo'){bgX=-3;bgScale=1.07;dAlpha=p?0:1;dX=-16;dScale=1.05;mAlpha=0;monitorAlpha=0}
 if(b.shot==='maya'){bgX=2;bgScale=1.15+.025*close;mAlpha=enter;gX=p?-13:-12;gY=p?-5:-3;gScale=1.23+.03*close}
 if(b.shot==='hope'){bgScale=1+.025*close;dAlpha=enter;mAlpha=enter;dX=-5*(1-enter);dScale=1+.015*close;gScale=1+.015*close}
 style(E.bg,1,bgX+drift*.35,bgY,bgScale);
 style(E.daniel,dAlpha,dX+drift*.7,dY,dScale);
 style(E.maya,mAlpha,mX,mY,mScale);
 style(E.mayaWorld,1,gX+drift*.35,gY,gScale);
 style(E.monitor,monitorAlpha,0,0,1);
 E.sunbeam.style.opacity=reduced?'.15':String(.15+.06*Math.sin(t*.42));
 E.location.style.opacity=String(b.shot==='establish'?(reduced?1:1-smoothLaunch((t-5.3)/1.2)):0);E.location.setAttribute('aria-hidden',String(b.shot!=='establish'));
 E.intro.style.opacity=String(b.shot==='establish'?(reduced?(t<4?1:0):intro):0);E.intro.setAttribute('aria-hidden',String(b.shot!=='establish'||t>=4.65));
 E.intro.style.transform='translateX('+(reduced?0:12*(1-smoothLaunch(t/1.8)))+'px)';
 E.tag.style.opacity=String(ease(l/1.2));
 E.tag.style.transform='translateY('+(reduced?0:10*(1-enter))+'px)';
 if(b.shot==='demo'){
  E.demo.style.opacity=String(enter);E.demo.style.transform='translateY('+(reduced?0:18*(1-enter))+'px) scale('+(reduced?1:.98+.02*enter)+')';
  const q=l>=1.9,a=l>=6.1;
  E.question.style.visibility=q?'visible':'hidden';E.question.style.opacity=q?String(reduced?1:smoothLaunch((l-1.9)/.7)):'0';
  E.thinking.hidden=!q||a;E.thinking.classList.toggle('no-motion',reduced||!playing);E.answer.style.visibility=a?'visible':'hidden';E.answer.style.opacity=a?String(reduced?1:smoothLaunch((l-6.1)/.8)):'0';
 }
 const line=b.line2&&l>=b.changeAt?b.line2:b.line, key=cur+':'+line;
 E.caption.hidden=!line;
 if(key!==lineKey){E.by.textContent=b.speaker;E.line.textContent=line;lineKey=key;if(line===b.line2)E.live.textContent='Service assistant: Sign in to the customer portal, open Billing, then select the invoice you want to download. Source: Customer help guide, Billing. '+line;}
 E.caption.classList.toggle('thinking-caption',b.speaker.includes('THINKING'));
 E.caption.style.opacity=String(line?reduced?1:Math.max(.45,ease(l/.9)):1);
 E.seek.value=String(t);E.time.textContent=stamp(t)+' / '+stamp(launchDuration);
 if(f.finished&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. Daniel is optimistic about the launch.';}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':t>=launchDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':t>=launchDuration?'Replay':t>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);E.thinking.classList.add('no-motion');sync()}
function tick(now){if(!playing)return;if(!last)last=now;t=clampLaunch(t+(now-last)/1000,0,launchDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick);}
function start(){if(t>=launchDuration){t=0;cur=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(value){pause();t=clampLaunch(value,0,launchDuration);render();sync()}
function chapter(i){const b=launchBeats[i];const was=playing;jump(was?b.start:b.start+Math.min(3,(b.end-b.start)/2));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());E.seek.addEventListener('input',e=>jump(Number(e.target.value)));E.prev.addEventListener('click',()=>chapter(Math.max(0,cur-1)));E.next.addEventListener('click',()=>{if(cur===launchBeats.length-1&&advance)advance();else chapter(Math.min(launchBeats.length-1,cur+1));});E.motion.addEventListener('click',()=>{reduced=!reduced;motionText();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
launchBeats.forEach((b,i)=>{const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),copy=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;const p=document.createElement('p');p.textContent=b.description;copy.append(p);
 if(b.line){const line=document.createElement('p');line.textContent=b.speaker+': '+b.line;copy.append(line)}
 if(b.shot==='demo'){const a=document.createElement('p');a.textContent='Question: Where can a customer find a copy of their last invoice?';const ans=document.createElement('p');ans.textContent='Assistant: Sign in to the customer portal, open Billing, then select the invoice you want to download. Source: Customer help guide · Billing.';copy.append(a,ans)}
 if(b.line2){const line=document.createElement('p');line.textContent=b.speaker+': '+b.line2;copy.append(line)}art.append(title,copy);E.transcriptBody.append(art)});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});motionText();render();sync();

if(autoplay)start();
return ()=>{sceneAbort.abort();pause();};
};
