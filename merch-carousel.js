(() => {
  const track = document.querySelector('.shirt-track');
  const controls = document.querySelector('.slide-dots');
  const status = document.querySelector('.slide-status');
  const slides = [...track.children];
  const dots = [...controls.querySelectorAll('button')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const artButton = document.querySelector('.artwork-link');
  const shopButton = document.querySelector('.shop-link');
  const dialog = document.querySelector('#art-sheet');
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
    const { name, shop } = slides[index].dataset;
    shopButton.href = shop;
    shopButton.setAttribute('aria-label', 'Shop on Printful: ' + name);
    artButton.setAttribute('aria-label', 'View artwork for ' + name);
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

  // Listen to touch events directly: iOS can cancel pointer events when
  // the browser claims a pan. Only take over clearly horizontal gestures.
  let swipe = null;
  const direction = (dx, dy) => {
    const x = Math.abs(dx), y = Math.abs(dy);
    if (x >= 8 && x > y * 1.2) return 'horizontal';
    if (y >= 8 && y >= x) return 'vertical';
    return null;
  };
  track.addEventListener('touchstart', event => {
    swipe = null;
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    swipe = { id: touch.identifier, x: touch.clientX, y: touch.clientY, start: index, axis: null };
  }, { passive: true });
  track.addEventListener('touchmove', event => {
    if (!swipe) return;
    if (event.touches.length !== 1) { swipe = null; return; }
    const touch = event.touches[0];
    if (touch.identifier !== swipe.id) return;
    swipe.axis ||= direction(touch.clientX - swipe.x, touch.clientY - swipe.y);
    if (swipe.axis === 'horizontal' && event.cancelable) event.preventDefault();
  }, { passive: false });
  track.addEventListener('touchend', event => {
    if (!swipe) return;
    const touch = Array.from(event.changedTouches).find(touch => touch.identifier === swipe.id);
    if (!touch) return;
    const { x, y, start, axis } = swipe;
    swipe = null;
    const dx = touch.clientX - x;
    const dy = touch.clientY - y;
    if (Math.abs(dx) >= 18 && (axis || direction(dx, dy)) === 'horizontal') {
      go(start + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });
  track.addEventListener('touchcancel', () => { swipe = null; }, { passive: true });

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
  window.addEventListener('resize', () => sync(false));
  window.addEventListener('pageshow', () => sync(false));
  sync(false);
  controls.hidden = false;
  shopButton.addEventListener('click', () => sync(false));

  if (typeof dialog.showModal === 'function') {
    const sheet = dialog.querySelector('.sheet');
    const artTitle = dialog.querySelector('#art-title');
    const artImage = dialog.querySelector('#design-image');
    let closing = false, closeTimer;
    artButton.hidden = false;
    artButton.addEventListener('click', () => {
      if (dialog.open) return;
      sync(false);
      const { name, art } = slides[index].dataset;
      artTitle.textContent = name;
      artImage.alt = name + ' artwork close-up';
      artImage.src = art;
      dialog.showModal();
      document.body.classList.add('sheet-open');
      sheet.scrollTop = 0;
    });
    function close() {
      if (!dialog.open || closing) return;
      if (reducedMotion.matches) { dialog.close(); return; }
      closing = true;
      dialog.classList.add('is-closing');
      closeTimer = setTimeout(() => dialog.close(), 160);
    }
    dialog.querySelector('.close').addEventListener('click', close);
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    let downOnBackdrop = false;
    dialog.addEventListener('pointerdown', event => { downOnBackdrop = event.target === dialog; });
    dialog.addEventListener('click', event => {
      if (downOnBackdrop && event.target === dialog) close();
      downOnBackdrop = false;
    });
    dialog.addEventListener('close', () => {
      clearTimeout(closeTimer);
      closing = false;
      dialog.classList.remove('is-closing');
      document.body.classList.remove('sheet-open');
      artButton.focus({ preventScroll: true });
    });
  }
})();
