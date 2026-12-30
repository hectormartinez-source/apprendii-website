window.motionScene8 = function({autoplay=false,reducedMotion,advance,updateNext}={}){
const sceneAbort=new AbortController();
// Editable narrative, independent from animation and presentation.
const duration = 52;
const beats = [
 {start:0,end:7,label:"The quiet office", location:"DANIEL’S OFFICE · EVENING", thoughtBy:"DANIEL · THINKING",thought:"We tested the chatbot. The answers were accurate. I thought people would start using it.", journal:false},
 {start:7,end:17,label:"What I missed", location:"DANIEL’S OFFICE · EVENING", thoughtBy:"DANIEL · THINKING",thought:"But I’d focused on the tool, not on how my team actually worked.", journal:true, title:"What I missed", entries:["Listen before proposing a solution.","Understand how the work really happens."],foot:"The tool was ready. The workflow wasn’t."},
 {start:17,end:28,label:"Maya’s perspective", location:"A CONVERSATION · EARLIER", thoughtBy:"DANIEL · REMEMBERING",thought:"Maya helped me see why our old process still felt safer.",memory:true,quote:"“I need to know when I can trust the answer, and when I still need to check it myself.”",journal:false},
 {start:28,end:40,label:"A better way forward", location:"DANIEL’S OFFICE · EVENING", thoughtBy:"DANIEL · THINKING",thought:"We worked together to decide when AI could help and where people needed to use their own judgment.",journal:true,title:"What we changed",entries:["Agree when to use AI.","Keep verification and judgment with people."],foot:"We designed the new way of working together."},
 {start:40,end:52,label:"Keep learning", location:"DANIEL’S OFFICE · EVENING", thoughtBy:"DANIEL · THINKING",thought:"Now we can test the new workflow, see what happens during real calls, and improve it with the team.",journal:true,title:"What comes next",entries:["Start small. Observe real work.","Ask the team what to improve."],foot:"Adoption is something we learn together."}
];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
function frameAt(t){
 t=clamp(t,0,duration);
 const index=Math.min(beats.length-1,beats.findIndex(b=>t<b.end)<0?beats.length-1:beats.findIndex(b=>t<b.end));
 const beat=beats[index], local=t-beat.start;
 return {t,index,beat,local, progress:t/duration, finished:t>=duration, intro:ease(t/5), enter:ease(local/1.2), journal:beat.journal?ease(local/1.2):0, memory:beat.memory?ease(local/1.1):0};
}

const $=id=>document.getElementById(id);
const els=Object.fromEntries(['screen','artStage','office','desk','plant','sceneIntro','thought','thoughtBy','thoughtText','memory','memoryQuote','locationText','journal','journalTitle','pageNumber','written','pen','journalFoot','completion','play','playIcon','playLabel','beatLabel','time','seek','prev','next','motion','transcript','transcriptToggle','transcriptBody','transcriptClose','chapterButtons','live','replayEnd'].map(id=>[id,$(id)]));
let playhead=0,playing=false,last=0,raf=0,current=-1,reduced=reducedMotion??matchMedia('(prefers-reduced-motion: reduce)').matches,ended=false;
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const transform=(el,value)=>el.style.transform=value;
const opacity=(el,value)=>el.style.opacity=String(value);
const portrait=()=>matchMedia('(max-width:700px) and (orientation:portrait)').matches;
function setMotion(){els.motion.setAttribute('aria-pressed',String(reduced));els.motion.textContent=reduced?'Motion reduced':'Reduce motion'}
function setupBeat(f){
 current=f.index;const b=f.beat;
 els.locationText.textContent=b.location;els.thoughtBy.textContent=b.thoughtBy;els.thoughtText.textContent=b.thought;
 els.memoryQuote.textContent=b.quote||'';els.memory.setAttribute('aria-hidden',String(!b.memory));
 els.journal.setAttribute('aria-hidden',String(!b.journal));
 els.journal.inert=!b.journal;
 els.screen.classList.toggle('has-journal',!!b.journal);
 if(b.journal){
   els.journalTitle.textContent=b.title;els.pageNumber.textContent=String([1,3,4].indexOf(f.index)+1).padStart(2,'0');
   els.written.replaceChildren(...b.entries.map(s=>{let e=document.createElement('div');e.className='entry';let content=document.createElement('span');content.className='entry-copy';for(const ch of s){const letter=document.createElement('span');letter.className='letter';letter.textContent=ch;content.append(letter)}e.append(content);return e}));
   els.journalFoot.textContent=b.foot;
 }
 els.beatLabel.textContent=String(f.index+1).padStart(2,'0')+' / 05 · '+b.label;
 [...els.chapterButtons.children].forEach((e,i)=>{e.classList.toggle('active',i===f.index);e.setAttribute('aria-current',i===f.index?'step':'false')});
 els.prev.disabled=f.index===0;if(updateNext)updateNext(els.next,f.index===beats.length-1);else els.next.disabled=f.index===beats.length-1;
 els.live.textContent=b.label+'. '+b.thought+(b.quote?' Maya: '+b.quote:'')+(b.entries?' Notebook: '+b.entries.join(' '):'');
}
function render(){
 const f=frameAt(playhead), p=portrait(), b=f.beat,t=f.t;
 if(current!==f.index)setupBeat(f);
 const push=reduced?0:f.intro, drift=reduced?0:Math.sin(t*.19)*.75, split=(!p&&b.journal)?(reduced?1:f.journal):0;
 // Independently transformed art planes. Nearer planes travel farther than the background.
 transform(els.office,`translate(${(3.3*(1-push)-split*1.3+drift*.34)}%,${-push*1.1}%) scale(${1.035+push*.08})`);
 transform(els.desk,`translate(${(13*(1-push)-split*19+drift*.85)}%,${(8*(1-push)+split*1.1)}%) scale(${.89+push*.16+split*.11})`);
 opacity(els.desk,reduced?1:ease((t-.35)/3.3));
 transform(els.plant,`translate(${32*(1-push)-split*36+drift*2.5}%,${-2*push}%) rotate(${reduced?0:Math.sin(t*.65)*1.6}deg) scale(${1+push*.12})`);
 opacity(els.plant,reduced?1:ease((t-.6)/3));
 opacity(els.sceneIntro,f.index===0?(p?(reduced?(t<2?1:0):1-ease((t-1.5)/1)):(reduced?1:1-ease((t-3)/2))):0);
 transform(els.sceneIntro,`translateX(${reduced?0:8*(1-ease(t/1.5))}px)`);
 opacity(els.thought,reduced?1:f.index===0?ease((t-1.5)/1.7):.3+.7*f.enter);
 transform(els.thought,`translateY(${reduced?0:8*(1-f.enter)}px)`);
 const mem=b.memory?(reduced?1:f.memory):0;
 opacity(els.memory,mem);transform(els.memory,`translate(${(1-mem)*15}%,${(1-mem)*4}%) rotate(${reduced?0:(1-mem)*2}deg) scale(${.96+.04*mem})`); 
 const j=b.journal?(reduced?1:f.journal):0;
 opacity(els.journal,j);transform(els.journal,p?`translateY(${(1-j)*16}px)`:`translateX(${(1-j)*110}%)`);
 if(b.journal){
    const rows=[...els.written.children], span=(b.end-b.start-2.8)/rows.length;
    let active=-1,frac=0;
    rows.forEach((e,i)=>{
      const q=reduced?1:clamp((f.local-1.3-i*span)/(span*.77));
      const letters=[...e.querySelectorAll('.letter')];
      const shown=Math.ceil(q*letters.length);
      e.style.clipPath='none';
      e.style.setProperty('--bullet-opacity',q>0?'1':'0');
      letters.forEach((letter,k)=>letter.style.opacity=k<shown?'1':'0');
      if(q>0&&q<1){active=i;frac=q;
        const lastLetter=letters[Math.max(0,shown-1)];
        const x=els.written.offsetLeft+e.offsetLeft+lastLetter.offsetLeft+lastLetter.offsetWidth;
        const y=els.written.offsetTop+e.offsetTop+lastLetter.offsetTop+lastLetter.offsetHeight*.84;
        els.pen.style.left=(x+11)+'px';els.pen.style.top=(y-12.5)+'px';
      }
    });
    opacity(els.journalFoot,reduced?1:ease((f.local-(b.end-b.start-2.1))/1.2));
    if(active>=0&&!reduced){
      transform(els.pen,`rotate(${-56+Math.sin(t*11)*2.4}deg)`);
      opacity(els.pen,ease(Math.min(frac*10,(1-frac)*10)));
    } else opacity(els.pen,0);
 }
 els.seek.value=String(t);els.time.textContent=fmt(t)+' / '+fmt(duration);
 els.completion.hidden=!f.finished;
 if(f.finished&&playing){playing=false;syncPlay();ended=true;els.live.textContent='Scene complete. Introducing a new AI tool is also an adoption challenge.'}
}
function syncPlay(){els.playIcon.textContent=playing?'Ⅱ':playhead>=duration?'↻':'▶';els.playLabel.textContent=playing?'Pause':playhead>=duration?'Replay':playhead>0?'Resume':'Play scene';els.play.setAttribute('aria-label',els.playLabel.textContent);}
function tick(now){if(!playing)return;if(!last)last=now;playhead=clamp(playhead+(now-last)/1000,0,duration);last=now;render();if(playing)raf=requestAnimationFrame(tick);}
function pause(){playing=false;cancelAnimationFrame(raf);last=0;syncPlay()}
function start(){if(playhead>=duration){playhead=0;current=-1}playing=true;last=0;ended=false;syncPlay();render();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function jump(sec){pause();playhead=clamp(sec,0,duration);render();syncPlay()}
els.play.addEventListener('click',()=>playing?pause():start());
els.seek.addEventListener('input',e=>jump(Number(e.target.value)));
function goBeat(i){const wasPlaying=playing;const b=beats[i];jump(wasPlaying?b.start+.03:b.end-.18);if(wasPlaying)start()}
els.prev.addEventListener('click',()=>goBeat(Math.max(0,current-1)));
els.next.addEventListener('click',()=>{if(current===beats.length-1&&advance)advance();else goBeat(Math.min(beats.length-1,current+1));});
els.motion.addEventListener('click',()=>{reduced=!reduced;setMotion();render()});
els.replayEnd.addEventListener('click',()=>{jump(0);start();els.play.focus()});
function transcript(open){els.transcript.hidden=!open;els.transcriptToggle.setAttribute('aria-expanded',String(open));if(open){pause();els.transcript.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})}else els.transcriptToggle.focus()}
els.transcriptToggle.addEventListener('click',()=>transcript(els.transcript.hidden));
els.transcriptClose.addEventListener('click',()=>transcript(false));
beats.forEach((b,i)=>{
 const btn=document.createElement('button');btn.type='button';btn.style.setProperty('--weight',String(b.end-b.start));btn.setAttribute('aria-label','Go to '+b.label);btn.title=b.label;btn.addEventListener('click',()=>goBeat(i));els.chapterButtons.append(btn);
 const a=document.createElement('article'),head=document.createElement('strong'),content=document.createElement('div');head.textContent=fmt(b.start)+' · '+b.label;
 const p=document.createElement('p');p.textContent='Daniel: '+b.thought;content.append(p);
 if(b.quote){const q=document.createElement('p');q.textContent='Maya: '+b.quote;content.append(q)}
 if(b.entries){const ul=document.createElement('ul');for(const v of b.entries){let li=document.createElement('li');li.textContent=v;ul.append(li)}content.append(ul);const foot=document.createElement('p');foot.textContent=b.foot;content.append(foot)}
 a.append(head,content);els.transcriptBody.append(a)
});
const a=document.createElement('article');a.innerHTML='<strong>0:52 · Takeaway</strong><p>Introducing a new AI tool is also an adoption challenge.<br>Successful adoption requires leaders and employees to work together to determine how AI fits into their work and where human judgment remains essential.<br>Where could your team help shape how AI is integrated into their work?</p>';els.transcriptBody.append(a);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()},{signal:sceneAbort.signal});
window.addEventListener('resize',render,{signal:sceneAbort.signal});
setMotion();render();syncPlay();

if(document.fonts)document.fonts.ready.then(()=>{if(!sceneAbort.signal.aborted)render()});

if(autoplay)start();
return ()=>{sceneAbort.abort();pause();};
};
