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
  const artAssets = new Map();
  function fetchArt(src) {
    if (artAssets.has(src)) return;
    const asset = new Image();
    asset.fetchPriority = "low";
    asset.src = src;
    artAssets.set(src, asset);
  }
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
    const warm = () => {
      if (!navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType || "")) fetchArt(card.dataset.art);
    };
    button.addEventListener("pointerdown", warm, {once:true, passive:true});
    button.addEventListener("pointerenter", event => {if (event.pointerType === "mouse") warm();});
    button.setAttribute("aria-label", "View design for " + name);
    button.hidden = false;
    button.addEventListener("click", () => {
      if (dialog.open) return;
      opener = button;
      product = {name, art:card.dataset.art, front:card.dataset.front};
      title.textContent = name;
      const listing = card.querySelector(".buy");
      buy.href = listing.href;
      for (const attr of ["target", "rel"]) {
        if (listing.hasAttribute(attr)) buy.setAttribute(attr, listing.getAttribute(attr));
        else buy.removeAttribute(attr);
      }
      setView("art");
      document.body.classList.add("sheet-open");
      dialog.showModal();
      dialog.querySelector(".sheet").scrollTop = 0;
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
    if (reduce.matches || dialog.querySelector(".sheet").getAnimations?.().some(animation => animation.animationName === "sheet-in" && animation.playState === "running")) finishClose();
    else {
      dialog.classList.add("is-closing");
      timer = setTimeout(finishClose, 170);
    }
  }
  views.forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
  dialog.addEventListener("animationend", event => {
    if (event.animationName === "sheet-out") finishClose();
  });
  close.addEventListener("click", dismiss);
  dialog.addEventListener("cancel", event => {event.preventDefault();dismiss();});
  let downOnBackdrop = false;
  dialog.addEventListener("pointerdown", event => {downOnBackdrop = event.target === dialog;});
  dialog.addEventListener("click", event => {if (downOnBackdrop && event.target === dialog) dismiss();downOnBackdrop = false;});
  dialog.addEventListener("close", () => {
    clearTimeout(timer);
    closing = false;
    dialog.classList.remove("is-closing");
    document.body.classList.remove("sheet-open");
    opener?.focus({preventScroll:true});
  });
}
