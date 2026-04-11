/* ── Splash — cube + arc rings + red edge trace ─────────────────────────── */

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
  el.style.transformOrigin = '140px 140px';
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

// ── Cube hover: freeze → snap front face flush + scale pulse ─────────────────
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

// ── Click: align arcs → fade → navigate ──────────────────────────────────────
let navigating = false;
cubeScene.addEventListener('click', () => {
  if (navigating) return;
  navigating = true;
  alignArcs(() => {
    fadeEl.classList.add('go');
    setTimeout(() => { window.location.href = 'main.html'; }, 520);
  });
});

// ── Red edge trace ────────────────────────────────────────────────────────────
const edgeCanvas = document.createElement('canvas');
edgeCanvas.style.cssText =
  'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
document.body.appendChild(edgeCanvas);
const ec = edgeCanvas.getContext('2d');

let EW = 0, EH = 0;
function resizeEdge() {
  EW = edgeCanvas.width  = window.innerWidth;
  EH = edgeCanvas.height = window.innerHeight;
}
resizeEdge();
window.addEventListener('resize', resizeEdge);

const SPEED = 4;    // px/frame
const TRAIL = 200;  // trail length in px steps

let edgeDist = 0;

function edgePos(d) {
  const P = 2 * (EW + EH);
  const p = ((d % P) + P) % P;
  if (p < EW)           return { x: p,                y: 0  };
  if (p < EW + EH)      return { x: EW,               y: p - EW };
  if (p < EW + EH + EW) return { x: EW - (p-EW-EH),   y: EH };
                         return { x: 0,                y: EH - (p-EW-EH-EW) };
}

function drawEdge() {
  ec.clearRect(0, 0, EW, EH);

  // ── trail ──
  for (let i = TRAIL; i >= 0; i -= 2) {
    const td = edgeDist - i;
    if (td < 0) continue;
    const pt    = edgePos(td);
    const frac  = 1 - i / TRAIL;
    const alpha = Math.pow(frac, 1.4) * 0.9;
    const sz    = frac * 3.5;
    ec.shadowBlur  = frac * 28;
    ec.shadowColor = '#ff1010';
    ec.fillStyle   = `rgba(255,${Math.round(20+frac*25)},20,${alpha})`;
    ec.beginPath();
    ec.arc(pt.x, pt.y, sz, 0, Math.PI * 2);
    ec.fill();
  }

  // ── inward glare at head position ──
  const h  = edgePos(edgeDist);
  const P  = 2 * (EW + EH);
  const pp = ((edgeDist % P) + P) % P;
  let ix = 0, iy = 0;
  if      (pp < EW)           iy =  1;   // top edge → glow downward
  else if (pp < EW + EH)      ix = -1;   // right edge → glow left
  else if (pp < EW + EH + EW) iy = -1;   // bottom → glow up
  else                        ix =  1;   // left → glow right

  const GLARE = 120;
  const gx = h.x + ix * GLARE * 0.3;
  const gy = h.y + iy * GLARE * 0.3;
  const grad = ec.createRadialGradient(h.x, h.y, 0, gx, gy, GLARE);
  grad.addColorStop(0,   'rgba(255,10,10,0.22)');
  grad.addColorStop(0.35,'rgba(255,0,0,0.08)');
  grad.addColorStop(1,   'rgba(255,0,0,0)');
  ec.shadowBlur = 0;
  ec.fillStyle  = grad;
  ec.beginPath();
  ec.arc(gx, gy, GLARE, 0, Math.PI * 2);
  ec.fill();

  // ── head: bright white-red, large shadowBlur bleeds off-screen edge ──
  ec.shadowBlur  = 60;
  ec.shadowColor = '#ff0000';
  ec.fillStyle   = '#ffffff';
  ec.beginPath();
  ec.arc(h.x, h.y, 5, 0, Math.PI * 2);
  ec.fill();

  ec.shadowBlur  = 20;
  ec.shadowColor = '#ff3030';
  ec.fillStyle   = '#ff5555';
  ec.beginPath();
  ec.arc(h.x, h.y, 2.5, 0, Math.PI * 2);
  ec.fill();

  ec.shadowBlur = 0;
  edgeDist += SPEED;
  requestAnimationFrame(drawEdge);
}
drawEdge();
