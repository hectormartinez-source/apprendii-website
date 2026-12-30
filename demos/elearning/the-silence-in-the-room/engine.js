import {story} from './story.js';
export const MAX_LENGTH=480;
export const initialState=()=>({history:[],evidence:[],openness:0,disclosed:0,commitment:false,flags:{},outcome:null});
const patterns={
 observe:/\b(noticed|observed|seen|heard|lately|past (few|couple)|quieter|quiet lately|less (often|involved)|haven.t heard|not speaking|haven.t spoken|participation|contribut(e|ing|ion))\b/i,
 invite:/\b(how are you|how (have|has|do|did|is|does)|what (has|is|are|do|did|would|might|happened|s going)|tell me|share|help me understand|can we talk|would you|anything|your perspective|your thoughts|check in|what.s on your mind|what's going on|is everything|could you|are you okay)\b|\?/i,
 acknowledge:/\b(understand|hear you|sounds (like|frustrating|difficult)|that (must|sounds|seems)|i hear|thank you|thanks for|appreciate|frustrat(ed|ing|ion)|valid|makes sense|i can see|you.re right|you deserve|i believe you|that.s fair|it is fair|not easy|feel heard)\b/i,
 explore:/\b(example|more about|when|what happened|what changed|what else|how did|how has|how does|what would help|what would make|which|impact|workload|cases|ideas|meeting|credit|what do you need|what matters)\b/i,
 own:/\b(i (missed|should have|could have|may have|might have|didn.t|did not|cut|interrupted|rushed|moved|overlooked|was wrong|am sorry|apologize|owe)|my (part|fault|role|mistake|approach)|i take responsibility|sorry|apolog|we (missed|rushed|dismissed|overlooked))\b/i,
 follow:/\b(follow[ -]?up|check[ -]?in|check back|next (week|meeting|tuesday|monday|friday)|tomorrow|on (monday|tuesday|wednesday|thursday|friday)|by (monday|tuesday|wednesday|thursday|friday|next)|let.s (agree|meet|revisit|schedule|try)|i.ll (review|look|bring|raise|make|set|talk|check|ask|address)|i will (review|look|bring|raise|make|set|talk|check|ask|address)|put (it|this) on|set a time|schedule|commit|action plan)\b/i,
 dismiss:/\b(stop (complaining|being)|get over|suck it up|not a big deal|your problem|too sensitive|just (do your job|move on|speak up|get over|be positive)|everyone (has to|is busy|deals)|you need to (speak|participate|try harder|get)|attitude|lazy|negative attitude|unprofessional|nothing to complain|not my|no time|complaining|your fault|you should have|just a misunderstanding|you.re overreacting|don.t take it personally)\b/i,
 defend:/\b(but (we|i|you)|i (had to|have to)|targets|deadline|we are all|can.t change|not (my|our) fault|we don.t have|i was just)\b/i
};
export function inspect(input){const t=String(input??'').trim().slice(0,MAX_LENGTH);return {text:t,valid:/[\p{L}\p{N}]/u.test(t),signals:Object.fromEntries(Object.entries(patterns).map(([key,re])=>[key,re.test(t)]))};}
export function validateReply(reply){return !!(reply&&typeof reply.dialogue==='string'&&reply.dialogue.length<=900&&['guarded','open','concerned','hopeful','neutral'].includes(reply.expression)&&typeof reply.state==='object'&&reply.state&&Number.isInteger(reply.state.disclosed)&&reply.state.disclosed>=0&&reply.state.disclosed<=3&&typeof reply.state.commitment==='boolean');}
export function step(previous,input){
 const s=structuredClone(previous||initialState()), i=s.history.length; if(i>=3)throw Error('Conversation is complete. Replay to begin again.');
 const {text,valid,signals:f}=inspect(input);if(!valid)throw Error('Please enter a short response in your own words.');
 const positive=(f.observe?1:0)+(f.invite?1:0)+(f.acknowledge?2:0)+(f.explore?1:0)+(f.own?2:0);const negative=(f.dismiss?4:0)+(f.defend?1:0);
 let delta=Math.max(-3,Math.min(3,positive-negative));if(!positive&&!negative)delta=-1;if(f.dismiss)delta=Math.min(delta,-2);s.openness=Math.max(-4,Math.min(5,s.openness+delta));
 const ev=Object.keys(f).filter(k=>f[k]);s.evidence.push({entry:i+1,signals:ev});for(const k of ev)s.flags[k]=true;
 let dialogue,expression='guarded';
 if(i===0){
  if(f.dismiss){dialogue='I’m doing my work. I know I’ve been quiet, but I don’t think this is a question of my attitude. I’m not sure what else you want me to say.';expression='concerned';}
  else if(f.observe||f.invite){dialogue='Honestly? I have been quieter. A couple of times I brought up repeated service failures, and we moved on. Then someone else brought up the same idea and it got attention. After a while I started wondering whether it was worth speaking up.';expression='guarded';s.disclosed=1;}
  else {dialogue='I’m not entirely sure how to answer that. I’ve been keeping up with the work. Some things in the meetings have been difficult lately, but I didn’t want to make it a bigger issue.';expression='guarded';}
 }else if(i===1){
  if(f.dismiss){dialogue='That’s exactly why I’ve been keeping quiet. I’m still handling the complicated cases and I don’t want this to turn into a conversation about whether I’m a good team member.';expression='concerned';}
  else if(f.acknowledge||f.own||f.explore||f.invite){
   if(s.disclosed===0){dialogue='Well, when I’ve raised recurring issues in the huddle, we’ve moved along without really discussing them. Then other people’s suggestions get time. I know the schedule is tight, but it has started to feel as if my perspective doesn’t matter.';s.disclosed=1;expression='guarded';}
   else {dialogue=(f.own?'I appreciate you saying that. ':'Thank you for asking. ')+'It isn’t just about whose idea it was. I take the difficult cases, and now the board makes it look like I’m slower than everyone else. When I try to explain what’s underneath, we’re already onto the next metric. I still care about helping the team get better.';s.disclosed=2;expression=s.openness>=2?'open':'guarded';}
  }else{dialogue='Maybe. I know everyone has pressures. I guess I’m still not sure whether this conversation is about the situation or about me being quieter.';expression='concerned';}
 }else{
  // A concrete follow-up only matters if the manager has given space to be heard.
  s.commitment=f.follow&&!f.dismiss&&/\b(next|tomorrow|today|by|schedule|check[ -]?in|follow[ -]?up|review|revisit|bring|raise|discuss|set a time|talk|meet)\b/i.test(text);
  if(f.dismiss){dialogue='Okay. I’ll get back to my cases. I hope we can have a different conversation about this another time.';expression='concerned';}
  else if(s.commitment&&s.openness>=2){dialogue='That sounds like a reasonable start. I’d like us to come back to it and make sure we actually do something about the repeat issues. I’m willing to give it a try.';expression='hopeful';}
  else if(s.commitment){dialogue='I can agree to that. I’m not sure yet what will change, but I’d be open to revisiting it if there’s room to talk honestly.';expression='guarded';}
  else if(f.acknowledge||f.own||s.openness>=2){dialogue='I appreciate that you took the time to ask. I still don’t know what happens after this, though. I suppose we’ll see how the next meeting goes.';expression='open';}
  else{dialogue='All right. Thanks for taking the time. I have a few cases to finish, so I’ll head back.';expression='guarded';}
  s.outcome=s.openness>=2&&s.commitment?'progress':s.openness>=0||s.commitment?'unresolved':'withdrawal';
 }
 const reply={dialogue,expression,state:{disclosed:s.disclosed,commitment:s.commitment,outcome:s.outcome}};if(!validateReply(reply))throw Error('Unable to validate the conversation response.');
 s.history.push({entry:i+1,learner:text,dialogue,expression});return {state:s,reply};
}
const excerpts=(t)=>t.length>132?t.slice(0,129)+'…':t;
const alternatives={observe:'“I noticed we haven’t heard your perspective as often in the last few huddles. How have things been for you?”',invite:'“I’d like to understand what you’ve been experiencing. Is there anything you wish I knew?”',acknowledge:'“It sounds frustrating to raise an issue and not see it addressed. Thank you for telling me.”',explore:'“Can you walk me through an example of when that happened, and what it meant for your work?”',own:'“I remember moving that discussion along. I may have contributed to this, and I’m sorry I missed it.”',follow:'“Let’s revisit the case mix and your idea on Tuesday. I’ll bring it back to the huddle, and we can check in next week.”'};
export function debrief(s){if(!s||s.history.length!==3)throw Error('Complete all three exchanges first.');
 const strengths=[],improve=[];
 for(const c of story.criteria){const records=s.evidence.filter(x=>x.signals.includes(c.key));const ev=records.find(x=>!x.signals.includes('dismiss'));
  if(ev)strengths.push({label:c.label,entry:ev.entry,quote:excerpts(s.history[ev.entry-1].learner)});else improve.push({label:c.label,suggestion:alternatives[c.key]});}
 // Only a commitment actually made in the closing turns establishes follow-through.
 if(!s.commitment&&!improve.some(x=>x.label.includes('follow-through')))improve.push({label:'Make the closing commitment explicit',suggestion:alternatives.follow});
 const opening=s.evidence[0].signals, later=s.evidence.slice(1).flatMap(x=>x.signals);let recovery=opening.includes('dismiss')&&(later.includes('acknowledge')||later.includes('own'))?'You shifted after a difficult opening. Owning or acknowledging a misstep can reopen a conversation, even when trust has not fully recovered.':s.evidence.slice(1).some(x=>x.signals.includes('dismiss'))?(opening.includes('dismiss')?'Dismissive wording persisted across the conversation. Consider replacing judgments with observations, then inviting Elena to explain her experience.':'A later dismissive statement may undermine the room created earlier. People remember the whole conversation, not only its opening.'):null;
 return {strengths,improve,recovery,outcome:s.outcome,summary:s.outcome==='progress'?'You created a plausible opening for trust and action. The next test is what you actually do.':s.outcome==='unresolved'?'There was some room for discussion, but the situation is not resolved. Elena still needs evidence that speaking up matters.':'Elena remained guarded. You can return to the conversation with a different approach; avoid treating withdrawal as the person’s problem.'};
}
