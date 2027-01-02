/* Apprendii Explore Our Work. Static, local-only interactions. */
(() => {
  'use strict';
  const imgBase = '/assets/explore/';
  const paths = {
    silence: '/demos/elearning/the-silence-in-the-room',
    bottleneck: '/demos/elearning/the-bottleneck',
    beyond: '/demos/elearning/beyond-the-launch',
    six: '/demos/elearning/six-learning-experiences',
    facilitated: '/demos/instructor-led/workshop-in-a-box'
  };
  const demoTitles = {silence:'The Silence in the Room',bottleneck:'The Bottleneck',beyond:'Beyond the Launch',six:'Six Learning Experiences'};
  const samples = {
    deck: paths.facilitated+'/facilitation-deck-sample.pdf',
    guide: paths.facilitated+'/facilitator-guide-sample.pdf',
    workbook: paths.facilitated+'/participant-workbook-sample.pdf',
    observation: paths.facilitated+'/observation-feedback-sample.pdf',
    aid: paths.facilitated+'/attendance-conversation-job-aid.pdf',
    plan: paths.facilitated+'/implementation-plan-sample.pdf'
  };
  const esc = x => String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const demoLink = (id,label,cls='ew-text-link') => `<a class="${esc(cls)} demo-open" href="${paths[id]}" data-demo="${esc(id)}">${esc(label)}</a>`;
  const ordinaryLink = (url,label,cls='ew-text-link',pdf=false) => `<a class="${esc(cls)}" href="${esc(url)}"${pdf?' target="_blank" rel="noopener"':''}>${esc(label)}</a>`;
  const pdfLink = (id,label,cls='ew-text-link') => ordinaryLink(samples[id],label,cls,true);
  const downloadLink = (id,label) => `<a class="ew-text-link" href="${samples[id]}" download>${esc(label)}</a>`;
  const capabilityData = [
    {title:'Leadership Development & Coaching',headline:'Build confidence in the moments that matter.',copy:'Leadership development programs, executive and management coaching, 360-degree feedback, behavioral practice and performance feedback support leaders as they build skills and apply them in the workplace.',tags:['Leadership programs','Executive coaching','360-degree feedback','Behavioral practice'],image:'silence-conversation.webp',alt:'A fictional employee and manager in a workplace conversation',w:820,h:460,links:()=>demoLink('silence','Explore The Silence in the Room')},
    {title:'Digital Learning & Multimedia',headline:'Make learning something people experience.',copy:'Interactive courses, cinematic storytelling, simulations, video, animation and guided practice make concepts concrete through meaningful activity and feedback.',tags:['Custom e-learning','Branching simulations','Cinematic multimedia'],image:'six-experiences-gallery.webp',alt:'Six original illustrations from different workplace learning experiences',w:1200,h:675,links:()=>demoLink('six','Explore Six Learning Experiences')},
    {title:'Facilitated Learning Solutions',headline:'Give facilitators everything they need to bring learning to life.',copy:'We develop coordinated facilitation decks, session guides, participant workbooks, practice activities and follow-up resources for instructor-led and blended delivery.',tags:['Facilitation design','Participant materials','Blended learning'],image:'facilitated-deck-cover.webp',alt:'An original Apprendii attendance and service coverage workshop slide',w:1200,h:675,doc:true,links:()=>ordinaryLink(paths.facilitated,'Explore facilitated-learning samples')},
    {title:'Performance Support',headline:'Make it easier to apply what people have learned.',copy:'Job aids, checklists, application plans and point-of-need guidance help people prepare, perform and reflect on real workplace tasks.',tags:['Job aids','Application planning','Reinforcement'],image:'performance-job-aid.webp',alt:'Attendance conversation job aid with preparation and follow-up guidance',w:850,h:1100,doc:true,links:()=>pdfLink('aid','Open the attendance conversation job aid')+' <a class="ew-text-link" href="#journey" data-show-companion>Explore the Application Companion</a>'},
    {title:'Workflow Design',headline:'Improve how work gets done.',copy:'Discover friction, examine evidence, map handoffs and test options before choosing a response. Align the design of work with the results people need to achieve.',tags:['Workflow discovery','Operational judgment','Performance improvement'],image:'bottleneck-floor.webp',alt:'Fictional returns-center worker examining a product',w:768,h:512,links:()=>demoLink('bottleneck','Explore The Bottleneck')},
    {title:'AI Enablement',headline:'Connect AI capability to everyday work.',copy:'Role-based practice, manager enablement, output judgment and workflow design help people make effective, responsible use of AI where it adds value.',tags:['Human judgment','AI adoption','Workforce enablement'],image:'beyond-memory.webp',alt:'Two fictional colleagues discussing an AI-enabled task',w:1200,h:675,links:()=>demoLink('beyond','Explore Beyond the Launch')}
  ];
  const capTabs=[...document.querySelectorAll('[data-cap]')],capDetail=document.getElementById('cap-detail');
  function setCapability(index,focus=false) {
    const d=capabilityData[index]; if(!d || !capDetail)return;
    capTabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1});
    capDetail.setAttribute('aria-labelledby',`cap-tab-${index}`);
    capDetail.innerHTML=`<div class="cap-visual ${d.doc?'document':''}"><img src="${imgBase+d.image}" alt="${esc(d.alt)}" width="${d.w}" height="${d.h}" decoding="async"></div><div class="cap-content"><p class="ew-kicker">${esc(d.title)}</p><h3>${esc(d.headline)}</h3><p>${esc(d.copy)}</p><div class="cap-badges">${d.tags.map(x=>`<span>${esc(x)}</span>`).join('')}</div>${d.links()}</div>`;
    if(focus)capTabs[index].focus({preventScroll:true});
  }
  capTabs.forEach((tab,i)=>{tab.addEventListener('click',()=>setCapability(i));tab.addEventListener('keydown',e=>{let n=i;if(['ArrowRight','ArrowDown'].includes(e.key))n=(i+1)%capTabs.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))n=(i+capTabs.length-1)%capTabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=capTabs.length-1;else return;e.preventDefault();setCapability(n,true)})});
  const journeyData=[
    {name:'Prepare',title:'Begin with the case.',copy:'A manager at fictional Cedarline Customer Service receives notice of a five-day absence. The participant workbook prepares managers to clarify timing, respond appropriately and plan service coverage.',image:'facilitated-workbook.webp',alt:'Participant workbook case on a five-day absence at Cedarline Customer Service',w:900,h:1164,doc:true,links:()=>pdfLink('workbook','View the case preparation activity','ew-btn dark')+downloadLink('workbook','Download workbook sample')},
    {name:'Learn',title:'Explore the challenge together.',copy:'The facilitated presentation and facilitator guide introduce constructive attendance conversations, fact-based questions, practical service continuity and when to seek HR guidance.',image:'facilitated-deck-cover.webp',alt:'Managing Attendance and Maintaining Service Coverage workshop presentation',w:1200,h:675,doc:true,links:()=>pdfLink('deck','View selected slides','ew-btn dark')+pdfLink('guide','Facilitator guide')},
    {name:'Practice',title:'Rehearse the conversation.',copy:'Using the workbook’s case, partners prepare an opening, listen and agree on practical next steps. Structured role-play makes the attendance conversation and service coverage decisions concrete.',image:'facilitated-deck-practice.webp',alt:'Original workshop slides guiding conversational practice',w:1200,h:675,doc:true,links:()=>pdfLink('workbook','Open participant practice case','ew-btn dark')+pdfLink('deck','View practice slide')},
    {name:'Receive feedback',title:'Turn observations into coaching.',copy:'Peers observe specific behaviors during practice and give useful feedback on the conversation, the manager’s questions and the plan for coverage. The observation form makes the next improvement explicit.',image:'facilitated-observation.webp',alt:'Behavioral observation and feedback sample with blank observation areas',w:900,h:1164,doc:true,links:()=>pdfLink('observation','Open observation and feedback form','ew-btn dark')+downloadLink('observation','Download PDF')},
    {name:'Apply',title:'Take practical support back to work.',copy:'Use the attendance conversation job aid to prepare, plan coverage and follow up. The workplace implementation plan helps managers select one next action and think through its application.',image:'performance-job-aid.webp',alt:'Practical attendance conversation reference guide',w:850,h:1100,doc:true,links:()=>pdfLink('aid','Open the job aid','ew-btn dark')+pdfLink('plan','Workplace implementation plan')+downloadLink('aid','Download job aid')},
    {name:'Reinforce',title:'Turn learning into action.',copy:'Try the simulated Application Companion: guided digital coaching, a practical next step, criteria for success and an illustrative reflection. This technology-enabled extension shows how reinforcement could support the same attendance workshop.',image:'facilitated-implementation.webp',alt:'Fictional workplace implementation-plan sample with blank response spaces',w:900,h:1164,doc:true,links:()=>'<button type="button" id="reinforce-open" class="ew-btn dark" aria-haspopup="dialog">Try the Application Companion</button>'+pdfLink('plan','View the implementation plan'),companion:true}
  ];
  const stageButtons=[...document.querySelectorAll('[data-stage]')],detail=document.getElementById('journey-detail'),host=document.getElementById('journey-detail-host'),progress=document.querySelector('.orbit-progress'),mobile=window.matchMedia('(max-width: 700px)');
  const companionDialog=document.getElementById('companion-dialog'),companionTarget=document.getElementById('reinforcement-preview'),companionClose=document.getElementById('companion-close');
  let selected=0,companion=null,companionTrigger=null,companionScrollY=0;
  function placeDetail() {
    if(!detail)return;
    if(mobile.matches)stageButtons[selected]?.after(detail);else if(detail.parentNode!==host)host?.append(detail);
  }
  function closeCompanion(){if(companion){companion.unmount();companion=null}}
  function openCompanion(trigger){
    if(!companionDialog||!window.ApprendiiCompanion)return;
    companionTrigger=trigger;companionScrollY=window.scrollY;closeCompanion();companion=window.ApprendiiCompanion.mount(companionTarget);
    if(!companionDialog.open)companionDialog.showModal();
    document.documentElement.classList.add('ew-dialog-open');companionClose.focus({preventScroll:true});
  }
  companionClose?.addEventListener('click',()=>companionDialog.close());
  companionDialog?.addEventListener('close',()=>{closeCompanion();document.documentElement.classList.remove('ew-dialog-open');if(companionTrigger?.isConnected)companionTrigger.focus({preventScroll:true});window.scrollTo({top:companionScrollY,behavior:'instant'});companionTrigger=null});
  function setStage(index,{preserve=false}={}) {
    const d=journeyData[index]; if(!d || !detail)return;
    const btn=stageButtons[index],before=btn?.getBoundingClientRect().top;selected=index;
    stageButtons.forEach((n,i)=>n.setAttribute('aria-pressed',String(i===index)));
    if(progress)progress.style.strokeDashoffset=String(1000-((index+1)/6)*930);
    detail.innerHTML=`<div class="journey-preview ${d.doc?'document':''}"><img src="${imgBase+d.image}" alt="${esc(d.alt)}" width="${d.w}" height="${d.h}" decoding="async"><span>ORIGINAL APPRENDII WORK SAMPLE</span></div><div class="journey-detail-copy"><div class="journey-step-label">${String(index+1).padStart(2,'0')} / ${esc(d.name.toUpperCase())}</div><h3>${esc(d.title)}</h3><p>${esc(d.copy)}</p><div class="journey-links">${d.links()}</div></div>`;
    placeDetail();
    // Keep the selected stage in its original viewport position. No scroll-to-panel jumps.
    if(preserve&&mobile.matches&&btn&&Number.isFinite(before)){const delta=btn.getBoundingClientRect().top-before;if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});}
    const open=document.getElementById('reinforce-open');if(open)open.addEventListener('click',()=>openCompanion(open));
  }
  stageButtons.forEach((b,i)=>b.addEventListener('click',()=>setStage(i,{preserve:true})));
  if(mobile.addEventListener)mobile.addEventListener('change',placeDetail);else mobile.addListener(placeDetail);
  placeDetail();
  document.addEventListener('click',e=>{const link=e.target.closest('[data-show-companion]');if(!link)return;e.preventDefault();setStage(5);openCompanion(link)});
  // Only one full learning experience at a time. Desktop uses roomy on-demand same-origin frame;
  // mobile and browsers without dialog support open a standalone tab.
  const dlg=document.getElementById('demo-dialog'),title=document.getElementById('demo-heading'),frameHost=document.getElementById('demo-frame-host'),standalone=document.getElementById('demo-standalone'),fsBtn=document.getElementById('demo-fullscreen'),closeBtn=document.getElementById('demo-close');
  let trigger=null;
  function useDialog(){return innerWidth>=760 && dlg && typeof dlg.showModal==='function'}
  function launchDemo(link,id,event){if(!paths[id]||!demoTitles[id])return;if(!useDialog()){link.setAttribute('target','_blank');link.setAttribute('rel','noopener');return;}event.preventDefault();trigger=link;frameHost.replaceChildren();title.textContent=demoTitles[id];standalone.href=paths[id];const frame=document.createElement('iframe');frame.title=`${demoTitles[id]} interactive fictional demonstration`;frame.src=paths[id];frame.setAttribute('allowfullscreen','');frame.setAttribute('allow','fullscreen');const loader=document.createElement('div');loader.className='demo-loading';loader.setAttribute('role','status');loader.innerHTML='<img src="/assets/images/apprendii-logo-white.png" alt="" width="52" height="52"><div class="demo-loader-ring" aria-hidden="true"></div><strong>Preparing your experience</strong><span>APPRENDII / LEARNING EXPERIENCE STUDIO</span>';frameHost.append(loader,frame);frame.addEventListener('load',()=>{loader.remove()},{once:true});if(!dlg.open)dlg.showModal();document.documentElement.classList.add('ew-dialog-open');closeBtn.focus();fsBtn.hidden=!document.fullscreenEnabled;}
  document.addEventListener('click',e=>{const link=e.target.closest('a.demo-open[data-demo]');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;launchDemo(link,link.dataset.demo,e)});
  closeBtn?.addEventListener('click',()=>dlg.close());
  dlg?.addEventListener('close',()=>{if(document.fullscreenElement===dlg)document.exitFullscreen().catch(()=>{});frameHost.replaceChildren();document.documentElement.classList.remove('ew-dialog-open');if(trigger?.isConnected)trigger.focus({preventScroll:true});trigger=null;});
  fsBtn?.addEventListener('click',async()=>{try{if(document.fullscreenElement===dlg)await document.exitFullscreen();else await dlg.requestFullscreen();}catch(e){standalone.focus();}});
  document.addEventListener('fullscreenchange',()=>{if(fsBtn)fsBtn.textContent=document.fullscreenElement===dlg?'Exit full screen':'Full screen';});
  // Stop decorative continuous contour motion when the hero is offscreen.
  const hero=document.querySelector('.ew-hero');if(hero && 'IntersectionObserver' in window){const o=new IntersectionObserver(entries=>entries.forEach(e=>{const contours=e.target.querySelector('.ew-contours svg');if(contours)contours.style.animationPlayState=e.isIntersecting?'running':'paused'}));o.observe(hero);}
})();
