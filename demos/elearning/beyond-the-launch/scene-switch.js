(() => {
  const mount = document.getElementById('sceneMount');
  const titles={1:'Launch Day',2:'Back to the Routine',3:'The First Week',4:'Ask, Then Listen',5:'Where Judgment Matters',6:'Putting It into Practice',7:'Measuring What Changed',8:'Daniel’s reflection',9:'From Daniel’s Experience to Yours',10:'Your Leadership Reflection'};
  const readScene = () => {const n=Number(location.hash.replace(/^#scene-/, '')||new URLSearchParams(location.search).get('scene')||1);return Object.hasOwn(titles,n)?n:1;};
  let current = 0, dispose = () => {}, reducedMotion;
  function openScene(scene, focus = false) {
    if (scene === current) return;
    const motionControl=mount.querySelector("#motion");
    if(motionControl)reducedMotion=motionControl.getAttribute("aria-pressed")==="true";
    dispose();
    mount.replaceChildren(document.getElementById('scene-' + scene + '-template').content.cloneNode(true));
    current = scene;
    const picker = mount.querySelector('.scene-picker');
    picker.value = String(scene);
    picker.addEventListener('change', () => {
      location.hash = 'scene-' + picker.value;
    });
    // Scenes 2–8 begin playing on entry; assessment and reflection remain interactive.
    const nextLabel=scene===8?'Continue to assessment':'Next scene: '+titles[scene+1];
    const advance=()=>{location.hash='scene-'+(scene+1)};
    const updateNext=(button,lastMoment)=>{
      button.disabled=false;
      const label=lastMoment?nextLabel:'Next story moment';
      button.setAttribute('aria-label',label);
      button.title=label;
      button.classList.toggle('scene-advance',lastMoment);
    };
    dispose = window['motionScene' + scene]({autoplay:scene>=2&&scene<=8,reducedMotion,advance,updateNext});
    document.title = 'Beyond the Launch · ' + titles[scene] + ' · Apprendii';
    if (focus) picker.focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => openScene(readScene(), true));
  // The landing scene waits for Play; opening later narrative scenes autoplays.
  openScene(readScene());
})();
