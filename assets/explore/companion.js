(function (global) {
  'use strict';
  const plans = Object.freeze({
    conversation: {
      label: 'Have an attendance check-in',
      guidance: 'Start with what you observed, not what you assume. Ask what made arriving on time difficult and listen before proposing a next step.',
      success: 'The employee can explain the agreed next step and when you will check in again.',
      adjust: 'Write one neutral opening question and set aside ten minutes for a private conversation.'
    },
    expectation: {
      label: 'Clarify reporting expectations',
      guidance: 'Explain when and how to report an unexpected delay, whom to contact and how service coverage is handled. Invite the employee to explain the process in their own words.',
      success: 'The employee can identify who to contact, when and how, without prompting.',
      adjust: 'Focus on one reporting rule and use a realistic example, rather than reviewing the entire policy.'
    },
    coverage: {
      label: 'Plan for a coverage gap',
      guidance: 'Identify the most time-sensitive duty. Check whether someone can provide backup within their current responsibilities, and agree on how to communicate changes.',
      success: 'The next shift has a named backup for the critical duty and a clear way to communicate changes.',
      adjust: 'Choose one critical duty and ask the shift lead to confirm backup availability first.'
    }
  });
  const readiness = ['I can try that this week', 'Help me make this smaller'];
  function mount(target) {
    const container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!container || container.nodeType !== 1) throw new TypeError('Companion mount needs an element.');
    let chosen = null, ready = null;
    const panel = document.createElement('section');
    panel.className = 'apc-preview';
    panel.setAttribute('aria-label', 'Simulated Application Companion');
    container.replaceChildren(panel);
    function render(focus) {
      const plan = chosen && plans[chosen];
      panel.innerHTML = `
        <header class="apc-head">
          <div class="apc-wordmark"><span class="apc-mark" aria-hidden="true">A</span><div><h3>Application Companion</h3><p>Attendance · Workplace application</p></div></div>
          <span class="apc-tag"><i aria-hidden="true"></i> Simulated preview</span>
        </header>
        <div class="apc-conversation">
          <div class="apc-message"><p class="apc-speaker">Companion</p><p>You've just completed an attendance and service coverage workshop. Let's make it practical: imagine you manage a busy service team. What would you like to try this week?</p></div>
          ${!plan ? `<fieldset class="apc-options"><legend>Choose an example response</legend>
            <div class="apc-choices">${Object.entries(plans).map(([key,p]) => `<button type="button" class="apc-choice" data-choice="${key}">${p.label}<span aria-hidden="true">↗</span></button>`).join('')}</div>
          </fieldset>` : `
          <div class="apc-user"><p class="apc-speaker">Your selection</p><p>${plan.label}</p></div>
          <div class="apc-message apc-enter" tabindex="-1" data-part="response"><p class="apc-speaker">Companion</p><p>${plan.guidance}</p><div class="apc-success"><strong>What success looks like</strong><p>${plan.success}</p></div><p class="apc-next">Does this feel manageable?</p></div>
          ${ready === null ? `<fieldset class="apc-options"><legend>Choose a response</legend><div class="apc-choices">${readiness.map((r,i) => `<button type="button" class="apc-choice" data-ready="${i}">${r}<span aria-hidden="true">↗</span></button>`).join('')}</div></fieldset>` : `
          <div class="apc-user"><p class="apc-speaker">Your selection</p><p>${readiness[ready]}</p></div>
          <div class="apc-message apc-enter" tabindex="-1" data-part="adjust"><p class="apc-speaker">Companion</p><p>${ready===0?'Choose a realistic moment in the next working week and try the action once.':plan.adjust}</p>
          <div class="apc-reflect"><p class="apc-kicker">Illustrative follow-up · Seven days later</p><strong>What happened when you tried it?</strong><p>What did you notice, what evidence suggests it helped, and what would you try differently next time?</p><small>Example reflection only. No reminder is scheduled.</small></div></div>`}
          <button type="button" class="apc-reset">Start over</button>`}
        </div>
        <footer class="apc-foot">Prewritten responses for a fictional example. No live AI, personal information, saving or scheduled follow-up.</footer>`;
      if (focus) {
        const focused=panel.querySelector(focus);
        if(focused) focused.focus();
      }
    }
    function handle(event) {
      const button=event.target.closest('button');
      if(!button || !panel.contains(button)) return;
      if(Object.prototype.hasOwnProperty.call(plans,button.dataset.choice)){
        chosen=button.dataset.choice; ready=null; render('[data-part="response"]');
      } else if(button.dataset.ready !== undefined){
        const index=Number(button.dataset.ready);
        if(![0,1].includes(index) || !chosen) return;
        ready=index; render('[data-part="adjust"]');
      } else if(button.classList.contains('apc-reset')) reset(true);
    }
    function reset(focus) {chosen=null; ready=null; render(focus ? '.apc-choice' : null);}
    panel.addEventListener('click',handle);
    render();
    return Object.freeze({reset:()=>reset(false),unmount:()=>{panel.removeEventListener('click',handle);panel.remove();}});
  }
  global.ApprendiiCompanion=Object.freeze({mount});
})(typeof window==='undefined'?globalThis:window);
