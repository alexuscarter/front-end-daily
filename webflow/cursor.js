"use strict";
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

const init = () => {
  if (isTouch) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  //custom cursor

  const cursor = document.querySelector(".cursor");
  const workCards = document.querySelectorAll("[data-cursor-card]");

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener("pointermove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;

    if (e.target.closest("[data-cursor-card]")) {
      cursor.dataset.state = "card";
    } else if (e.target.closest("a")) {
      cursor.dataset.state = "link";
    } else {
      cursor.dataset.state = "default";
    }
  });
  const lerp = (from, to, amount) => from + (to - from) * amount;
  const ease = reduced ? 1 : 0.2;

  const tick = () => {
    currentX = lerp(currentX, targetX, ease);
    currentY = lerp(currentY, targetY, ease);
    cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(tick);
  };

  workCards.forEach((card) => {
    const chip = card.querySelector("[data-cursor-chip]");

    let tarX = 0;
    let tarY = 0;
    let curX = 0;
    let curY = 0;

    const chipTick = () => {
      curX = lerp(curX, tarX, ease);
      curY = lerp(curY, tarY, ease);
      chip.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
      requestAnimationFrame(chipTick);
    };

    card.addEventListener("pointermove", (e) => {
      const box = card.getBoundingClientRect();
      //measure the pointer from the card's corner:
      tarX = e.clientX - box.left;
      tarY = e.clientY - box.top;
    });

    card.addEventListener("pointerenter", (e) => {
      const box = card.getBoundingClientRect();
      curX = e.clientX - box.left;
      curY = e.clientY - box.top;
      tarX = e.clientX - box.left;
      tarY = e.clientY - box.top;
      card.classList.add("is-hovering");
    });

    card.addEventListener("pointerleave", (e) => {
      card.classList.remove("is-hovering");
    });

    requestAnimationFrame(chipTick);
    // end of for each loop
  });
  requestAnimationFrame(tick);
  // end of init
};

init();
