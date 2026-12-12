(() => {
  const dialog = document.querySelector('#art-sheet');
  if (typeof dialog?.showModal !== 'function') return;
  const sheet = dialog.querySelector('.sheet');
  const title = dialog.querySelector('#art-title');
  const image = dialog.querySelector('#design-image');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let opener, closing = false, closeTimer, downOnBackdrop = false;

  document.querySelectorAll('.shirt-card').forEach(card => {
    const button = card.querySelector('.artwork-link');
    button.hidden = false;
    button.addEventListener('click', () => {
      if (dialog.open) return;
      const { name, art } = card.dataset;
      opener = button;
      title.textContent = name;
      image.alt = name + ' artwork close-up';
      image.src = art;
      dialog.showModal();
      document.body.classList.add('sheet-open');
      sheet.scrollTop = 0;
    });
  });

  function dismiss() {
    if (!dialog.open || closing) return;
    if (reduceMotion.matches) { dialog.close(); return; }
    closing = true;
    dialog.classList.add('is-closing');
    closeTimer = setTimeout(() => dialog.close(), 160);
  }

  dialog.querySelector('.close').addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  dialog.addEventListener('pointerdown', event => { downOnBackdrop = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (downOnBackdrop && event.target === dialog) dismiss();
    downOnBackdrop = false;
  });
  dialog.addEventListener('close', () => {
    clearTimeout(closeTimer);
    closing = false;
    dialog.classList.remove('is-closing');
    document.body.classList.remove('sheet-open');
    opener?.focus({ preventScroll: true });
  });
})();
