"use strict";
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

const init = () => {
  if (isTouch) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cursor = document.querySelector(".cursor");
  const bentoCards = document.querySelectorAll(".card-bento");

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;

    if (event.target.closest(".card-bento")) {
      cursor.dataset.state = "card";
    } else if (event.target.closest("a")) {
      cursor.dataset.state = "link";
    } else {
      cursor.dataset.state = "default";
    }
  });

  const lerp = (from, to, amount) => from + (to - from) * amount;
  const ease = reduced ? 1 : 0.15; // reduced motion: jump; otherwise: 15%

  const tick = () => {
    currentX = lerp(currentX, targetX, ease); // from where it IS, to where it's GOING
    currentY = lerp(currentY, targetY, ease);
    cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(tick);
  };

  bentoCards.forEach((tile) => {
    const chip = tile.querySelector(".card-chip");

    tile.addEventListener("pointerenter", () => {
      tile.classList.add("is-hovering");
    });
    tile.addEventListener("pointerleave", () => {
      tile.classList.remove("is-hovering");
    });
    tile.addEventListener("pointermove", (event) => {
      const box = tile.getBoundingClientRect(); // its left, top, width and height in the window
      const insideX = event.clientX - box.left;
      const insideY = event.clientY - box.top;

      chip.style.transform = `translate(${insideX}px, ${insideY}px) translate(-50%, -50%)`;
    });
  });

  requestAnimationFrame(tick); // start the loop once
};

init();
