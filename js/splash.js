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
   ETCH CLASS — glowing lines with traveling shimmer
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
   PARTICLE CLOUD — two choreographies, randomly chosen on click
   ────────────────────────────────────────────────────────────────────────────
   MODE 'ballistic'   — 70 scripted trajectories, each particle has its own
                        pre-assigned target on the curve outline.
   MODE 'metropolis'  — 70 MCMC chains sampling a SHARED 1D Gaussian posterior
                        π(x) = 𝒩(0, σ²). Each particle's y is bound to the
                        curve y = f(x), so at stationarity the ensemble
                        density along x matches the curve height — the bell
                        shape IS the posterior.
   ════════════════════════════════════════════════════════════════════════════ */

// Cloud / ring
const PARTICLE_COUNT = 70;
const CLOUD_RADIUS   = 320;
const RING_RADIUS    = 118;
const RING_NOISE     = 20;

// Gaussian curve geometry (local coords, +y is down)
const CURVE_WIDTH    = 640;
const CURVE_HEIGHT   = 280;
const CURVE_BASELINE = 60;
const CURVE_SIGMA    = CURVE_WIDTH / 6;   // ≈107 — the curve's own σ

// ── Posterior (metropolis mode) ──
// Setting POSTERIOR_SIGMA = CURVE_SIGMA is the crucial design choice:
// the sample density along x then exactly matches the curve height, so
// the bell shape emerges as the empirical histogram of the 70 chains.
const POSTERIOR_SIGMA = CURVE_SIGMA;

// MH proposal scales (px). Burn-in anneals from START → END; stationary stays small.
const MH_SIGMA_START = 70;
const MH_SIGMA_END   = 10;
const MH_SIGMA_STAT  = 4;

// Fraction of the 'burnin' phase spent falling onto the curve (y-ease)
// before MH walking in x begins.
const BURNIN_LAND_FRAC = 0.12;

// ── Phase tables ──
const PHASES_BALLISTIC = [
  { name: 'scatter', dur: 600 },
  { name: 'gather',  dur: 450 },
  { name: 'expand',  dur: 650 },
  { name: 'settle',  dur: 900 },
  { name: 'held',    dur: 600 },
];
const PHASES_METROPOLIS = [
  { name: 'scatter',    dur: 500 },
  { name: 'burnin',     dur: 2600 },   // fall + MH walk, σ anneals
  { name: 'stationary', dur: 600 },    // small MH steps at equilibrium
];
const sumDur = phases => phases.reduce((s, p) => s + p.dur, 0);
const TOTAL_BALLISTIC  = sumDur(PHASES_BALLISTIC);
const TOTAL_METROPOLIS = sumDur(PHASES_METROPOLIS);

// Vibration (ballistic expand/settle/held)
const VIBE_FREQ     = 0.008;
const VIBE_AMP_HIGH = 18;
const VIBE_AMP_LOW  = 1.5;
const SETTLE_DECAY  = 4;

// Scatter / gather targets
const SCATTER_DIST_MIN = 380;
const SCATTER_DIST_MAX = 720;
const GATHER_CLUSTER_R = 32;

// Trail
const MCMC_TRAIL_LEN = 8;

// Easings
const easeInCubic    = t => t * t * t;
const easeOutCubic   = t => 1 - Math.pow(1 - t, 3);
const easeOutQuart   = t => 1 - Math.pow(1 - t, 4);
const easeInOutCubic = t => t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;

// Box-Muller N(0,1)
function randn() {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// Curve function (used by metropolis to bind y to x)
function curveY(x) {
  return CURVE_BASELINE
       - CURVE_HEIGHT * Math.exp(-(x * x) / (2 * CURVE_SIGMA * CURVE_SIGMA));
}

// Canvas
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
  const sceneRect = sceneEl.getBoundingClientRect();
  const btnRect   = btnWrapEl.getBoundingClientRect();
  PCX = btnRect.left + btnRect.width  / 2 - sceneRect.left;
  PCY = btnRect.top  + btnRect.height / 2 - sceneRect.top;
}
resizeParticles();
window.addEventListener('resize', resizeParticles);

