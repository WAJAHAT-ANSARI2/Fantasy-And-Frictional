// Noor: an animated SVG girl who waves and welcomes you every time the page loads
const Character = (() => {
  const SVG = `<svg viewBox="0 0 140 150" role="img" aria-label="Noor the storyteller. Tap to say hi">
<defs><radialGradient id="bookGlow"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
<g class="bob">
<path class="spark s1" d="M16 34l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#ffd27a"/>
<path class="spark s2" d="M124 112l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ff9db0"/>
<path class="spark s3" d="M120 20l1.8 4.5 4.5 1.8-4.5 1.8-1.8 4.5-1.8-4.5-4.5-1.8 4.5-1.8z" fill="#fff1ee"/>
<path d="M42 58C38 22 102 22 98 58L103 114Q70 124 37 114Z" fill="#1d0a16"/>
<path d="M44 150C44 114 54 97 70 97S96 114 96 150Z" fill="#ff2a4d"/>
<path d="M61 98l9 11 9-11" fill="none" stroke="#fff1ee" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="64" y="82" width="12" height="18" rx="5" fill="#f2c4a0"/>
<circle cx="70" cy="58" r="26" fill="#f6cfae"/>
<path d="M43 60C43 28 97 28 97 60C89 47 79 43 70 43C61 43 51 47 43 60Z" fill="#1d0a16"/>
<g class="eyes"><ellipse cx="60" cy="63" rx="3.4" ry="4.8" fill="#1d0a16"/><ellipse cx="80" cy="63" rx="3.4" ry="4.8" fill="#1d0a16"/><circle cx="61.2" cy="61.2" r="1.3" fill="#fff"/><circle cx="81.2" cy="61.2" r="1.3" fill="#fff"/></g>
<circle cx="51" cy="73" r="5" fill="#ff7b95" opacity=".45"/><circle cx="89" cy="73" r="5" fill="#ff7b95" opacity=".45"/>
<path d="M64 74q6 6.5 12 0" fill="none" stroke="#8a2a3a" stroke-width="2" stroke-linecap="round"/>
<path d="M97 42l13-9v18zM97 42L85 33v18z" fill="#ff2a4d" stroke="#c4143a" stroke-width="1.2" stroke-linejoin="round"/><circle cx="97" cy="42" r="3.6" fill="#c4143a"/>
<path d="M50 108L40 128" stroke="#ff2a4d" stroke-width="11" stroke-linecap="round"/>
<circle class="glow" cx="30" cy="126" r="26" fill="url(#bookGlow)"/>
<g transform="rotate(-10 30 126)"><rect x="13" y="113" width="34" height="26" rx="2" fill="#fff1ee" stroke="#c9989f"/><path d="M30 113v26M17 121h10M17 126h10M33 121h10M33 126h10" stroke="#d9a9b0" stroke-width="1.5"/></g>
<circle cx="44" cy="133" r="5.5" fill="#f6cfae"/>
<g class="wave"><path d="M90 106L100 93" stroke="#ff2a4d" stroke-width="11" stroke-linecap="round"/><path d="M100 93L113 76" stroke="#f6cfae" stroke-width="8" stroke-linecap="round"/><circle cx="114" cy="73" r="6" fill="#f6cfae"/></g>
</g></svg>`;

  const el = document.createElement('div');
  el.className = 'char';
  el.innerHTML = SVG + '<div class="bubble" dir="auto"><span></span></div>';
  const said = $('span', el);
  let n = 0, hiTimer;

  function hello(){
    const h = new Date().getHours();
    return h < 5 ? 'Still awake' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 21 ? 'Good evening' : 'Hello, night owl';
  }
  function say(line){
    type(said, line.replace('{hello}', hello()), 38);
    el.classList.remove('hi'); void el.offsetWidth; el.classList.add('hi');   // wave again
    clearTimeout(hiTimer); hiTimer = setTimeout(() => el.classList.remove('hi'), 4800);
  }
  // On every page load: pop in and welcome
  function greet(){ el.classList.add('pop'); n = 0; say(CHARACTER.lines[0]); }
  // Tap Noor to hear the next line
  $('svg', el).addEventListener('click', () => { n = (n + 1) % CHARACTER.lines.length; say(CHARACTER.lines[n]); });

  return {element: () => el, greet};
})();
