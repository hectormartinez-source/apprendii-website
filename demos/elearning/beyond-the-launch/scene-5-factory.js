window.motionScene5=function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort=new AbortController();
// Scene 5 — the group starts to agree when AI helps and when people decide.
const teamDuration=62;
const teamCases=[
 {label:"Routine question",question:"What payment options are available?",route:"Use AI to find guidance",detail:"Check the approved source, then explain.",tone:"ai",icon:"1"},
 {label:"Account-specific question",question:"Why is my payment still pending?",route:"Check the account",detail:"Verify the actual record before answering.",tone:"verify",icon:"2"},
 {label:"Exception request",question:"Can you make an exception?",route:"Use human judgment",detail:"Follow policy and escalate when needed.",tone:"human",icon:"3"}
];
const teamBeats=[
 {start:0,end:11,label:"Bring the team together",shot:"intro",person:"daniel",speaker:"DANIEL",line:"Let’s look at a few of the calls you get. Where does the assistant help? Where does it get in the way?",captionAt:3.8,description:"Daniel invites Maya and Jordan to a short team huddle. He asks them to work through real situations together."},
 {start:11,end:24,label:"Where AI helps",shot:"board",person:"maya",speaker:"MAYA",line:"For routine questions, like our payment options, it helps me find the guidance more quickly.",cases:1,description:"Maya describes a routine customer question. They agree to use the assistant to locate approved guidance, then confirm and explain the answer."},
 {start:24,end:37,label:"When to verify",shot:"board",person:"jordan",speaker:"JORDAN · CUSTOMER SERVICE REPRESENTATIVE",line:"If a payment is still pending, though, I need to check that customer’s actual account before I answer.",cases:2,description:"Jordan raises the issue of a pending payment. The assistant may help locate information, but it cannot replace checking the actual account record."},
 {start:37,end:50,label:"Where judgment belongs",shot:"board",person:"maya",speaker:"MAYA",line:"And if a customer asks for an exception, we need to decide what we can do. The assistant shouldn’t make that decision for us.",cases:3,description:"Maya identifies a decision that requires human judgment. The team agrees to follow policy and escalate when an exception is outside their authority."},
 {start:50,end:62,label:"Agree on the next step",shot:"closing",person:"daniel",speaker:"DANIEL",line:"Good. Let’s turn these examples into a simple guide, then try it on real calls together.",cases:3,description:"Daniel recognizes the team's expertise. Rather than simply asking them to use the tool more, he proposes a guide that they can test and refine together."}
];
const teamClamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const teamEase=n=>{n=teamClamp(n);return n*n*(3-2*n)};
const teamFrame=t=>{t=teamClamp(t,0,teamDuration);let i=teamBeats.findIndex(b=>t<b.end);if(i<0)i=teamBeats.length-1;const b=teamBeats[i];return{t,b,index:i,local:t-b.start,done:t>=teamDuration}};

