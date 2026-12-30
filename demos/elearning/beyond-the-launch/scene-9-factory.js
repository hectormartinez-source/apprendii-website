window.motionScene9=function(){
// Original formative assessment based on the eight approved narrative scenes.
const assessmentChoices = [
 {id:'remind',title:'Reinforce usage targets',detail:'Send more reminders to increase assistant use.',correct:false,evidence:'Scene 3',feedback:'Daniel considered reminders, but realized they would not explain the barriers.'},
 {id:'listen',title:'Listen before deciding',detail:'Ask employees how the assistant fits into their actual work.',correct:true,evidence:'Scene 4',feedback:'Daniel asked Maya about real calls rather than assuming he knew why adoption was low.'},
 {id:'guide',title:'Design the workflow together',detail:'Agree when AI helps and when people must verify or decide.',correct:true,evidence:'Scene 5',feedback:'Daniel and the team created a decision guide that kept verification and judgment with people.'},
 {id:'default',title:'Make the assistant the default',detail:'Use it first on every call because its answers tested accurately.',correct:false,evidence:'Scenes 2–4',feedback:'Accurate general guidance could not replace checking a customer’s actual account.'},
 {id:'pilot',title:'Test the approach in real work',detail:'Try the guide on calls and share examples with the team.',correct:true,evidence:'Scene 6',feedback:'Maya tested the guide on real calls and shared what she learned with Daniel.'},
 {id:'measure',title:'Measure more than adoption',detail:'Review work quality and employee feedback, not just usage.',correct:true,evidence:'Scene 7',feedback:'Daniel considered all three sources of evidence and planned further review.'}
];
function evaluateAssessment(selected){
 const chosen=new Set(selected);const rows=assessmentChoices.map(c=>({...c,selected:chosen.has(c.id),result:c.correct?(chosen.has(c.id)?'identified':'missed'):(chosen.has(c.id)?'reconsider':'excluded')}));
 return {rows,identified:rows.filter(r=>r.result==='identified').length,total:rows.filter(r=>r.correct).length,reconsider:rows.filter(r=>r.result==='reconsider').length,perfect:rows.every(r=>r.result==='identified'||r.result==='excluded')};
}
const assessmentRoot=document.querySelector('.assessment-experience');
const form=assessmentRoot.querySelector('#assessmentForm');
const choices=assessmentRoot.querySelector('#assessmentChoices');
const check=assessmentRoot.querySelector('#assessmentCheck');
const count=assessmentRoot.querySelector('#assessmentCount');
const feedback=assessmentRoot.querySelector('#assessmentFeedback');
const feedbackGrid=assessmentRoot.querySelector('#assessmentFeedbackGrid');
const feedbackHeading=assessmentRoot.querySelector('#assessmentFeedbackHeading');
const feedbackSummary=assessmentRoot.querySelector('#assessmentFeedbackSummary');
const retry=assessmentRoot.querySelector('#assessmentRetry');
const title=assessmentRoot.querySelector('#assessmentQuestion');
const summary=assessmentRoot.querySelector('#assessmentLive');
const labels={identified:'Identified',missed:'Worth including',reconsider:'Reconsider',excluded:'Correctly left out'};
function make(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function selected(){return [...choices.querySelectorAll('input:checked')].map(i=>i.value);}
function update(){const n=selected().length;count.textContent=n===0?'No selections yet':n+' selected';check.disabled=n===0;}
for(const c of assessmentChoices){
 const card=make('label','assessment-choice');
 const input=make('input');input.type='checkbox';input.name='practice';input.value=c.id;
 const visual=make('span','assessment-checkmark');visual.setAttribute('aria-hidden','true');
 const copy=make('span','assessment-choice-copy');
 copy.append(make('strong','',c.title),make('span','',c.detail));
 card.append(input,visual,copy);choices.append(card);
}
form.addEventListener('change',update);
form.addEventListener('submit',e=>{
 e.preventDefault();if(!selected().length)return;
 const result=evaluateAssessment(selected());feedbackGrid.replaceChildren();
 feedbackHeading.textContent=result.perfect?'You recognized the leadership practices.':'Let’s look at what Daniel actually did.';
 feedbackSummary.textContent=result.identified+' of '+result.total+' effective practices identified'+(result.reconsider?' · '+result.reconsider+' '+(result.reconsider===1?'selection':'selections')+' to reconsider':'')+'.';
 for(const row of result.rows){
  const card=make('article','assessment-feedback-card '+row.result);
  const meta=make('div','assessment-feedback-meta');meta.append(make('span','',labels[row.result]),make('span','assessment-evidence',row.evidence));
  card.append(meta,make('h3','',row.title),make('p','',row.feedback));feedbackGrid.append(card);
 }
 form.hidden=true;feedback.hidden=false;assessmentRoot.dataset.assessmentState='feedback';
 summary.textContent=feedbackHeading.textContent+' '+feedbackSummary.textContent;
 feedbackHeading.focus({preventScroll:true});
});
retry.addEventListener('click',()=>{
 form.reset();update();feedback.hidden=true;form.hidden=false;assessmentRoot.dataset.assessmentState='question';
 summary.textContent='Assessment reset. Select the practices Daniel demonstrated.';
 title.focus({preventScroll:true});
});
update();

return ()=>{};
};
