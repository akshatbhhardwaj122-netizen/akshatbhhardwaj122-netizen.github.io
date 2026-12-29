(() => { const root=document.documentElement,button=document.querySelector('.theme-toggle'); let stored;try{stored=localStorage.getItem('portfolio-theme')}catch{} if(stored==='light'||stored==='dark')root.dataset.theme=stored; const system=matchMedia('(prefers-color-scheme: dark)');function effective(){return root.dataset.theme|| (system.matches?'dark':'light')} function update(){if(!button)return;const dark=effective()==='dark';button.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');button.title=button.getAttribute('aria-label');button.querySelector('span').textContent=dark?'Light':'Dark';}if(button){button.hidden=false;update();button.addEventListener('click',()=>{root.dataset.theme=effective()==='dark'?'light':'dark';try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch{}update()});system.addEventListener?.('change',update)}const links=[...document.querySelectorAll('nav a[href^="#"]')];if('IntersectionObserver'in window){const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));links.find(a=>a.hash==='#'+entry.target.id)?.setAttribute('aria-current','location')}},{rootMargin:'-20% 0px -60% 0px'});sections.forEach(s=>observer.observe(s))}})();
(() => {
  const intro = document.querySelector('.intro-grid');
  const portrait = document.querySelector('.portrait');
  const title = document.querySelector('#name');
  const paragraph = document.querySelector('#about .big-copy');
  if (!intro || !portrait || !title || !paragraph) return;
  const image = portrait.querySelector('img');
  const desktop = matchMedia('(min-width:651px)');
  let start = 0, end = 0, introTop = 0, stickyTop = 0, queued = false;
  function positionPortrait() {
    queued = false;
    if (!desktop.matches) return;
    const next = Math.max(start, Math.min(end, scrollY + stickyTop - introTop));
    portrait.style.setProperty('--portrait-y', next + 'px');
  }
  function measure() {
    if (!desktop.matches) return;
    const introBox = intro.getBoundingClientRect();
    const titleBox = title.getBoundingClientRect();
    const paragraphBox = paragraph.getBoundingClientRect();
    const height = image.offsetHeight;
    if (!height) return;
    introTop = introBox.top + scrollY;
    start = Math.max(0, titleBox.top - introBox.top + title.offsetHeight / 2 - height / 2);
    end = Math.max(start, paragraphBox.top - introBox.top + paragraph.offsetHeight / 2 - height / 2);
    stickyTop = Math.max(90, Math.min(introTop + start, innerHeight - height - 24));
    positionPortrait();
  }
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(positionPortrait); }
  }, {passive:true});
  measure();
  document.fonts?.ready.then(measure);
  window.addEventListener('load', measure, {once:true});
  window.addEventListener('resize', measure);
  setTimeout(measure, 850);
})();
