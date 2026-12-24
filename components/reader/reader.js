// Full-screen story reader: the story is written out letter by letter
const Reader = (() => {
  const el = $('#reader'), text = $('#text'), prog = $('#prog');
  let current, follow = true;

  function open(s){
    current = s; follow = true;
    $('#rtitle').textContent = s.title;
    const rc = $('#rcover'); rc.hidden = !s.cover; rc.onerror = () => rc.hidden = true; if(s.cover) rc.src = s.cover;
    el.scrollTop = 0; el.classList.add('open');
    type(text, s.text.trim(), 25, () => {
      if(follow && text.offsetHeight > innerHeight * .6) el.scrollTop = el.scrollHeight;   // keep following the newest line
    });
  }
  function close(){ clearInterval(text.timer); text.classList.remove('typing'); el.classList.remove('open'); }
  const isOpen = () => el.classList.contains('open');

  ['wheel', 'touchstart', 'pointerdown'].forEach(n => el.addEventListener(n, () => follow = false, {passive: true}));
  el.addEventListener('scroll', () => { const m = el.scrollHeight - el.clientHeight; prog.style.width = (m > 0 ? el.scrollTop / m * 100 : 0) + '%'; });
  $('#back').onclick = close;
  $('#full').onclick = () => { clearInterval(text.timer); text.classList.remove('typing'); text.textContent = current.text.trim(); };
  $('#next').onclick = () => {
    const list = Home.shown(), i = (list.indexOf(current) + 1) % list.length;
    Home.goTo(i + 1); prog.style.width = '0'; open(list[i]);
  };
  addEventListener('keydown', e => e.key === 'Escape' && close());
  return {open, close, isOpen};
})();
