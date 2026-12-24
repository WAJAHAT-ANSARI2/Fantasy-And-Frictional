// Small helpers used everywhere
const $ = (s, root = document) => root.querySelector(s);

// Typewriter effect. onStep runs on every letter, onDone when finished.
function type(el, str, speed, onStep, onDone){
  clearInterval(el.timer);
  const chars = Array.from(str); let i = 0;
  el.textContent = '';
  if(!chars.length){ el.classList.remove('typing'); onDone && onDone(); return; }
  el.classList.add('typing');
  el.timer = setInterval(() => {
    el.textContent += chars[i++] || '';
    onStep && onStep();
    if(i >= chars.length){ clearInterval(el.timer); el.classList.remove('typing'); onDone && onDone(); }
  }, speed);
}
