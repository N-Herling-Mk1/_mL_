/* ── Splash — etch-style cube + particle cloud ──────────────────────────── */

const cubeScene = document.getElementById('cube-scene');
const cube      = document.getElementById('cube');
const fadeEl    = document.getElementById('fade-out');
const arcAg     = document.querySelector('.arc-a-g');
const arcBg     = document.querySelector('.arc-b-g');
const sceneEl   = document.getElementById('scene');

/* ════════════════════════════════════════════════════════════════════════════
   RED PALETTE
   ════════════════════════════════════════════════════════════════════════════ */
const ETCH_COLORS = ['#ff0030','#ff1040','#ff2020','#cc0020','#ff4040','#aa0015'];
const EDGE_COLOR  = { r:255, g:16, b:20 };

function hexToRgb(hex) {
  let h = hex.replace('#','');
  if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
  const n = parseInt(h, 16);
  return { r:(n>>16)&255, g:(n>>8)&255, b:n&255 };
}

/* ════════════════════════════════════════════════════════════════════════════
   ETCH CLASS — glowing lines with traveling shimmer (from etch cube mk4)
   ════════════════════════════════════════════════════════════════════════════ */
class Etch {
  constructor(canvas, isHorizontal) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.isH    = isHorizontal;
    this.length = Math.random() * 60 + 20;
    this.width  = Math.random() * 2 + 0.8;

    if (isHorizontal) {
      this.x = Math.random() * (canvas.width  - this.length);
      this.y = Math.random() * canvas.height;
    } else {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * (canvas.height - this.length);
    }

    this.lightPos    = Math.random();
    this.lightSpeed  = (Math.random()*0.012 + 0.004) * (Math.random()>0.5 ? 1 : -1);
    this.lightLength = Math.random()*0.4 + 0.15;
    this.color       = ETCH_COLORS[Math.floor(Math.random()*ETCH_COLORS.length)];
    this.pulsePhase  = Math.random() * Math.PI * 2;
    this.pulseSpeed  = Math.random() * 0.06 + 0.02;
  }

  update() {
    this.lightPos   += this.lightSpeed;
    this.pulsePhase += this.pulseSpeed;
    if (this.lightPos > 1 + this.lightLength) {
      this.lightPos = -this.lightLength;
      if (Math.random() > 0.6) this.color = ETCH_COLORS[Math.floor(Math.random()*ETCH_COLORS.length)];
    }
    if (this.lightPos < -this.lightLength) {
      this.lightPos = 1 + this.lightLength;
      if (Math.random() > 0.6) this.color = ETCH_COLORS[Math.floor(Math.random()*ETCH_COLORS.length)];
    }
  }

  draw() {
    const ctx = this.ctx;
    const pulse = (Math.sin(this.pulsePhase)+1)/2 * 0.5 + 0.5;

    ctx.strokeStyle = 'rgba(20,8,10,0.4)';
    ctx.lineWidth   = this.width + 1.5;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    if (this.isH) { ctx.moveTo(this.x, this.y); ctx.lineTo(this.x+this.length, this.y); }
    else          { ctx.moveTo(this.x, this.y); ctx.lineTo(this.x, this.y+this.length); }
    ctx.stroke();

    const ls = Math.max(0, this.lightPos - this.lightLength);
    const le = Math.min(1, this.lightPos);
    if (le <= ls) return;

    const rgb  = hexToRgb(this.color);
    const a    = pulse * 0.85;
    const grad = this.isH
      ? ctx.createLinearGradient(this.x+ls*this.length, this.y, this.x+le*this.length, this.y)
      : ctx.createLinearGradient(this.x, this.y+ls*this.length, this.x, this.y+le*this.length);
    grad.addColorStop(0,   `rgba(${rgb.r},${rgb.g},${rgb.b},0)`);
    grad.addColorStop(0.3, `rgba(${rgb.r},${rgb.g},${rgb.b},${a})`);
    grad.addColorStop(0.7, `rgba(${rgb.r},${rgb.g},${rgb.b},${a})`);
    grad.addColorStop(1,   `rgba(${rgb.r},${rgb.g},${rgb.b},0)`);

    ctx.strokeStyle = grad;
    ctx.lineWidth   = this.width;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    if (this.isH) { ctx.moveTo(this.x+ls*this.length, this.y); ctx.lineTo(this.x+le*this.length, this.y); }
    else          { ctx.moveTo(this.x, this.y+ls*this.length); ctx.lineTo(this.x, this.y+le*this.length); }
    ctx.stroke();

    ctx.save();
    ctx.shadowColor = this.color;
    ctx.shadowBlur  = 10 * pulse;
    ctx.stroke();
    ctx.restore();
  }
}

/* ════════════════════════════════════════════════════════════════════════════
   FACE ETCH SETUP
   ════════════════════════════════════════════════════════════════════════════ */
const FACE_SIZE = 160;
const ETCH_FACES = ['face-front','face-right','face-back'];
const ALL_FACES  = ['face-front','face-right','face-back','face-left','face-top','face-bottom'];

const faceData = [];

