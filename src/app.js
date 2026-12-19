// app.js — the renderer. It may only display what story.json and engine.js
// say. It does not compute the story, it does not know the numbers, and it
// does not fetch anything at runtime.
//
// Three things to keep true if you fork this:
//   1. Scroll position -> progress -> resolve() -> pixels. Never the reverse.
//   2. Every printed number comes from a claim object, through formatClaim().
//   3. Nothing animates unless motion is allowed. The static route is not a
//      fallback bolted on at the end; it is the same story, printed.

import {
  beatAt, resolve, clamp01, smoothstep,
  formatClaim, auditClaims, fillTemplate,
} from './engine.js';

const STORY_URL = new URL('../story.json', import.meta.url).href;

const dom = {
  stage: document.getElementById('stage'),
  canvas: document.getElementById('scene'),
  chapter: document.getElementById('chapter'),
  counter: document.querySelector('.counter'),
  counterValue: document.getElementById('counter'),
  counterUnit: document.getElementById('counter-unit'),
  lede: document.getElementById('lede'),
  attrib: document.getElementById('attrib'),
  pct: document.getElementById('pct'),
  railList: document.getElementById('rail-list'),
  railFill: document.getElementById('rail-fill'),
  toggle: document.getElementById('text-toggle'),
  textRoute: document.getElementById('story-text'),
  textStandfirst: document.getElementById('text-standfirst'),
  textBeats: document.getElementById('text-beats'),
  textClaims: document.getElementById('text-claims'),
  textSources: document.getElementById('text-sources'),
  caseNo: document.getElementById('case-no'),
  textBack: document.getElementById('text-back'),
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  stage: dom.stage,
  story: null,
  beats: [],
  progress: 0,
  lastIndex: -1,
  shownValue: 0,
  textMode: false,
  dpr: 1,
  w: 0,
  h: 0,
};

// ── boot ────────────────────────────────────────────────────────────────────
boot();

async function boot() {
  let story;
  try {
    story = await fetchJson(STORY_URL);
  } catch (err) {
    fail(err);
    return;
  }

  const problems = auditClaims(story);
  if (problems.length) {
    fail(new Error('story.json was refused: ' + problems.join('; ')), story);
    return;
  }

  state.story = story;
  state.beats = story.beats;
  state.shownValue = Number(story.claims[story.anchor].value);
  dom.counterUnit.textContent = story.claims[story.anchor].unit || '';

  document.title = `${story.title} — CRP445 Long Scroll`;
  if (dom.caseNo) dom.caseNo.textContent = story.case;
  buildTextRoute(story);
  buildRail(story);

  dom.counterUnit.textContent = story.claims[story.anchor].unit || '';
  dom.toggle.addEventListener('click', () => setTextMode(!state.textMode));
  dom.textBack.addEventListener('click', () => setTextMode(false));

  // the static route is visible from the start when motion is not wanted
  if (reduced.matches) {
    setTextMode(true, { scroll: false });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  reduced.addEventListener('change', onMotionPreference);
  window.addEventListener('keydown', onKey);

  resize();
  onScroll();
  requestAnimationFrame(tick);
}

function fetchJson(url) {
  return fetch(url, { cache: 'no-store' }).then((r) => {
    if (!r.ok) throw new Error(`${url} returned ${r.status}`);
    return r.json();
  });
}

// The refusal (P00 answer 7). The stage is not drawn, no number is printed, and
// the reader still sees the title, the question and the rule that was broken.
function fail(err, story) {
  console.error(err);
  dom.chapter.textContent = (story && story.title) || 'This page cannot start';
  dom.lede.textContent = (story && story.question) ||
    'story.json did not load. The page never invents its own numbers.';
  dom.attrib.textContent = String(err && err.message ? err.message : err);
  dom.attrib.setAttribute('role', 'alert');
  if (story && dom.caseNo) dom.caseNo.textContent = story.case || '';
  dom.counter.style.opacity = '0';
  if (dom.canvas) dom.canvas.hidden = true;
}

// ── scroll → progress ───────────────────────────────────────────────────────
function onScroll() {
  const spacer = document.querySelector('.spacer');
  const top = window.scrollY;
  const travel = Math.max(1, spacer.offsetHeight - window.innerHeight);
  state.progress = clamp01(top / travel);
  dom.railFill.style.height = (state.progress * 100).toFixed(2) + '%';
  dom.pct.textContent = Math.round(state.progress * 100);
}

function onKey(e) {
  if (state.textMode) return;
  const jump = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1
    : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
  if (!jump) return;
  e.preventDefault();
  const spacer = document.querySelector('.spacer');
  const travel = Math.max(1, spacer.offsetHeight - window.innerHeight);
  const next = state.lastIndex + jump;
  const beat = state.beats[Math.min(state.beats.length - 1, Math.max(0, next))];
  if (beat) window.scrollTo({ top: beat.start * travel, behavior: 'smooth' });
}

// ── the render loop ─────────────────────────────────────────────────────────
let raf = 0;
function tick() {
  raf = requestAnimationFrame(tick);
  if (state.textMode || !state.story) return;
  if (reduced.matches) return;
  draw();
}

function draw() {
  const r = resolve(state.beats, state.progress);
  if (r.index !== state.lastIndex) {
    state.lastIndex = r.index;
    applyBeat(r);
  }
  renderScene(r);
  paintText(r);
}

function applyBeat(r) {
  const beat = state.beats[r.index];
  dom.chapter.textContent = beat.name;
  [...dom.railList.children].forEach((li, i) => {
    li.dataset.here = String(i === r.index);
  });
  dom.chapter.animate
    ? dom.chapter.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, easing: 'cubic-bezier(.22,.61,.36,1)' })
    : null;
  if (beat.claims && beat.claims.length) {
    dom.counterUnit.textContent = state.story.claims[beat.claims[0]].unit || '';
  }
}