const el=id=>document.getElementById(id);
const ids=['stage','teamRoom','teamPeople','teamIntro','teamLocation','teamWorkshop','teamPortrait','teamFocus','teamName','teamRole','teamCases','teamNextNote','caption','by','line','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live'];
const E=Object.fromEntries(ids.map(id=>[id,el(id)]));
let t=0,playing=false,last=0,raf=0,current=-1,reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=()=>matchMedia('(max-width:760px) and (orientation:portrait)').matches;
const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const place=(node,opacity,x=0,y=0,s=1)=>{node.style.opacity=String(opacity);node.style.transform='translate('+x+'%,'+y+'%) scale('+s+')'};
const people={daniel:['Daniel','Customer service director'],maya:['Maya','Senior customer service representative'],jordan:['Jordan','Customer service representative']};
const cards=teamCases.map(c=>{
 const a=document.createElement('article');a.className='team-case';a.dataset.tone=c.tone;
 const ask=document.createElement('div'),label=document.createElement('span'),question=document.createElement('strong');
 label.className='team-case-label';label.textContent=c.label;question.className='team-case-question';question.textContent=c.question;ask.append(label,question);
 const arrow=document.createElement('span');arrow.className='team-route-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='→';
 const route=document.createElement('div'),title=document.createElement('strong'),detail=document.createElement('span');
 route.className='team-route';title.textContent=c.route;detail.textContent=c.detail;route.append(title,detail);a.append(ask,arrow,route);E.teamCases.append(a);return a;
});
function motionText(){E.motion.setAttribute('aria-pressed',String(reduced));E.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setup(f){
 const b=f.b;current=f.index;E.stage.dataset.shot=b.shot;E.caption.dataset.person=b.person;E.teamPortrait.dataset.person=b.person;
 E.teamName.textContent=people[b.person][0];E.teamRole.textContent=people[b.person][1];E.beatLabel.textContent=String(f.index+1).padStart(2,'0')+' / 05 · '+b.label;
 E.prev.disabled=f.index===0;if(updateNext)updateNext(E.next,f.index===teamBeats.length-1);else E.next.disabled=f.index===teamBeats.length-1;
 [...E.chapterButtons.children].forEach((n,i)=>{n.classList.toggle('active',i===current);if(i===current)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 E.by.textContent=b.speaker;E.line.textContent=b.line;E.live.textContent=b.label+'. '+b.description+' '+b.speaker+': '+b.line;
}
function render(){
 const f=teamFrame(t),b=f.b,l=f.local,p=portrait();if(current!==f.index)setup(f);
 const settle=reduced?0:teamEase(l/(b.end-b.start)),drift=reduced?0:Math.sin(t*.31)*.3;
 const opening=b.shot==='intro';const appearance=opening?(reduced?1:teamEase((l-2.7)/2.5)):1;
 const title=opening?(reduced?(l<3?1:0):1-teamEase((l-2)/1.2)):0;
 place(E.teamRoom,1,drift*.65+(opening?2*(1-appearance):0),0,1.025+.045*settle);
 place(E.teamPeople,appearance,(p?1.2:3)*(1-appearance)+drift*.5,3+2*(1-appearance),(opening?.97+.03*appearance:1+.018*settle));
 place(E.teamIntro,title,3*(1-title));E.teamIntro.setAttribute('aria-hidden',String(title<.05));
 E.teamLocation.style.opacity=String(opening?(reduced?1:1-teamEase((l-5)/1.2)):0);
 const board=b.shot==='board'||(b.shot==='closing'&&l>=5.6);
 const boardAlpha=board?(reduced?1:teamEase((l-(b.shot==='closing'?5.6:0))/1.1)):0;
 E.stage.dataset.board=String(board);E.teamWorkshop.hidden=!board;place(E.teamWorkshop,boardAlpha,1.5*(1-boardAlpha));
 if(board){
  place(E.teamFocus,1,0,0,1+(reduced?0:.024*settle));
  const count=b.cases||0;
  cards.forEach((card,i)=>{
   card.hidden=i>=count;const newest=b.shot==='board'&&i===count-1;
   const reveal=i>=count?0:(reduced||!newest?1:teamEase((l-1.3)/1.15));
   card.style.visibility=reveal<.03?'hidden':'visible';place(card,reveal,6*(1-reveal),0);card.classList.toggle('current',newest&&reveal>.05)
  });
  E.teamNextNote.hidden=b.shot!=='closing';const note=reduced?1:teamEase((l-7)/1.1);place(E.teamNextNote,note,0,8*(1-note));
 }
 const show=b.captionAt==null||l>=b.captionAt;E.caption.style.visibility=show?'visible':'hidden';E.caption.style.opacity=String(show?(reduced?1:Math.max(.6,teamEase((l-(b.captionAt||0))/.55))):0);
 E.seek.value=t.toFixed(2);E.time.textContent=stamp(t)+' / '+stamp(teamDuration);
 if(f.done&&playing){playing=false;last=0;sync();E.live.textContent='Scene complete. The team agrees to test a simple guide on real calls.'}
}
function sync(){E.playIcon.textContent=playing?'Ⅱ':t>=teamDuration?'↻':'▶';E.playLabel.textContent=playing?'Pause':t>=teamDuration?'Replay':t>0?'Resume':'Play scene';E.play.setAttribute('aria-label',E.playLabel.textContent)}
function pause(){playing=false;last=0;cancelAnimationFrame(raf);sync();render()}
function tick(now){if(!playing)return;if(!last)last=now;t=teamClamp(t+(now-last)/1000,0,teamDuration);last=now;render();if(playing)raf=requestAnimationFrame(tick)}
function start(){if(t>=teamDuration){t=0;current=-1}playing=true;last=0;sync();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(v){playing=false;last=0;cancelAnimationFrame(raf);t=teamClamp(v,0,teamDuration);render();sync()}
function chapter(i){const b=teamBeats[i],was=playing;jump(b.start+(was?0:Math.min(b.shot==='closing'?8:4,(b.end-b.start)*.75)));if(was)start()}
E.play.addEventListener('click',()=>playing?pause():start());E.seek.addEventListener('input',e=>jump(Number(e.target.value)));
E.prev.addEventListener('click',()=>chapter(Math.max(0,current-1)));E.next.addEventListener('click',()=>{if(current===teamBeats.length-1&&advance)advance();else chapter(Math.min(teamBeats.length-1,current+1));});E.motion.addEventListener('click',()=>{reduced=!reduced;motionText();render()});
function transcript(open){E.transcript.hidden=!open;E.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();E.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else E.transcriptToggle.focus()}
E.transcriptToggle.addEventListener('click',()=>transcript(E.transcript.hidden));E.transcriptClose.addEventListener('click',()=>transcript(false));
teamBeats.forEach((b,i)=>{
 const button=document.createElement('button');button.type='button';button.style.setProperty('--weight',String(b.end-b.start));button.setAttribute('aria-label','Go to '+b.label);button.title=b.label;button.addEventListener('click',()=>chapter(i));E.chapterButtons.append(button);
 const art=document.createElement('article'),title=document.createElement('strong'),body=document.createElement('div');title.textContent=stamp(b.start)+' · '+b.label;const copy=s=>{const p=document.createElement('p');p.textContent=s;body.append(p)};
 copy(b.description);copy(b.speaker+': '+b.line);
 if(b.shot==='board'){const c=teamCases[b.cases-1];copy(c.question+' '+c.route+'. '+c.detail)}art.append(title,body);E.transcriptBody.append(art);
});
window.addEventListener('resize',render,{signal:sceneAbort.signal});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});motionText();render();sync();

if(autoplay)start();
return ()=>{sceneAbort.abort();playing=false;cancelAnimationFrame(raf);};
};