ALL_FACES.forEach(cls => {
  const faceEl = cube.querySelector('.' + cls);
  if (!faceEl) return;

  const cvs = document.createElement('canvas');
  cvs.width  = FACE_SIZE;
  cvs.height = FACE_SIZE;
  cvs.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';
  faceEl.insertBefore(cvs, faceEl.firstChild);

  const isTextFace = ETCH_FACES.includes(cls);
  const count = isTextFace ? Math.floor(Math.random()*10)+12 : Math.floor(Math.random()*6)+5;
  const etches = [];
  for (let i = 0; i < count; i++) {
    etches.push(new Etch(cvs, Math.random() > 0.5));
  }

  faceData.push({ canvas: cvs, ctx: cvs.getContext('2d'), etches, el: faceEl });
});

/* ════════════════════════════════════════════════════════════════════════════
   EDGE GLOW
   ════════════════════════════════════════════════════════════════════════════ */
let glowPhase = 0;

function applyEdgeGlow() {
  glowPhase += 0.02;
  const g = 0.25 + Math.sin(glowPhase) * 0.15 + Math.sin(glowPhase*2.3) * 0.08;
  const r = EDGE_COLOR.r, gn = EDGE_COLOR.g, b = EDGE_COLOR.b;

  faceData.forEach(f => {
    f.el.style.borderColor = `rgba(${r},${gn},${b},${(0.15 + g*0.6).toFixed(2)})`;
    f.el.style.boxShadow = [
      `inset 0 0 ${Math.round(8*g)}px ${Math.round(2*g)}px rgba(${r},${gn},${b},${(g*0.8).toFixed(2)})`,
      `inset 0 0 ${Math.round(18*g)}px ${Math.round(3*g)}px rgba(${r},${gn},${b},${(g*0.45).toFixed(2)})`,
      `0 0 ${Math.round(6*g)}px ${Math.round(1.5*g)}px rgba(${r},${gn},${b},${(g*0.7).toFixed(2)})`,
      `0 0 ${Math.round(14*g)}px ${Math.round(3*g)}px rgba(${r},${gn},${b},${(g*0.3).toFixed(2)})`
    ].join(',');
  });
}

/* ════════════════════════════════════════════════════════════════════════════
   PARTICLE CLOUD
   ────────────────────────────────────────────────────────────────────────────
   Idle    : wide scattered cloud, CLOUD_RADIUS ~320px from scene center
   Hover   : noisy ring just outside the cube, sitting between the two arcs
             (arc-a r=112, arc-b r=130 → ring target ≈ 118px ± noise)
   Click   : ripple-shimmer — each particle flashes with a random delay
             before the fade-out takes over
   ════════════════════════════════════════════════════════════════════════════ */
const PARTICLE_COUNT = 70;
const CLOUD_RADIUS   = 320;   // idle scatter radius (was 180)
const RING_RADIUS    = 118;   // hover ring — between the two arc circles
const RING_NOISE     = 20;    // ± radial jitter on ring

const partCvs = document.createElement('canvas');
partCvs.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';
sceneEl.style.position = 'relative';
sceneEl.insertBefore(partCvs, sceneEl.firstChild);
const pc = partCvs.getContext('2d');

let PW, PH, PCX, PCY;

const btnWrapEl = document.getElementById('btn-wrap');

function resizeParticles() {
  PW = partCvs.width  = sceneEl.offsetWidth;
  PH = partCvs.height = sceneEl.offsetHeight;

  // Compute the cube/btn-wrap center relative to the scene canvas,
  // so the particle ring is anchored to the actual cube position
  // rather than the viewport midpoint (which the title offsets).
  const sceneRect  = sceneEl.getBoundingClientRect();
  const btnRect    = btnWrapEl.getBoundingClientRect();
  PCX = btnRect.left + btnRect.width  / 2 - sceneRect.left;
  PCY = btnRect.top  + btnRect.height / 2 - sceneRect.top;
}
resizeParticles();
window.addEventListener('resize', resizeParticles);

class Particle {
  constructor(idx) {
    // ── Idle position: sparse spherical cloud projected to 2D ──
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    const r     = CLOUD_RADIUS * (0.35 + Math.random() * 0.65);

    this.idleX = Math.sin(phi) * Math.cos(theta) * r;
    this.idleY = Math.sin(phi) * Math.sin(theta) * r;

    // ── Hover ring position: evenly distributed angle + jitter ──
    // Each particle owns a fixed arc on the ring so the ring looks "full"
    // without clustering.
    const ringAngle = (idx / PARTICLE_COUNT) * Math.PI * 2
                    + (Math.random() - 0.5) * 0.55;   // ±0.27 rad angular noise
    const ringR     = RING_RADIUS + (Math.random() - 0.5) * 2 * RING_NOISE;
    this.ringX = Math.cos(ringAngle) * ringR;
    this.ringY = Math.sin(ringAngle) * ringR;

    this.x = this.idleX;
    this.y = this.idleY;

    this.driftSpeed  = 0.3 + Math.random() * 0.5;
    this.driftPhase  = Math.random() * Math.PI * 2;
    this.size        = 0.8 + Math.random() * 1.8;
    this.baseAlpha   = 0.12 + Math.random() * 0.3;
    this.alpha       = this.baseAlpha;

    // Shimmer: random delay so the flash ripples outward stochastically
    this.shimmerDelay = Math.random() * 250;   // ms, 0–250
  }