function paintText(r) {
  const beat = state.beats[r.index];
  // A beat may print a claim, or nothing. If it prints nothing, the counter is
  // hidden rather than holding a stale number: a figure on screen must belong to
  // the beat the reader is looking at, or the whole rule collapses.
  const claimKey = beat.claims && beat.claims[0];
  const claim = claimKey ? state.story.claims[claimKey] : null;

  if (!claim) {
    dom.counterValue.textContent = '';
    dom.counterUnit.textContent = '';
    dom.counter.style.opacity = '0';
    dom.lede.textContent = beat.line || '';
    dom.attrib.textContent = fillTemplate(beat.attrib, state.story.claims);
    return;
  }
  dom.counter.style.opacity = '1';

  // A printed number is not an animation. It appears, exactly, and stays put.
  // Motion belongs to the scene; a number caught mid-tween is a number that is
  // wrong, and this page is not allowed to print a wrong number, ever.
  state.shownValue = Number(claim.value);
  dom.counterValue.textContent = formatNumber(state.shownValue, claimDigits(claim));
  dom.counterUnit.textContent = claim.unit || '';

  dom.lede.textContent = beat.line || '';
  dom.attrib.textContent = beat.attrib ? fillTemplate(beat.attrib, state.story.claims) : claim.label || '';
}

function claimDigits(claim) {
  if (Number.isInteger(claim.digits)) return claim.digits;
  return autoDigits(Number(claim.value));
}

function autoDigits(n) {
  const a = Math.abs(n);
  if (a >= 100) return 0;
  if (a >= 10) return 1;
  if (a >= 1) return 2;
  return 3;
}

function formatNumber(v, digits) {
  const [whole, frac] = v.toFixed(digits).split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009') + (frac ? '.' + frac : '');
}

// ── canvas ──────────────────────────────────────────────────────────────────
function resize() {
  const c = dom.canvas;
  if (!c) return;
  const w = state.stage.clientWidth;
  const h = state.stage.clientHeight;
  state.dpr = Math.min(2.5, window.devicePixelRatio || 1);
  c.width = Math.round(w * state.dpr);
  c.height = Math.round(h * state.dpr);
  state.w = w;
  state.h = h;
  if (state.story) draw();
}

