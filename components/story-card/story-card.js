// Builds the cards: one for each story, plus the Home card (with Noor and the tagline)
const StoryCard = {
  create(s, {onOpen, dragged}){
    const d = document.createElement('div'); d.className = 'card';
    const t = document.createElement('h2'); t.dir = 'auto';
    const b = document.createElement('button'); b.textContent = 'Read story'; b.onclick = () => onOpen(s);
    d.onclick = e => { if(!dragged() && e.target !== b) onOpen(s); };
    d.append(t);
    if(s.tags && s.tags.length){
      const tg = document.createElement('div'); tg.className = 'tags';
      s.tags.forEach(x => {
        const sp = document.createElement('span'); sp.className = 'tag'; sp.textContent = '#' + x;
        sp.onclick = e => { e.stopPropagation(); Search.setQuery(x); };
        tg.append(sp);
      });
      d.append(tg);
    }
    d.append(b);
    if(s.category){ const bd = document.createElement('span'); bd.className = 'badge'; bd.textContent = s.category; d.append(bd); }
    if(s.cover){
      d.classList.add('has-cover');
      const im = new Image(); im.className = 'cover'; im.alt = ''; im.draggable = false;
      im.onerror = () => { im.remove(); d.classList.remove('has-cover'); };
      im.src = s.cover; d.prepend(im);
    }
    return {d, t, title: s.title};
  },

  createHome({count, filtering, onStart, onClear}){
    const d = document.createElement('div'); d.className = 'card home';
    const t = document.createElement('h2'); t.dir = 'auto';
    const tag = document.createElement('p'); tag.className = 'tagline';
    const st = document.createElement('p'); st.className = 'status'; st.hidden = !filtering;
    st.textContent = count ? `${count} ${count == 1 ? 'story' : 'stories'} found` : 'No story found. Try another word.';
    const b = document.createElement('button');
    if(count){ b.textContent = 'Start the journey'; b.onclick = onStart; } else { b.textContent = 'Clear search'; b.onclick = onClear; }
    d.append(t, tag, st, b);
    return {
      d, t, title: SITE_NAME,
      before: () => { tag.textContent = ''; },                               // when the card arrives...
      after:  () => type(tag, TAGLINE, 28)                                   // ...the tagline is written under the title
    };
  }
};