  update(now, hov) {
    const drift = Math.sin(now * 0.001 * this.driftSpeed + this.driftPhase) * 10;
    const tx = hov ? this.ringX : this.idleX + drift;
    const ty = hov ? this.ringY : this.idleY + drift * 0.7;

    const lerp = hov ? 0.07 : 0.02;
    this.x += (tx - this.x) * lerp;
    this.y += (ty - this.y) * lerp;
  }
}

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => new Particle(i));

let hovered       = false;
let shimmerActive = false;
let shimmerStart  = 0;

function drawParticles(now) {
  pc.clearRect(0, 0, PW, PH);
  const cx = PCX, cy = PCY;

  // ── Compute shimmer envelope per-frame ──
  // shimmerEnvelope(p): 0 when inactive, peaks at ~1 then decays
  let shimmerGlobal = 0;
  if (shimmerActive) {
    const elapsed = now - shimmerStart;
    if (elapsed > 700) {
      shimmerActive = false;
    } else {
      // Global envelope peaks around 350ms then fades
      const t = elapsed / 700;
      shimmerGlobal = Math.sin(t * Math.PI);
    }
  }

  // Update particles
  particles.forEach(p => p.update(now, hovered));

  // ── Connecting lines ──
  pc.lineWidth = 0.4;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      // On hover the ring is denser so tighten connection distance
      const maxD = hovered ? 55 : 80;
      if (dist < maxD) {
        const la = (1 - dist / maxD) * (hovered ? 0.15 : 0.08);
        // Shimmer tints lines brighter orange-white
        const boost = shimmerActive ? shimmerGlobal * 0.3 : 0;
        pc.strokeStyle = `rgba(255,${Math.round(20 + boost*220)},${Math.round(20 + boost*180)},${(la + boost*0.15).toFixed(3)})`;
        pc.beginPath();
        pc.moveTo(cx + a.x, cy + a.y);
        pc.lineTo(cx + b.x, cy + b.y);
        pc.stroke();
      }
    }
  }

  // ── Dots ──
  for (const p of particles) {
    let effectiveAlpha = p.baseAlpha;
    let effectiveSize  = p.size;

    if (shimmerActive) {
      // Each particle's shimmer is delayed so the flash ripples
      const elapsed = now - shimmerStart - p.shimmerDelay;
      if (elapsed > 0) {
        const t = Math.min(elapsed / 500, 1);
        const boost = Math.sin(t * Math.PI) * 2.8;
        effectiveAlpha = Math.min(1, p.baseAlpha + boost * 0.55);
        effectiveSize  = p.size * (1 + boost * 0.35);
      }
    }

    pc.shadowBlur  = (5 + effectiveSize * 2) * (shimmerActive ? 1 + shimmerGlobal * 1.5 : 1);
    pc.shadowColor = `rgba(255,20,10,${effectiveAlpha * 0.6})`;
    pc.fillStyle   = `rgba(255,40,30,${effectiveAlpha})`;
    pc.beginPath();
    pc.arc(cx + p.x, cy + p.y, effectiveSize, 0, Math.PI * 2);
    pc.fill();
  }
  pc.shadowBlur = 0;
}

/* ════════════════════════════════════════════════════════════════════════════
   ARC HELPERS (unchanged)
   ════════════════════════════════════════════════════════════════════════════ */
function getRotationDeg(el) {
  const mat = new DOMMatrix(window.getComputedStyle(el).transform);
  return Math.atan2(mat.b, mat.a) * 180 / Math.PI;
}

function freezeArc(el) {
  const angle = getRotationDeg(el);
  el.style.animation      = 'none';
  el.style.transform       = `rotate(${angle}deg)`;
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

/* ════════════════════════════════════════════════════════════════════════════
   HOVER / CLICK
   ════════════════════════════════════════════════════════════════════════════ */
cubeScene.addEventListener('mouseenter', () => {
  hovered = true;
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
  hovered = false;
  cubeScene.classList.remove('cube-hovered');
  cube.style.transition = 'none';
  cube.style.transform  = '';
  cube.style.animation  = '';
});

let navigating = false;
cubeScene.addEventListener('click', () => {
  if (navigating) return;
  navigating = true;

  // Fire shimmer immediately, then let the arc align + fade play out
  shimmerActive = true;
  shimmerStart  = performance.now();

  alignArcs(() => {
    fadeEl.classList.add('go');
    setTimeout(() => { window.location.href = 'main.html'; }, 520);
  });
});

/* ════════════════════════════════════════════════════════════════════════════
   MAIN LOOP
   ════════════════════════════════════════════════════════════════════════════ */
function animate(now) {
  faceData.forEach(f => {
    f.ctx.clearRect(0, 0, FACE_SIZE, FACE_SIZE);
    f.ctx.fillStyle = 'rgba(0,0,0,0)';
    f.etches.forEach(e => { e.update(); e.draw(); });
  });

  applyEdgeGlow();
  drawParticles(now);

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