function renderScene(r) {
  const c = dom.canvas;
  const g = c.getContext('2d');
  if (!g) return;
  g.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  g.clearRect(0, 0, state.w, state.h);

  const beat = state.beats[r.index];
  const scene = beat.scene || { kind: 'empty' };
  const fn = SCENES[scene.kind] || SCENES.empty;
  try {
    fn(g, { w: state.w, h: state.h, r, scene, story: state.story, t: performance.now() / 1000 });
  } catch (err) {
    // A broken scene must not take the page down with it.
    console.warn('scene error', scene.kind, err);
  }
}

/** Shared helpers for the scene painters. */
const ink = (a = 1) => `rgba(242,237,228,${a})`;
const gold = (a = 1) => `rgba(216,162,74,${a})`;
const FONT = (px) => `${px}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`;

// One band, the same length in every beat. The scale never changes: a scene may
// shade part of the band or mark a point on it, but it may not stretch, zoom or
// bend the axis. That is the card's trap, and this geometry is the guard.
function bandGeometry(w, h) {
  const x0 = Math.round(w * 0.08);
  const x1 = Math.round(w * 0.92);
  const bh = Math.max(14, Math.round(h * 0.035));
  const y = Math.round(h * 0.56);
  return { x0, x1, y, bh, len: x1 - x0 };
}

/** Claim value by key; a missing claim is an error, never a default. */
function claimValue(story, key) {
  const c = story.claims[key];
  if (!c || !Number.isFinite(Number(c.value))) throw new Error(`scene needs claim "${key}"`);
  return Number(c.value);
}

/** x for a moment "ma" million years ago, on the linear band. Today is x1. */
function xAgo(geo, story, ma) {
  const age = claimValue(story, 'earth.age_ma');
  return geo.x0 + (1 - ma / age) * geo.len;
}

function drawBand(g, geo, story) {
  g.fillStyle = ink(0.06);
  g.fillRect(geo.x0, geo.y - geo.bh / 2, geo.len, geo.bh);
  g.strokeStyle = ink(0.35);
  g.lineWidth = 1;
  g.strokeRect(geo.x0 + 0.5, geo.y - geo.bh / 2 + 0.5, geo.len - 1, geo.bh - 1);
  // end labels: the age comes from its claim, "Today" is a word, not a number
  g.fillStyle = ink(0.6);
  g.font = FONT(12);
  g.textBaseline = 'top';
  g.textAlign = 'left';
  g.fillText(formatClaim(story.claims['earth.age_ma']) + ' ago', geo.x0, geo.y + geo.bh / 2 + 10);
  g.textAlign = 'right';
  g.fillText('Today', geo.x1, geo.y + geo.bh / 2 + 10);
  g.textAlign = 'left';
}

/** Shade the band between two "Ma ago" moments, growing in with the beat. */
function shade(g, geo, story, fromMa, toMa, grow, colour) {
  const a = xAgo(geo, story, fromMa);
  const b = xAgo(geo, story, toMa);
  g.fillStyle = colour;
  g.fillRect(a, geo.y - geo.bh / 2, (b - a) * grow, geo.bh);
}

/** The hairline: drawn one pixel wide, which is far wider than its true width. */
function hairline(g, geo, story, label) {
  const x = Math.min(geo.x1 - 1, xAgo(geo, story, claimValue(story, 'earth.human_ma')));
  g.strokeStyle = gold(1);
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(Math.round(x) + 0.5, geo.y - geo.bh / 2 - 6);
  g.lineTo(Math.round(x) + 0.5, geo.y + geo.bh / 2 + 34);
  g.stroke();
  if (!label) return;
  g.textAlign = 'right';
  g.textBaseline = 'top';
  g.font = FONT(13);
  g.fillStyle = gold(1);
  g.fillText('Homo sapiens', geo.x1 - 8, geo.y + geo.bh / 2 + 30);
  g.font = FONT(12);
  g.fillStyle = ink(0.5);
  g.fillText('line drawn wider than its true width', geo.x1 - 8, geo.y + geo.bh / 2 + 50);
  g.textAlign = 'left';
}