class Particle {
  constructor(idx) {
    // Idle cloud
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    const r     = CLOUD_RADIUS * (0.35 + Math.random() * 0.65);
    this.idleX = Math.sin(phi) * Math.cos(theta) * r;
    this.idleY = Math.sin(phi) * Math.sin(theta) * r;

    // Hover ring
    const ringAngle = (idx / PARTICLE_COUNT) * Math.PI * 2
                    + (Math.random() - 0.5) * 0.55;
    const ringR     = RING_RADIUS + (Math.random() - 0.5) * 2 * RING_NOISE;
    this.ringX = Math.cos(ringAngle) * ringR;
    this.ringY = Math.sin(ringAngle) * ringR;

    // Scatter target
    const scatterAngle = (idx / PARTICLE_COUNT) * Math.PI * 2
                       + (Math.random() - 0.5) * 0.9;
    const scatterDist  = SCATTER_DIST_MIN + Math.random() * (SCATTER_DIST_MAX - SCATTER_DIST_MIN);
    this.scatterX = Math.cos(scatterAngle) * scatterDist;
    this.scatterY = Math.sin(scatterAngle) * scatterDist;

    // Gather cluster (ballistic only)
    const gatherAngle = Math.random() * Math.PI * 2;
    const gatherR     = Math.random() * GATHER_CLUSTER_R;
    this.gatherX = Math.cos(gatherAngle) * gatherR;
    this.gatherY = Math.sin(gatherAngle) * gatherR;

    // Pre-assigned Gaussian target (ballistic only)
    const t  = PARTICLE_COUNT === 1 ? 0.5 : idx / (PARTICLE_COUNT - 1);
    const gx = -CURVE_WIDTH / 2 + t * CURVE_WIDTH;
    this.gaussianX = gx;
    this.gaussianY = curveY(gx);

    // Per-click state
    this.clickSX  = 0;
    this.clickSY  = 0;
    this._burnInStart    = false;
    this._scatterEndY    = 0;    // y at start of burn-in (for the fall-onto-curve ease)
    this.trail    = [];

    this.x = this.idleX;
    this.y = this.idleY;

    this.driftSpeed   = 0.3 + Math.random() * 0.5;
    this.driftPhase   = Math.random() * Math.PI * 2;
    this.size         = 0.8 + Math.random() * 1.8;
    this.baseAlpha    = 0.12 + Math.random() * 0.3;
    this.alpha        = this.baseAlpha;
    this.shimmerDelay = Math.random() * 250;
  }

  snapshotClick() {
    this.clickSX = this.x;
    this.clickSY = this.y;
    this._burnInStart = false;
    this.trail.length = 0;
  }

  _vibe(now, amp) {
    return Math.sin(now * VIBE_FREQ * this.driftSpeed * 3 + this.driftPhase) * amp;
  }

  // MH step on 1D Gaussian posterior π(x) = N(0, POSTERIOR_SIGMA²).
  // Returns true if the proposal was accepted.
  _mhStepX(sigmaProp) {
    const propX    = this.x + randn() * sigmaProp;
    // log π(x) = -x²/(2σ²) + const, so log ratio = (x² - x'²)/(2σ²)
    const logRatio = (this.x * this.x - propX * propX)
                   / (2 * POSTERIOR_SIGMA * POSTERIOR_SIGMA);
    if (logRatio >= 0 || Math.random() < Math.exp(logRatio)) {
      this.x = propX;
      return true;
    }
    return false;
  }

