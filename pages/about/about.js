// About page: everything is read from ABOUT in data/data.js
const About = (() => {
  const el = $('#about');
  let closeTimer;

  function render(){
    const A = ABOUT, cats = new Set(STORIES.map(s => s.category)), tags = new Set(STORIES.flatMap(s => s.tags || []));
    let d = 0; const r = (c = '') => `class="rise ${c}" style="--d:${d++}"`;       // each block rises in one after another
    const initials = A.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    el.innerHTML = `<div class="wrap">
      <div ${r()}><div class="avatar-wrap"><div class="avatar"><div>${A.photo ? `<img src="${A.photo}" alt="${A.name}">` : initials}</div></div></div></div>
      <h1 ${r()}>${A.name}</h1>
      <p ${r('role')}>${A.role}</p>
      <div ${r('bio')}>${A.bio.map(p => `<p>${p}</p>`).join('')}</div>
      <div ${r('stats')}><div class="stat"><b>${STORIES.length}</b><span>Stories</span></div><div class="stat"><b>${cats.size}</b><span>Categories</span></div><div class="stat"><b>${tags.size}</b><span>Themes</span></div></div>
      ${A.loves && A.loves.length ? `<div ${r('loves')}>${A.loves.map(x => `<span class="tag">${x}</span>`).join('')}</div>` : ''}
      ${A.quote ? `<blockquote ${r()}>${A.quote}</blockquote>` : ''}
      ${A.links && A.links.length ? `<div ${r('alinks')}>${A.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>` : ''}
      <div ${r()}><button id="aboutBack">Back to stories</button></div></div>`;
    $('#aboutBack').onclick = Navbar.goHome;
  }

  const isOpen = () => el.classList.contains('open');
  function toggle(on){
    if(on === isOpen()) return;
    clearTimeout(closeTimer);
    if(on){
      const b = $('#navAbout').getBoundingClientRect();                  // the circle grows from the About button
      el.style.setProperty('--ox', b.left + b.width/2 + 'px'); el.style.setProperty('--oy', b.top + b.height/2 + 'px');
      el.classList.remove('closing'); el.scrollTop = 0;
    }else{
      el.classList.add('closing'); closeTimer = setTimeout(() => el.classList.remove('closing'), 1000);
    }
    el.classList.toggle('open', on);
    Navbar.setActive(on);
  }
  function init(){ render(); addEventListener('keydown', e => e.key === 'Escape' && toggle(false)); }
  return {init, toggle, isOpen};
})();
