import {rooms,evidence,diagnoses,interventions,adaptations} from './scenario.js';
export const START=Object.freeze({intake:0,review:150});
export const baseline={intakeCap:110,reviewCap:100,repeatPct:25,extra:0};
export const newState=()=>({version:1,screen:'welcome',reflectionComplete:false,room:'office',visits:[],examined:[],pinned:[],questions:[],diagnosis:null,support:[],intervention:null,adaptation:null,week1:null,week2:null,actions:[]});
const unique=(list,id)=>list.includes(id)?list:[...list,id];
function log(s,type,id){return {...s,actions:[...s.actions,{type,id}]}}
export function visit(s,id){if(!rooms.some(r=>r.id===id))return s;return log({...s,room:id,visits:unique(s.visits,id)},'visit',id)}
export function examine(s,id){if(!evidence[id]||!rooms.find(r=>r.id===s.room)?.evidence.includes(id))return s;let q=evidence[id].type==='Interview'?unique(s.questions,id):s.questions;return log({...s,examined:unique(s.examined,id),questions:q},'examine',id)}
export function pin(s,id){if(!s.examined.includes(id))return s;return {...s,pinned:s.pinned.includes(id)?s.pinned.filter(x=>x!==id):[...s.pinned,id]}}
export function chooseDiagnosis(s,id,support){if(!diagnoses.some(d=>d.id===id))return s;return log({...s,diagnosis:id,support:[...new Set(support)].filter(x=>s.examined.includes(x)).slice(0,3)},'diagnosis',id)}
export function maxClosures(available,capacity,pct){
 if(![available,capacity,pct].every(Number.isInteger)||available<0||capacity<0||pct<0||pct>100)throw Error('Invalid model inputs');
 let n=Math.min(available,capacity);while(n+Math.floor(n*pct/100)>capacity)n--;return n;
}
export function simulate(start,config,arrivals=90,days=5){
 if(![start.intake,start.review,config.intakeCap,config.reviewCap,config.repeatPct,config.extra,arrivals,days].every(Number.isInteger)||start.intake<0||start.review<0||config.intakeCap<0||config.reviewCap<0||config.repeatPct<0||config.repeatPct>100||config.extra<0||config.extra>config.reviewCap||arrivals<0||days<1||days>60)throw Error('Invalid scenario parameters');
 let intake=start.intake,review=start.review,records=[];
 for(let day=1;day<=days;day++){intake+=arrivals;const admitted=Math.min(intake,config.intakeCap);intake-=admitted;review+=admitted;
 const closed=maxClosures(review,config.reviewCap,config.repeatPct),repeat=Math.floor(closed*config.repeatPct/100),actions=closed+repeat;
 review-=closed;records.push({day,arrivals,admitted,closed,repeat,actions,intake,review,overtime:Math.max(0,actions-(config.reviewCap-config.extra))});}
 const sum=k=>records.reduce((a,b)=>a+b[k],0);
 return {start:{...start},config:{...config},arrivals:sum('arrivals'),admitted:sum('admitted'),closed:sum('closed'),repeat:sum('repeat'),actions:sum('actions'),overtime:sum('overtime'),end:{intake,review},records};
}
export function commitIntervention(s,id){const i=interventions.find(x=>x.id===id);if(!s.diagnosis||!i||s.intervention)return s;return log({...s,intervention:id,week1:simulate(START,i.config)},'intervention',id)}
export function adaptConfig(i,id){const prev=interventions.find(x=>x.id===i)?.config;if(!prev)throw Error('Missing intervention');if(id==='validate')return {intakeCap:95,reviewCap:100,repeatPct:10,extra:0};if(id==='borrow')return {intakeCap:85,reviewCap:115,repeatPct:prev.repeatPct,extra:0};if(id==='hold')return i==='pilot'?{...prev}:{...prev,reviewCap:100,extra:0};throw Error('Missing adaptation')}
export function commitAdaptation(s,id){if(!s.week1||s.adaptation||!adaptations.some(x=>x.id===id))return s;return log({...s,adaptation:id,week2:simulate(s.week1.end,adaptConfig(s.intervention,id),95)},'adaptation',id)}
// Evidence judgments describe what a source establishes, not a competence score.
const evidenceMeaning={
 memo:['Leadership reports 150 unresolved returns and urgency.','The suggestions about staffing and training are not proof of a cause.',{}],
 authority:['The manager has limited authority and must preserve quality checks.','Permissions do not establish what caused delays.',{}],
 maya:['Maya describes incomplete online requests being passed on and observes higher workload.','One team’s observations do not establish how common the problem is or what caused the rise in volume.',{handoff:'suggests',demand:'suggests'}],
 diego:['Diego explains why he interrupts checks to obtain missing information and acknowledges errors.','His experience does not establish rates or a team-wide skills problem.',{handoff:'suggests',staff:'suggests',capacity:'suggests',demand:'suggests'}],
 shiftlog:['All 500 available checks were used: 400 completed cases and 100 repeat checks.','The log establishes the use of capacity, not which repeat reasons were most common.',{handoff:'context',staff:'context',demand:'context',capacity:'supports'}],
 priya:['Both complete and incomplete requests can leave customers waiting.','Three examples cannot establish the frequency or primary cause.',{handoff:'suggests',capacity:'suggests'}],
 case1:['A missing photo led to two checks before approval.','One case cannot establish recurrence; reasons for customer follow-ups are unknown.',{handoff:'suggests'}],
 case2:['A complete return required a repeat check because of an internal data-entry error.','One error cannot establish a widespread skills gap.',{staff:'suggests'}],
 case3:['A complete request waited and was completed with just one check.','One delayed request cannot establish whether demand or available time caused the queue.',{capacity:'suggests',demand:'suggests'}],
 flow:['The process map shows how missing information can create a repeat check at verification.','It does not establish how often this occurs.',{handoff:'context',capacity:'context'}],
 trend:['New returns rose from 390 to 450, repeats from 39 to 100, and the available 500 checks did not change.','The comparison establishes patterns, not causation or historical intake-method volumes.',{handoff:'context',demand:'supports',staff:'context',capacity:'supports'}],
 cohort:['Among 400 completed cases, missing information accounted for 60 of 100 repeats; 64/160 online versus 36/240 staff-assisted.','The comparison is observational and covers completed cases only; internal correction/other includes several possible causes.',{handoff:'supports',staff:'supports'}]
};
export function citedEvidence(s){
 return s.support.filter(id=>evidence[id]).map(id=>{let [establishes,limit,links]=evidenceMeaning[id];const relevance=links[s.diagnosis]||'unrelated';return {id,title:evidence[id].title,establishes,limit,relevance,label:relevance==='supports'?'Direct pattern evidence':relevance==='context'?'Relevant supporting context':relevance==='suggests'?'Illustrative clue':'Does not directly support this diagnosis'}});
}
export function evaluate(s){
 const citations=citedEvidence(s),ids=new Set(citations.map(c=>c.id)),cohort=ids.has('cohort'),flow=ids.has('flow')||ids.has('shiftlog'),trend=ids.has('trend'),direct=citations.filter(c=>c.relevance==='supports'),relevant=citations.filter(c=>c.relevance!=='unrelated');
 let reasoning;
 if(s.diagnosis==='handoff'){
  if(cohort&&(flow||trend))reasoning='Well-supported working diagnosis. You connected the recurring reasons for repeat checks to the workflow or capacity records. The completed-case report still needs validation against open cases during a pilot.';
  else if(cohort)reasoning='Plausible and data-supported, but incomplete. Connect the reported repeat reasons to inspection time and workload to establish the operational consequence.';
  else reasoning='You identified a plausible primary cause, but your cited sources do not establish its recurrence. Look at the combined results across many completed cases before making a causal claim.';
 }else if(s.diagnosis==='demand'){
  reasoning=(ids.has('trend')?'You correctly cited the increase from 390 to 450 new returns. ':'Higher incoming volume is a genuine contributing factor. ')+(ids.has('shiftlog')?'The full shift log also shows that all available effort was used. ':'')+'However, available inspection time did not decline and repeat work rose. Higher demand alone does not account for the lost productive capacity.';
 }else if(s.diagnosis==='staff'){
  reasoning=(ids.has('case2')?'You cited a documented staff error. ':'Some internal corrections are real. ')+(cohort?'The report includes 40 internal correction or other repeat checks, compared with 60 for missing information. ':'A case example cannot establish the frequency of errors. ')+'Training may help a secondary problem, but the evidence does not establish a widespread skills deficiency.';
 }else{
  reasoning=(ids.has('shiftlog')?'Your shift log establishes that the available 500 checks were all used. ':'Inspection is the immediate stage where work is waiting. ')+(trend?'The available inspection capacity remained constant even as demand and repeat work rose. ':'')+'This is a defensible description of the immediate constraint, but why is the available time insufficient? Investigate repeat work before adding permanent resources.';
 }
 if(!citations.length)reasoning+=' You committed without citing examined evidence.';
 else if(!relevant.length)reasoning+=' None of your cited sources directly supports the explanation.';
 else if(!direct.length)reasoning+=' Your selected items offer useful context or clues, but no direct recurring pattern for this diagnosis.';
 else if(relevant.length<citations.length)reasoning+=' Some of your cited items establish context or authority rather than supporting this explanation.';
 const response=s.intervention==='pilot'?'A short test involving both teams investigates incomplete requests directly. Time spent agreeing on and testing the new process limits early gains.':s.intervention==='overtime'?'Temporary overtime may stabilize the queue, but requires extra labor and leaves the repeat-work problem unchanged. A smaller backlog does not prove staffing caused the problem.':'Refresher training addresses a possible source of staff errors, but removes inspection time and does not directly address missing information.';
 const alignment=(s.diagnosis==='handoff'&&s.intervention==='pilot')?'Your action directly tests your working diagnosis.':(s.diagnosis==='staff'&&s.intervention==='training')?'Your action addresses your diagnosis, but the evidence for a widespread skills gap is limited.':(['capacity','demand'].includes(s.diagnosis)&&s.intervention==='overtime')?'Your action addresses the immediate workload-capacity gap; it does not establish the underlying cause.':'Your chosen action does not directly test your stated diagnosis. Consider whether it was intended to stabilize the operation or test a secondary explanation.';
 let adjustment=s.adaptation==='validate'?'Agreeing on the required handoff information and reviewing the process daily is a shared, reversible approach. The modeled change is not proof of a real-world effect.':s.adaptation==='borrow'?'Borrowing qualified help can relieve inspection, but intake admits fewer cases. Consider both queues and the temporary nature of the loan.':'Keeping the approach avoids new disruption, but the higher workload and any expiring overtime require a clear review trigger.';
 const w=s.week2;
 if(w){const a=w.arrivals/w.records.length,b=w.closed/w.records.length;adjustment+=' Week 2 received '+a+' returns per day and completed '+b+'. '+(b<a?'The total backlog grew this week.':b>a?'The total backlog shrank this week.':'The overall backlog stayed the same this week.')+(w.end.intake?' At week-end, '+w.end.intake+' cases were waiting at intake.':' No cases were waiting at intake at week-end.');}
 return {reasoning,response:response+' '+alignment,adjustment,coverage:s.visits.length===4?'You visited all four investigation areas.':'You visited '+s.visits.length+' of four investigation areas; other perspectives may have changed your interpretation.',missing:['cohort','trend','shiftlog','flow'].filter(id=>!s.examined.includes(id)).map(id=>evidence[id].title),examined:s.examined.length,interviews:s.questions.length,support:citations.map(c=>c.title),citations};
}
export function operationalSummary(w,prev){
 const end=w.end.intake+w.end.review,start=w.start.intake+w.start.review;
 const comparison=(a,b,noun,less,more)=>a===b? noun+' stayed the same':a<b?noun+' '+less:noun+' '+more;
 return comparison(w.closed,prev.closed,'Customer cases completed','decreased','increased')+' and '+comparison(w.repeat,prev.repeat,'repeat checks','decreased','increased')+'. '+(end>start?'Unresolved returns increased this week.':end<start?'Total unresolved returns decreased.':'Total unresolved returns stayed the same.')+(w.end.intake?' '+w.end.intake+' were waiting at intake.':'');
}
export function expertPaths(){
 return interventions.map(i=>{const week1=simulate(START,i.config);return {id:i.id,week1,adjustments:adaptations.map(a=>({id:a.id,week2:simulate(week1.end,adaptConfig(i.id,a.id),95)}))}});
}
export function human(s,which){
 const w=which===1?s.week1:s.week2,id=which===1?s.intervention:s.adaptation,total=w.end.intake+w.end.review,change=total-w.start.intake-w.start.review;
 let person,quote,context;
 if(which===1&&id==='pilot'){person='maya';quote='“We’re seeing fewer requests come back for missing information. Checking the records before we send them takes time, though. Let’s agree on what we’ll measure so we know whether the new process is helping.”';context='Both teams tested a handoff change without removing quality checks.';}
 if(which===1&&id==='overtime'){person='diego';quote='“The extra shifts helped us finish more cases. But I’m still reopening requests for missing information. The overtime authorization ends Friday. We need a plan for next week.”';context='Temporary extra labor reduced the backlog, but the repeat-check problem remains.';}
 if(which===1&&id==='training'){person='diego';quote='“Practicing how we record model numbers helped with some corrections. We lost inspection time while people were in training, and we’re still asking customers for missing photos.”';context='The training targets one possible source of errors, but reduces the available inspection time.';}
 if(which===2&&id==='validate'){person='maya';quote='“We’ve agreed on the information we need before sending returns to inspection, and we’ll review our progress every day. If returns start piling up on my team’s side, let’s adjust the process together. We don’t want to solve one team’s problem by creating another.”';context='The teams have shared responsibility and a daily review. The fictional numbers still show a capacity gap.';}
 if(which===2&&id==='borrow'){person='priya';const difference=w.closed-s.week1.closed;quote=difference<0?'“There are fewer cases waiting in inspection, but we actually completed fewer than last week. Fewer requests are reaching inspection, and now customers are waiting for their cases to be opened. Let’s look at both queues.”':difference===0?'“Inspection completed the same number as last week, but more customers are waiting for their requests to be opened. We need to look at both queues.”':'“Inspection completed more cases this week, but now customers are waiting for their requests to be opened. We need to look at both queues, not just the inspection report.”';context='Moving a qualified employee reduced intake capacity. A smaller inspection queue alone does not establish faster inspection.';}
 if(which===2&&id==='hold'){person='priya';quote='“I can explain the plan, but people are still waiting. When will we revisit it if the backlog keeps growing?”';context='The team faces higher demand and its existing limits.';}
 return {person,quote,context,change,total};
}
