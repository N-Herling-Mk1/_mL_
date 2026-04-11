/* ── Splash — cube spin, arc rings, navigate ────────────────────────────────
   No external dependencies. Cube is the main attraction.
 ──────────────────────────────────────────────────────────────────────────── */

const cubeScene = document.getElementById('cube-scene');
const cube      = document.getElementById('cube');
const fadeEl    = document.getElementById('fade-out');
const arcAg     = document.querySelector('.arc-a-g');
const arcBg     = document.querySelector('.arc-b-g');

// ── Arc helpers ──────────────────────────────────────────────────────────────
function getRotationDeg(el) {
  const mat = new DOMMatrix(window.getComputedStyle(el).transform);
  return Math.atan2(mat.b, mat.a) * 180 / Math.PI;
}

function freezeArc(el) {
  const angle = getRotationDeg(el);
  el.style.animation      = 'none';
  el.style.transform      = `rotate(${angle}deg)`;
  el.style.transformOrigin = '110px 110px';
  void el.getBoundingClientRect();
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

// ── Cube hover: freeze mid-spin → snap front face flush + pulse ──────────────
cubeScene.addEventListener('mouseenter', () => {
  const current = window.getComputedStyle(cube).transform;
  cube.style.transition = 'none';
  cube.style.animation  = 'none';
  cube.style.transform  = current;
  void cube.getBoundingClientRect();
  cube.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
  cube.style.transform  = 'rotateX(0deg) rotateY(0deg)';
  cubeScene.classList.add('cube-hovered');
});

cubeScene.addEventListener('mouseleave', () => {
  cubeScene.classList.remove('cube-hovered');
  cube.style.transition = 'none';
  cube.style.transform  = '';
  cube.style.animation  = '';
});

// ── Click: align arcs → fade → navigate ─────────────────────────────────────
let navigating = false;
cubeScene.addEventListener('click', () => {
  if (navigating) return;
  navigating = true;

  alignArcs(() => {
    fadeEl.classList.add('go');
    setTimeout(() => { window.location.href = 'main.html'; }, 520);
  });
});