  _pushTrail() {
    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > MCMC_TRAIL_LEN) this.trail.pop();
  }

  update(now, hov, phase, progress) {
    switch (phase) {
      case 'scatter': {
        const e = easeOutQuart(progress);
        this.x = this.clickSX + (this.scatterX - this.clickSX) * e;
        this.y = this.clickSY + (this.scatterY - this.clickSY) * e;
        return;
      }

      /* ── Ballistic ─────────────────────────────────────────────── */
      case 'gather': {
        const e = easeInOutCubic(progress);
        this.x = this.scatterX + (this.gatherX - this.scatterX) * e;
        this.y = this.scatterY + (this.gatherY - this.scatterY) * e;
        return;
      }
      case 'expand': {
        const e   = easeOutCubic(progress);
        const px  = this.gatherX + (this.gaussianX - this.gatherX) * e;
        const py  = this.gatherY + (this.gaussianY - this.gatherY) * e;
        const amp = VIBE_AMP_HIGH * progress * progress;
        this.x = px;
        this.y = py + this._vibe(now, amp);
        return;
      }
      case 'settle': {
        const decay = Math.exp(-progress * SETTLE_DECAY);
        const amp   = VIBE_AMP_LOW + (VIBE_AMP_HIGH - VIBE_AMP_LOW) * decay;
        this.x = this.gaussianX;
        this.y = this.gaussianY + this._vibe(now, amp);
        return;
      }
      case 'held': {
        this.x = this.gaussianX;
        this.y = this.gaussianY + this._vibe(now, VIBE_AMP_LOW);
        return;
      }

      /* ── Metropolis ────────────────────────────────────────────── */
      case 'burnin': {
        if (!this._burnInStart) {
          this._burnInStart = true;
          this._scatterEndY = this.y;
        }

        if (progress < BURNIN_LAND_FRAC) {
          // Fall: ease y from scatter-end y down to the curve at current x.
          // x is frozen during the landing so dots settle onto the curve
          // where they finished scattering.
          const fallT   = progress / BURNIN_LAND_FRAC;
          const e       = easeOutCubic(fallT);
          const targetY = curveY(this.x);
          this.y = this._scatterEndY + (targetY - this._scatterEndY) * e;
          return;
        }

        // MH walk. σ_prop anneals large → small across the MH portion.
        const mhT     = (progress - BURNIN_LAND_FRAC) / (1 - BURNIN_LAND_FRAC);
        const sigProp = MH_SIGMA_START + (MH_SIGMA_END - MH_SIGMA_START) * mhT;

        this._pushTrail();
        this._mhStepX(sigProp);
        this.y = curveY(this.x);
        return;
      }
      case 'stationary': {
        this._pushTrail();
        this._mhStepX(MH_SIGMA_STAT);
        this.y = curveY(this.x);

        // Let trails fade out across the stationary phase.
        const targetLen = Math.max(1, Math.round(MCMC_TRAIL_LEN * (1 - progress)));
        while (this.trail.length > targetLen) this.trail.pop();
        return;
      }
    }

    // idle / hover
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
let clickTime     = null;
let currentMode   = 'ballistic';

function choreographyState(now) {
  if (clickTime === null) return { phase: 'idle', progress: 0 };
  const t = now - clickTime;
  const phases = currentMode === 'metropolis' ? PHASES_METROPOLIS : PHASES_BALLISTIC;
  let start = 0;
  for (const p of phases) {
    if (t < start + p.dur) {
      return { phase: p.name, progress: (t - start) / p.dur };
    }
    start += p.dur;
  }
  const last = phases[phases.length - 1];
  return { phase: last.name, progress: 1 };
}

function drawParticles(now) {
  pc.clearRect(0, 0, PW, PH);
  const cx = PCX, cy = PCY;

  let shimmerGlobal = 0;
  if (shimmerActive) {
    const elapsed = now - shimmerStart;
    if (elapsed > 700) shimmerActive = false;
    else shimmerGlobal = Math.sin((elapsed / 700) * Math.PI);
  }

  const { phase, progress } = choreographyState(now);
  particles.forEach(p => p.update(now, hovered, phase, progress));

  // Brightness envelope
  let brightEnv = 0;
  if      (phase === 'scatter')    brightEnv = progress * 0.45;
  else if (phase === 'gather')     brightEnv = 0.45 + progress * 0.35;
  else if (phase === 'expand')     brightEnv = 0.80 + progress * 0.20;
  else if (phase === 'settle' ||
           phase === 'held')       brightEnv = 1.00;
  else if (phase === 'burnin')     brightEnv = 0.45 + progress * 0.50;
  else if (phase === 'stationary') brightEnv = 0.95 + progress * 0.05;

  // Trails (metropolis only — ballistic's trail array is always empty)
  for (const p of particles) {
    if (p.trail.length === 0) continue;
    for (let k = 0; k < p.trail.length; k++) {
      const pt   = p.trail[k];
      const fade = (p.trail.length - k) / p.trail.length;
      const a    = (p.baseAlpha * 0.85 * fade * fade).toFixed(3);
      pc.fillStyle = `rgba(255,40,30,${a})`;
      pc.beginPath();
      pc.arc(cx + pt.x, cy + pt.y, p.size * 0.45 * fade, 0, Math.PI * 2);
      pc.fill();
    }
  }

  // Connecting lines — suppressed during stochastic phases
  const NO_CONNECT = (phase === 'burnin' || phase === 'stationary');
  if (!NO_CONNECT) {
    pc.lineWidth = 0.4;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const maxD = hovered ? 55 : 80;
        if (dist < maxD) {
          const la        = (1 - dist / maxD) * (hovered ? 0.15 : 0.08);
          const shimBoost = shimmerActive ? shimmerGlobal * 0.3 : 0;
          const boost     = Math.max(shimBoost, brightEnv * 0.45);
          pc.strokeStyle = `rgba(255,${Math.round(20 + boost*220)},${Math.round(20 + boost*180)},${(la + boost*0.15).toFixed(3)})`;
          pc.beginPath();
          pc.moveTo(cx + a.x, cy + a.y);
          pc.lineTo(cx + b.x, cy + b.y);
          pc.stroke();
        }
      }
    }
  }

  // Dots
  const HOLD_BOOST = 1.5;
  for (const p of particles) {
    let effectiveAlpha = p.baseAlpha;
    let effectiveSize  = p.size;

    if (shimmerActive) {
      const elapsed = now - shimmerStart - p.shimmerDelay;
      if (elapsed > 0) {
        const t     = Math.min(elapsed / 500, 1);
        const boost = Math.sin(t * Math.PI) * 2.8;
        effectiveAlpha = Math.min(1, p.baseAlpha + boost * 0.55);
        effectiveSize  = p.size * (1 + boost * 0.35);
      }
    }

    if (brightEnv > 0) {
      const sustainedAlpha = Math.min(1, p.baseAlpha + HOLD_BOOST * 0.55 * brightEnv);
      const sustainedSize  = p.size * (1 + HOLD_BOOST * 0.35 * brightEnv);
      effectiveAlpha = Math.max(effectiveAlpha, sustainedAlpha);
      effectiveSize  = Math.max(effectiveSize,  sustainedSize);
    }

    const shimEnv = shimmerActive ? shimmerGlobal * 1.5 : 0;
    const glowEnv = 1 + Math.max(shimEnv, brightEnv * 1.4);

    pc.shadowBlur  = (5 + effectiveSize * 2) * glowEnv;
    pc.shadowColor = `rgba(255,20,10,${effectiveAlpha * 0.6})`;
    pc.fillStyle   = `rgba(255,40,30,${effectiveAlpha})`;
    pc.beginPath();
    pc.arc(cx + p.x, cy + p.y, effectiveSize, 0, Math.PI * 2);
    pc.fill();
  }
  pc.shadowBlur = 0;
}

/* ════════════════════════════════════════════════════════════════════════════
   ARC HELPERS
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

const CHOREOGRAPHY_MODES = ['ballistic', 'metropolis'];

let navigating = false;
cubeScene.addEventListener('click', () => {
  if (navigating) return;
  navigating = true;

  currentMode = CHOREOGRAPHY_MODES[Math.floor(Math.random() * CHOREOGRAPHY_MODES.length)];
  console.log('[splash] mode:', currentMode);

  particles.forEach(p => p.snapshotClick());
  clickTime     = performance.now();
  shimmerActive = true;
  shimmerStart  = performance.now();

  const total = currentMode === 'metropolis' ? TOTAL_METROPOLIS : TOTAL_BALLISTIC;
  setTimeout(() => {
    alignArcs(() => {
      fadeEl.classList.add('go');
      setTimeout(() => { window.location.href = 'main.html'; }, 520);
    });
  }, total);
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
