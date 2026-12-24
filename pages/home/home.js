// Home page: the 3D tunnel. Drag, swipe, scroll or use arrow keys to fly from card to card.
const Home = (() => {
  const world = $('#world'), GAP = 1100;
  let items = [], cards = [], pos = 0, goal = 0, active = -1, last = null, moved = false, dist = 0;
  const clamp = v => Math.max(0, Math.min(items.length - 1, v));

  // (Re)build all cards. Called at start and whenever the search / category changes.
  function build(){
    world.innerHTML = '';
    const list = STORIES.filter(Search.matches), filtering = Search.filtering();
    items = [{home: true}, ...list];
    cards = items.map(s => {
      const k = s.home
        ? StoryCard.createHome({count: list.length, filtering, onStart: () => goal = 1, onClear: Search.reset})
        : StoryCard.create(s, {onOpen: Reader.open, dragged: () => moved});
      world.append(k.d); return k;
    });
    pos = 0; goal = (filtering && list.length) ? 1 : 0; active = -1;     // after a search, fly straight to the first result
  }

  // ----- controls -----
  world.addEventListener('wheel', e => { goal = clamp(goal + e.deltaY/600); clearTimeout(world.w); world.w = setTimeout(() => goal = Math.round(goal), 180); }, {passive: true});
  world.onpointerdown = e => { last = e.clientY; dist = 0; moved = false; };
  addEventListener('pointermove', e => {
    if(last === null) return;
    const d = last - e.clientY; last = e.clientY; dist += d;
    if(Math.abs(dist) > 8) moved = true;
    goal = clamp(goal + d/300);
  });
  function release(){
    if(last === null) return; last = null;
    if(moved) goal = clamp(Math.abs(dist) > 40 ? (dist > 0 ? Math.ceil(goal) : Math.floor(goal)) : Math.round(goal));
  }
  addEventListener('pointerup', release); addEventListener('pointercancel', release);
  addEventListener('keydown', e => {
    if(Reader.isOpen() || About.isOpen() || e.target.matches('input')) return;
    if(e.key === 'ArrowUp' || e.key === 'ArrowDown') goal = clamp(Math.round(goal) + (e.key === 'ArrowDown' ? 1 : -1));
  });

  // ----- animation loop -----
  function frame(){
    const old = pos; pos += (goal - pos) * (Sky.still ? 1 : .08); if(Math.abs(goal - pos) < .002) pos = goal;
    Sky.draw(Sky.still ? 0 : pos - old);
    cards.forEach((k, i) => {
      const z = (pos - i) * GAP, o = z > 0 ? 1 - z/450 : 1 + z/(GAP*1.4);
      k.d.style.transform = `translateZ(${z}px) rotateY(${(i-pos)*(i%2?28:-28)}deg) rotateZ(${(i-pos)*5}deg)`;
      k.d.style.opacity = Math.max(0, o); k.d.style.zIndex = 1000 - i;
      k.d.style.visibility = o > 0 ? 'visible' : 'hidden';
      k.d.style.pointerEvents = Math.abs(pos - i) < .5 ? 'auto' : 'none';
    });
    const n = Math.round(pos);
    if(n !== active && Math.abs(pos - n) < .25){            // a new card arrived: write its title
      active = n; const k = cards[n];
      k.before && k.before();
      type(k.t, k.title, 80, null, k.after);
    }
    requestAnimationFrame(frame);
  }

  function init(){ Search.onChange = build; build(); frame(); }
  return {init, goTo: i => goal = clamp(i), shown: () => items.slice(1)};
})();
