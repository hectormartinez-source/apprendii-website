/* Apprendii comparison: two purpose-designed instructional representations. */
(() => {
  'use strict';
  const mount = document.getElementById('comparison-mount');
  if (!mount) return;
  mount.innerHTML = `<section class="ew-comparison" id="compare-learning" aria-labelledby="compare-title">
    <div class="wrap">
      <div class="ew-comparison-intro">
        <div>
          <p class="ew-kicker">TWO WAYS TO LEARN</p>
          <h2 id="compare-title">Same learning objective.<br><em>Different experience.</em></h2>
        </div>
        <p>Both approaches help managers investigate workplace performance problems and choose an appropriate response. One explains the process; the other invites learners to work through it.</p>
      </div>
      <div class="ew-comparison-grid">
        <div class="ew-compare-interactive">
          <div class="ew-compare-labels" aria-hidden="true"><span><b>01</b> Conventional instruction</span><span>Experiential learning <b>02</b></span></div>
          <div class="ew-compare-stage" style="--reveal:50%">
            <div class="ew-compare-actual" aria-hidden="true">
              <div class="ew-experience-art"><img src="/assets/explore/bottleneck-planning.webp" alt="" width="768" height="512" loading="lazy" decoding="async"></div>
              <div class="ew-experience-panel">
                <p class="ew-panel-kicker">THE BOTTLENECK / RETURNS CENTER</p>
                <h3>Why are returns piling up?</h3>
                <p class="ew-experience-context">150 unresolved returns. Find out what's slowing the team down.</p>
                <div class="ew-evidence-list">
                  <span><svg viewBox="0 0 24 24"><path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/></svg>Verification shift summary</span>
                  <span><svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16M8 15v-4M13 15V8M18 15V5"/></svg>Weekly performance comparison</span>
                  <span><svg viewBox="0 0 24 24"><path d="M3 7h9m0 0-3-3m3 3-3 3m3 7h9m-9 0 3-3m-3 3 3 3"/></svg>Repeat inspections by intake method</span>
                </div>
                <div class="ew-experience-decision"><span>Which explanation does your evidence support?</span><strong>Make diagnosis</strong></div>
              </div>
            </div>
            <div class="ew-compare-slide" aria-hidden="true">
              <div class="ew-slide-brand"><span>PERFORMANCE IMPROVEMENT</span></div>
              <div class="ew-slide-head">
                <div class="ew-slide-scenario"><strong>150</strong><span>unresolved returns</span></div>
                <div><h3>Investigating a workplace performance problem</h3></div>
              </div>
              <p class="ew-slide-objective">Before choosing a response, distinguish symptoms from causes.</p>
              <div class="ew-slide-method">
                <div><b>01</b><div><strong>Examine the evidence</strong><span>Review records and compare patterns.</span></div></div>
                <div><b>02</b><div><strong>Identify the cause</strong><span>Test competing explanations.</span></div></div>
                <div><b>03</b><div><strong>Choose a response</strong><span>Consider trade-offs and follow up.</span></div></div>
              </div>
            </div>
            <div class="ew-compare-divider" aria-hidden="true"></div>
            <div class="ew-compare-handle" aria-hidden="true">
              <svg viewBox="0 0 32 24" width="30" height="24"><path d="M12 5 5 12l7 7M20 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <input class="ew-compare-range" type="range" min="0" max="100" step="1" value="50" aria-label="Compare conventional instruction with experiential learning" aria-valuetext="50 percent conventional instruction, 50 percent experiential learning" aria-describedby="ew-compare-instruction">
          </div>
          <p id="ew-compare-instruction" class="ew-compare-instruction">Drag the divider, use the arrow keys, or choose a view.</p>
          <div class="ew-compare-views" role="group" aria-label="Choose comparison view">
            <button type="button" data-reveal="100" aria-pressed="false">Show slide</button>
            <button type="button" data-reveal="50" aria-pressed="true">Compare</button>
            <button type="button" data-reveal="0" aria-pressed="false">Show simulation</button>
          </div>
        </div>
        <div class="ew-compare-copy">
          <p class="ew-compare-eyebrow">ILLUSTRATIVE COMPARISON</p>
          <div class="ew-compare-purpose">
            <span class="ew-compare-index">01</span><div><h3>Explain the method.</h3><p>A learning slide explains how to review evidence, identify a cause and choose a response.</p></div>
          </div>
          <div class="ew-compare-purpose">
            <span class="ew-compare-index">02</span><div><h3>Practice the judgment.</h3><p>In The Bottleneck, learners explore a fictional returns center, examine records, support a diagnosis, make decisions and see their consequences.</p></div>
          </div>
          <a class="ew-text-link demo-open" href="/demos/elearning/the-bottleneck" data-demo="bottleneck">Experience The Bottleneck</a>
        </div>
      </div>
    </div>
  </section>`;
  const stage = mount.querySelector('.ew-compare-stage');
  const input = mount.querySelector('.ew-compare-range');
  const buttons = [...mount.querySelectorAll('[data-reveal]')];
  function update(value) {
    const percent = Math.min(100, Math.max(0, Math.round(Number(value))));
    if (!Number.isFinite(percent)) return;
    stage.style.setProperty('--reveal', percent + '%');
    input.value = String(percent);
    input.setAttribute('aria-valuetext', percent + ' percent conventional instruction, ' + (100-percent) + ' percent experiential learning');
    buttons.forEach(btn => btn.setAttribute('aria-pressed', String(Number(btn.dataset.reveal) === percent)));
  }
  // Pointer capture aligns the divider to where the visitor actually drags, including
  // the end positions; native range keyboard behavior and accessible semantics remain.
  let pointer = null;
  function updateFromPointer(event) {
    const bounds = stage.getBoundingClientRect();
    if (bounds.width) update((event.clientX - bounds.left) / bounds.width * 100);
  }
  input.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointer !== null) return;
    event.preventDefault();
    input.focus({preventScroll:true});
    pointer = event.pointerId;
    input.setPointerCapture(pointer);
    updateFromPointer(event);
  });
  input.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) updateFromPointer(event);
  });
  input.addEventListener('pointerup', event => {
    if (event.pointerId !== pointer) return;
    updateFromPointer(event);
    pointer = null;
    input.releasePointerCapture(event.pointerId);
  });
  input.addEventListener('pointercancel', () => { pointer = null; });
  input.addEventListener('lostpointercapture', () => { pointer = null; });
  input.addEventListener('input', () => update(input.value));
  input.addEventListener('change', () => update(input.value));
  buttons.forEach(btn => btn.addEventListener('click', () => update(btn.dataset.reveal)));
  update(input.value);
})();