// ── six scenes, one band. Every one is data-driven and safe at any size.
const SCENES = {
  // Beat 1: the empty band. The whole of Earth's history, nothing marked.
  empty(g, { w, h, story }) {
    drawBand(g, bandGeometry(w, h), story);
  },

  // Beat 2: the same band read as a tape, one tick per metre.
  ruler(g, { w, h, r, story }) {
    const geo = bandGeometry(w, h);
    drawBand(g, geo, story);
    const metres = claimValue(story, 'tape.metres');
    const shown = Math.round(metres * smoothstep(Math.min(1, r.local * 1.5)));
    for (let i = 0; i <= shown; i++) {
      const x = Math.round(geo.x0 + (i / metres) * geo.len) + 0.5;
      const tall = i % 10 === 0;
      g.strokeStyle = ink(tall ? 0.55 : 0.22);
      g.beginPath();
      g.moveTo(x, geo.y - geo.bh / 2);
      g.lineTo(x, geo.y - geo.bh / 2 + (tall ? geo.bh : geo.bh * 0.4));
      g.stroke();
    }
  },

  // Beat 3 and 4: shade a span named by two claims (Ma ago, from and to).
  shade(g, { w, h, r, scene, story }) {
    const geo = bandGeometry(w, h);
    drawBand(g, geo, story);
    const from = claimValue(story, scene.from);
    const to = scene.to ? claimValue(story, scene.to) : 0;
    shade(g, geo, story, from, to, smoothstep(Math.min(1, r.local * 2)), ink(0.28));
  },

  // Beat 5: the hairline, labelled, at the true position of 0.30 Ma ago.
  hairline(g, { w, h, story }) {
    const geo = bandGeometry(w, h);
    drawBand(g, geo, story);
    hairline(g, geo, story, true);
  },

  // Beat 6: the same band and hairline; the anchor number is the masthead's.
  coda(g, { w, h, story }) {
    const geo = bandGeometry(w, h);
    drawBand(g, geo, story);
    hairline(g, geo, story, false);
  },
};

// ── text route ──────────────────────────────────────────────────────────────
function buildTextRoute(story) {
  dom.textStandfirst.textContent = [story.question, fillTemplate(story.standfirst, story.claims)].filter(Boolean).join(' ');
  dom.textBeats.innerHTML = '';
  for (const b of story.beats) {
    const li = document.createElement('li');
    const t = document.createElement('b');
    t.textContent = b.name;
    li.append(t, document.createTextNode(b.line || ''));
    if (b.attrib) {
      const note = document.createElement('small');
      note.textContent = ' ' + fillTemplate(b.attrib, story.claims);
      li.append(note);
    }
    dom.textBeats.append(li);
  }

  dom.textClaims.innerHTML = '';
  for (const [key, claim] of Object.entries(story.claims)) {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = claim.label || key;
    const dd = document.createElement('dd');
    dd.textContent = formatClaim(claim);
    if (claim.source) {
      const em = document.createElement('em');
      em.textContent = claim.source;
      dd.append(em);
    }
    row.append(dt, dd);
    dom.textClaims.append(row);
  }

  dom.textSources.textContent = story.sources || '';
}

function buildRail(story) {
  dom.railList.innerHTML = '';
  for (const b of story.beats) {
    const li = document.createElement('li');
    li.textContent = b.name;
    dom.railList.append(li);
  }
}

// ── text mode ───────────────────────────────────────────────────────────────
function setTextMode(on, opts = {}) {
  state.textMode = on;
  dom.toggle.setAttribute('aria-pressed', String(on));
  dom.toggle.textContent = on ? 'Read as scroll' : 'Read as text';
  dom.textRoute.hidden = !on;
  dom.stage.style.display = on ? 'none' : '';
  const spacer = document.querySelector('.spacer');
  if (spacer) spacer.style.display = on ? 'none' : '';
  if (on && opts.scroll !== false) {
    dom.textRoute.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
  } else if (!on) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onScroll();
  }
}

function onMotionPreference() {
  if (reduced.matches) setTextMode(true, { scroll: false });
  else resize();
}
