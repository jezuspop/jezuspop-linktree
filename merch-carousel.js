(() => {
  const track = document.querySelector('.shirt-track');
  const shop = document.querySelector('.shop-link');
  const controls = document.querySelector('.slide-dots');
  const status = document.querySelector('.slide-status');
  const slides = [...track.children];
  const dots = [...controls.querySelectorAll('button')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = -1;
  let frame = 0;
  let announcement = 0;

  function sync(announce = true) {
    const center = track.scrollLeft + track.clientWidth / 2;
    const selected = slides.reduce((best, slide, i) => {
      const distance = node => Math.abs(node.offsetLeft + node.offsetWidth / 2 - center);
      return distance(slide) < distance(slides[best]) ? i : best;
    }, 0);
    if (selected === index) return;
    index = selected;
    const { name, product } = slides[index].dataset;
    shop.href = product;
    shop.setAttribute('aria-label', 'Shop on Printful: ' + name);
    dots.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    clearTimeout(announcement);
    if (announce) announcement = setTimeout(() => {
      status.textContent = name + ', shirt ' + (index + 1) + ' of ' + slides.length;
    }, 140);
  }

  function go(target) {
    const slide = slides[Math.min(slides.length - 1, Math.max(0, target))];
    track.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  track.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; sync(); });
  }, { passive: true });
  track.addEventListener('keydown', event => {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target);
  });
  dots.forEach((button, i) => button.addEventListener('click', () => go(i)));
  shop.addEventListener('click', () => sync(false));
  window.addEventListener('resize', () => sync(false));
  window.addEventListener('pageshow', () => sync(false));
  sync(false);
  controls.hidden = false;
})();
