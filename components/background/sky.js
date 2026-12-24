// Red light streaks flying past, the "warp" background
const Sky = (() => {
  const c = $('#sky'), x = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const dots = Array.from({length: 200}, () => ({a: Math.random()*7, r: Math.random()}));
  function size(){ c.width = innerWidth; c.height = innerHeight; }
  size(); addEventListener('resize', size);

  // v = how fast the cards are moving right now
  function draw(v){
    const R = Math.hypot(c.width, c.height) / 2;
    x.fillStyle = 'rgba(10,3,5,.35)'; x.fillRect(0, 0, c.width, c.height);
    dots.forEach(p => {
      const r0 = p.r; p.r += still ? 0 : .0008 + v*.8*p.r;
      if(p.r > 1) p.r = .03; if(p.r < .02) p.r = 1;
      const X = c.width/2, Y = c.height/2, C = Math.cos(p.a), S = Math.sin(p.a);
      x.strokeStyle = `rgba(255,${60+p.r*120},100,${p.r})`; x.lineWidth = p.r*2.5;
      x.beginPath(); x.moveTo(X+C*r0*R, Y+S*r0*R); x.lineTo(X+C*p.r*R+1, Y+S*p.r*R+1); x.stroke();
    });
  }
  return {draw, still};
})();
