// Version 1.1.1: coherent whole-illustration staging. One actual image per
// stage, no separately composited actors, objects, desks or moving light.
import {story} from './story.js';
const A='art/';
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
const shot=(label,asset,look,from,to)=>({label,asset:A+asset+'.webp',look,from,to});
// Whole-picture camera values [scale, horizontal origin %, vertical origin %].
// Intentionally conservative crops. The room, people and furniture always
// move together. Where a new viewpoint is required, cut to a complete image.
export const tracks=[
 [
  shot('Morning · Service operations','daylight','day',[1,50,50],[1.025,52,50]),
  shot('Three weeks earlier · The team','engaged','day',[1,50,50],[1.035,50,35]),
  shot('Elena · Offering an idea','engaged','day',[1.035,50,35],[1.075,61,0])
 ],
 [
  shot('Later that month · Elena’s desk','withdrawn','sunset',[1,50,0],[1.025,57,0]),
  shot('Another difficult case','withdrawn','sunset',[1.025,57,0],[1.065,62,0]),
  shot('Elena · Inner voice','withdrawn','sunset',[1.065,62,0],[1.075,66,0])
 ],
 [
  shot('Tuesday · Weekly team huddle','meeting','rain',[1,50,50],[1.035,50,50]),
  shot('Marcus · Inner voice','meeting','rain',[1.08,94,10],[1.12,94,10]),
  shot('Elena · Inner voice','meeting','rain',[1.08,8,10],[1.12,8,10]),
  shot('A moment apart','cover','rain',[1,50,50],[1.035,63,50])
 ]
];
export function conversationShot(expression='neutral',answered=false,index=0){
 const name=(story.images[expression]||story.images.neutral).split('/').pop().replace('.webp','');
 // Original complete office illustration, including the naturally integrated
 // Marcus shoulder where it appears. No replacement foreground element.
 return shot('Private office · '+(answered?'Elena’s response':'In conversation'),name,'private',[1,64,0],[answered?1.025:1.012,64,0]);
}
export function frameValues(s,t,reduced=false){
 const p=reduced?0:smooth(t);
 return {scale:mix(s.from[0],s.to[0],p),x:mix(s.from[1],s.to[1],p),y:mix(s.from[2],s.to[2],p)};
}
const clean=s=>String(s).replace(/[&"<>]/g,' ');
export function stageMarkup(track,caption,extra=''){
 const s=track[0];
 return '<div class="cine-stage '+extra+'" role="img" aria-label="'+clean(caption)+'" data-look="'+s.look+'"><img class="cine-image" src="'+s.asset+'" alt="" draggable="false" aria-hidden="true"><div class="film-vignette" aria-hidden="true"></div><div class="film-location">'+clean(caption)+'</div><div class="film-shotlabel" aria-hidden="true"></div></div>';
}
export function paintStage(el,track,beat,t,reduced=false){
 if(!el)return;
 const s=track[beat],img=el.querySelector('.cine-image');if(!s||!img)return;
 if(el.dataset.active!==String(beat)){
  // Direct editorial cut. Never crossfade or superimpose two characters.
  if(img.getAttribute('src')!==s.asset)img.setAttribute('src',s.asset);
  el.dataset.active=String(beat);
  el.dataset.look=s.look;
  el.setAttribute('aria-label',s.label);
  const label=el.querySelector('.film-shotlabel');if(label)label.textContent=s.label;
 }
 const v=frameValues(s,t,reduced);
 img.style.transformOrigin=v.x+'% '+v.y+'%';
 img.style.transform='scale('+v.scale+')';
}
export function kindFor(beat){return beat.who.includes('Inner voice')?'thought':beat.who==='Narrator'?'narrator':'dialogue';}
export function animateConversation(el,track,reduced=false){
 if(!el)return;
 paintStage(el,track,0,0,reduced);
 if(reduced)return;
 let start=performance.now();function tick(now){
  if(!el.isConnected||document.documentElement.dataset.motion==='reduced')return;
  const x=clamp((now-start)/3200);paintStage(el,track,0,x,false);if(x<1)requestAnimationFrame(tick);
 } requestAnimationFrame(tick);
}
