const hero = document.querySelector('.hero');
const stage = hero.parentElement;
const title = document.querySelector('h1');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const widePointer = matchMedia('(hover: hover) and (min-width: 768px)');

const letters = [];
title.setAttribute('aria-label','Play with Putty');
let letterIndex = 0;
for (const line of title.children) {
  line.setAttribute('aria-hidden','true');
  line.replaceChildren(...Array.from(line.textContent,character => {
    const index = letterIndex++;
    const glyph = document.createElement('span');
    glyph.className = `glyph${index % 4 === 1 ? ' serif' : ''}`;
    glyph.dataset.letter = character;
    const paint = document.createElement('span');
    paint.className = 'glyph-paint';
    paint.textContent = character;
    glyph.append(paint);
    glyph.addEventListener('pointerenter',() => {
      if (!widePointer.matches || reduceMotion.matches || character === ' ') return;
      glyph.style.setProperty('--edit-color',['#4ade80','#f87171','#60a5fa','#f472b6','#a78bfa','#facc15'][index % 6]);
      glyph.style.setProperty('--angle',`${index % 2 === 0 ? 12 : -12}deg`);
      glyph.classList.add('editing');
    });
    glyph.addEventListener('pointerleave',() => glyph.classList.remove('editing'));
    letters.push({node:glyph,paint,x:0,y:0});
    return glyph;
  }));
}

const highlight = document.querySelector('.highlight');
highlight.replaceChildren(...Array.from(highlight.textContent,character => {
  const span = document.createElement('span');
  span.textContent = character;
  return span;
}));
const highlightLetters = [...highlight.children];
let waving = false;
let wave = 0;
highlight.addEventListener('pointerenter',() => { waving = widePointer.matches && !reduceMotion.matches; });
highlight.addEventListener('pointerleave',() => { waving = false; });

const cursorNodes = [...document.querySelectorAll('.cursor-person')];
const agents = [[200,150,.2,.2],[600,200,-.2,-.2],[500,400,.1,-.1]].map(
  ([x,y,vx,vy],i) => ({x,y,vx,vy,node:cursorNodes[i]}),
);
let point = {x:0,y:0,rawX:0,rawY:0};
let frame = 0;
let lastTime;
let active = true;

function paint(now) {
  frame = 0;
  if (!active || !widePointer.matches || reduceMotion.matches || document.hidden) { lastTime = undefined; return; }
  const dt = Math.min(lastTime === undefined ? 1/60 : (now-lastTime)/1000,.05);
  lastTime = now;
  const seconds = now/1000;
  const rect = hero.getBoundingClientRect();
  for (const [index,agent] of agents.entries()) {
    const rate = .5+index*.2;
    const radius = 20+index*10;
    const tx = point.x+Math.sin(seconds*rate+index)*radius;
    const ty = point.y+Math.cos(seconds*rate*.8+index)*radius;
    const pull = 3e-4+index*1e-4;
    agent.vx = (agent.vx+(tx-agent.x)*pull+Math.sin(seconds*.5+index)*.01)*.97;
    agent.vy = (agent.vy+(ty-agent.y)*pull+Math.cos(seconds*.3+index)*.01)*.97;
    agent.x += agent.vx;
    agent.y += agent.vy;
    if (agent.x < 80 || agent.x > innerWidth-80) {
      agent.x = Math.max(80,Math.min(innerWidth-80,agent.x));
      agent.vx *= -.4;
    }
    if (agent.y < 80 || agent.y > 720) {
      agent.y = Math.max(80,Math.min(720,agent.y));
      agent.vy *= -.4;
    }
  }
  const mix = 1-Math.exp(-dt/.12);
  for (const letter of letters) {
    const box = letter.node.getBoundingClientRect();
    const x = box.left+box.width/2-rect.left;
    const y = box.top+box.height/2-rect.top;
    let dx = point.rawX*.15;
    let dy = point.rawY*.3;
    for (const agent of agents) {
      const ax = agent.x-x, ay = agent.y-y;
      const distance = Math.hypot(ax,ay);
      if (distance > 0 && distance < 150) {
        const strength = (1-distance/150)*30/distance;
        dx += ax*strength;
        dy += ay*strength;
      }
    }
    if (letter.node.matches('.editing')) dy = 0;
    letter.x += (dx-letter.x)*mix;
    letter.y += (dy-letter.y)*mix;
  }
  for (const agent of agents) agent.node.style.transform = `translate3d(${agent.x}px,${agent.y}px,0)`;
  for (const letter of letters) letter.paint.style.translate = `${letter.x}px ${letter.y}px`;
  wave += ((waving ? 1 : 0)-wave)*(1-Math.exp(-dt/.1));
  highlight.classList.toggle('waving',waving);
  highlightLetters.forEach((span,i) => {
    span.style.transform = `translateY(${Math.sin(seconds*6.667+i*.8)*23.5*wave}px)`;
  });
  requestFrame();
}
function requestFrame() { if (!frame) frame = requestAnimationFrame(paint); }
window.addEventListener('pointermove',event => {
  if (event.pointerType === 'touch' || !widePointer.matches || reduceMotion.matches) return;
  const rect = hero.getBoundingClientRect();
  const x = Math.floor(event.clientX), y = Math.floor(event.clientY);
  point = {x:x-rect.left,y:y-rect.top,rawX:(x/innerWidth-.5)*40,rawY:(y/innerHeight-.5)*40};
  requestFrame();
},{passive:true});

