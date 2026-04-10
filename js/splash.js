/* ── Splash — arc button logic + HELIX_GLITCH integration ───────────────────
   glitch.js (HELIX_GLITCH) handles:
     • Loading assets/fcml_hero.png onto #glitch-canvas
     • RGB chromatic-aberration + CRT-scanline idle animation (auto mode)
   splash.js handles:
     • Counter-rotating arc button
     • Click: stop auto → align arcs → triggerOnce (quick jitter) → fade → navigate
 ──────────────────────────────────────────────────────────────────────────── */

const btn    = document.getElementById('enter-btn');
const fadeEl = document.getElementById('fade-out');
const arcAg  = document.querySelector('.arc-a-g');
const arcBg  = document.querySelector('.arc-b-g');

// ── Init HELIX glitch on the canvas ─────────────────────────────────────────
// auto:true in DEFAULTS → glitch fires every 3–7 s while waiting on splash
HELIX_GLITCH.init('glitch-canvas');

// ── Arc alignment helpers ────────────────────────────────────────────────────
function getRotationDeg(el) {
  const mat = new DOMMatrix(window.getComputedStyle(el).transform);
  return Math.atan2(mat.b, mat.a) * 180 / Math.PI;
}

function freezeArc(el) {
  const angle = getRotationDeg(el);
  el.style.animation = 'none';
  el.style.transform = `rotate(${angle}deg)`;
  el.style.transformOrigin = '94px 94px';
  void el.getBoundingClientRect(); // flush
}

function alignArcs(onDone) {
  freezeArc(arcAg);
  freezeArc(arcBg);

  arcAg.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
  arcBg.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
  arcAg.style.transform  = 'rotate(0deg)';
  arcBg.style.transform  = 'rotate(180deg)';

  setTimeout(onDone, 480);
}

// ── Button click: stop auto → align arcs → jitter → fade → navigate ─────────
btn.addEventListener('click', () => {
  if (btn.disabled) return;
  btn.disabled = true;

  // Stop the idle auto-glitch cleanly
  HELIX_GLITCH.setAuto(false);

  alignArcs(() => {
    // Quick one-shot channel-jitter (no scanline) for the transition beat
    HELIX_GLITCH.triggerOnce(() => {
      fadeEl.classList.add('go');
      setTimeout(() => { window.location.href = 'main.html'; }, 520);
    });
  });
});
