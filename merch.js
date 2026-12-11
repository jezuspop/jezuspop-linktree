"use strict";
const dialog = document.querySelector("#art-sheet");
if (dialog && typeof dialog.showModal === "function") {
  const title = dialog.querySelector("#art-title");
  const image = dialog.querySelector("#design-image");
  const caption = dialog.querySelector("#design-caption");
  const gallery = dialog.querySelector(".gallery");
  const close = dialog.querySelector(".close");
  const buy = dialog.querySelector(".sheet-buy");
  const views = [...dialog.querySelectorAll("[data-view]")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let product, opener, closing = false, timer;
  function setView(view) {
    if (!product) return;
    const isArt = view === "art";
    gallery.dataset.view = view;
    image.src = isArt ? product.art : product.front;
    image.alt = isArt ? product.name + " artwork close-up" : product.name + ", front product mockup";
    caption.textContent = isArt ? "Original design artwork" : "Front product mockup";
    views.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === view)));
  }
  document.querySelectorAll(".product").forEach(card => {
    const button = card.querySelector(".detail-action");
    const name = card.querySelector("h2").textContent;
    button.setAttribute("aria-label", "View design for " + name);
    button.hidden = false;
    button.addEventListener("click", () => {
      if (dialog.open) return;
      opener = button;
      product = {name, art:card.dataset.art, front:card.querySelector("image").getAttribute("href")};
      title.textContent = name;
      buy.href = card.querySelector(".buy").href;
      setView("art");
      document.body.classList.add("sheet-open");
      dialog.showModal();
      dialog.querySelector(".sheet").scrollTop = 0;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (dialog.open && !closing) dialog.classList.add("is-visible");
      }));
    });
  });
  function finishClose() {
    if (!closing) return;
    clearTimeout(timer);
    if (dialog.open) dialog.close();
  }
  function dismiss() {
    if (!dialog.open || closing) return;
    closing = true;
    dialog.classList.remove("is-visible");
    if (reduce.matches) finishClose();
    else timer = setTimeout(finishClose, 260);
  }
  views.forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
  close.addEventListener("click", dismiss);
  dialog.addEventListener("cancel", event => {event.preventDefault();dismiss();});
  let downOnBackdrop = false;
  dialog.addEventListener("pointerdown", event => {downOnBackdrop = event.target === dialog;});
  dialog.addEventListener("click", event => {if (downOnBackdrop && event.target === dialog) dismiss();downOnBackdrop = false;});
  dialog.addEventListener("close", () => {
    clearTimeout(timer);
    closing = false;
    dialog.classList.remove("is-visible");
    document.body.classList.remove("sheet-open");
    opener?.focus({preventScroll:true});
  });
}