const masthead = document.querySelector('.masthead');
const features = document.querySelector('.features');
const about = document.querySelector('.about');
const cue = document.querySelector('.scroll-cue');
let scrollFrame = 0;
function scrollPaint() {
  scrollFrame = 0;
  active = about.getBoundingClientRect().top > -hero.offsetHeight;
  masthead.classList.toggle('dark',features.getBoundingClientRect().top < innerHeight*.8);
  const progress = Math.min(1,Math.max(0,scrollY/innerHeight));
  stage.style.setProperty('--hero-scale',String(reduceMotion.matches ? 1 : 1-progress*.4));
  stage.style.setProperty('--hero-opacity',String(reduceMotion.matches ? 1 : 1-progress*.2));
  requestFrame();
}
addEventListener('scroll',() => { if (!scrollFrame) scrollFrame = requestAnimationFrame(scrollPaint); },{passive:true});
addEventListener('resize',scrollPaint,{passive:true});
const goAbout = event => {
  event.preventDefault();
  about.scrollIntoView({behavior:reduceMotion.matches ? 'instant' : 'smooth'});
};
cue.addEventListener('click',goAbout);

const reveal = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) if (isIntersecting) {
    target.dataset.reveal = 'shown';
    reveal.unobserve(target);
  }
},{rootMargin:'0px 0px 250px 0px'});
document.querySelectorAll('.story h2,.story p,.feature').forEach(node => {
  node.dataset.reveal = 'waiting';
  reveal.observe(node);
});

const history = document.querySelector('.history-demo');
const versions = [...history.querySelectorAll('.history-item')];
let version = versions.length-1;
function nextVersion() {
  versions[version].classList.remove('active');
  version = (version+1)%versions.length;
  versions[version].classList.add('active');
  history.style.setProperty('--scroll-thumb',`${version*11}px`);
}
history.addEventListener('pointerenter',nextVersion);
history.addEventListener('focus',nextVersion);
const cta = document.querySelector('.hero-cta');
const accents = ['#4ade80','#f472b6','#60a5fa','#f87171','#facc15','#a78bfa'];
let accent = 0;
cta.addEventListener('pointerenter',() => {
  accent = (accent + 1 + Math.floor(Math.random() * (accents.length - 1))) % accents.length;
  cta.style.setProperty('--accent',accents[accent]);
});
let historyTimer;
function updatePointer() {
  if (reduceMotion.matches || !widePointer.matches) {
    waving = false;
    wave = 0;
    for (const letter of letters) {
      letter.x = letter.y = 0;
      letter.node.classList.remove('editing');
      letter.paint.style.removeProperty('translate');
    }
    highlightLetters.forEach(node => node.style.removeProperty('transform'));
    highlight.classList.remove('waving');
  }
  requestFrame();
}
function updateMotion() {
  clearInterval(historyTimer);
  if (!reduceMotion.matches) {
    historyTimer = setInterval(() => { if (!history.matches(':hover,:focus-visible')) nextVersion(); },1800);
  }
  updatePointer();
  scrollPaint();
}
reduceMotion.addEventListener('change',updateMotion);
widePointer.addEventListener('change',updatePointer);
document.addEventListener('visibilitychange',requestFrame);
updateMotion();
