// Search bar + category buttons. Home listens with Search.onChange = ...
const Search = (() => {
  const state = {cat: 'All', q: ''};
  const CATS = ['All', ...new Set(STORIES.map(s => s.category).filter(Boolean))];
  const chips = $('#chips'), input = $('#search');
  let onChange = () => {}, timer;

  function drawChips(){
    chips.innerHTML = '';
    CATS.forEach(c => {
      const b = document.createElement('button');
      b.className = 'chip' + (c === state.cat ? ' on' : ''); b.textContent = c;
      b.onclick = () => { state.cat = c; drawChips(); onChange(); };
      chips.append(b);
    });
  }
  // Search by title or tag
  function matches(s){
    const q = state.q.trim().toLowerCase();
    return (state.cat === 'All' || s.category === state.cat) &&
      (!q || s.title.toLowerCase().includes(q) || (s.tags || []).some(t => t.toLowerCase().includes(q)));
  }
  const filtering = () => !!state.q.trim() || state.cat !== 'All';
  function setQuery(q){ input.value = q; state.q = q; onChange(); }
  function reset(){ state.cat = 'All'; state.q = ''; input.value = ''; drawChips(); onChange(); }

  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { state.q = input.value; onChange(); }, 200); });
  drawChips();
  return {matches, filtering, setQuery, reset, set onChange(f){ onChange = f; }};
})();
