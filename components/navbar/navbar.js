// Top bar: logo, site name, Home / About links
const Navbar = (() => {
  function goHome(e){ e.preventDefault(); About.toggle(false); Home.goTo(0); }
  function setActive(aboutOn){
    $('#navAbout').classList.toggle('on', aboutOn);
    $('#navHome').classList.toggle('on', !aboutOn);
  }
  function init(){
    $('#brandName').textContent = SITE_NAME;
    $('#brandBy').textContent = 'by ' + ABOUT.name;
    $('#home').onclick = goHome;
    $('#navHome').onclick = goHome;
    $('#navAbout').onclick = e => { e.preventDefault(); About.toggle(!About.isOpen()); };
  }
  return {init, setActive, goHome};
})();
