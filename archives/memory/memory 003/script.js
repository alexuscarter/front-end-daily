"use strict";

// 1. Is this a touch device? (matchMedia, store true/false)
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
// 2. Is reduced motion on? (matchMedia, store true/false)
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// 3. Wrap everything below in an init function that stops early on touch

const init = () => {
  if (isTouch) return;

  // 4. Grab the dot

  const cursor = document.querySelector(".cursor");
  // 5. Four numbers: target x/y and current x/y, all starting at 0

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  // 6. On pointermove (on window): update the TARGET x/y from the event

  window.addEventListener("pointermove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  // 7. A lerp function: from + (to - from) * amount

  const lerp = (from, to, amount) => from + (to - from) * amount;
  // 8. The ease: 1 if reduced motion, otherwise something small like 0.2

  const ease = reduced ? 1 : 0.2;

  // 9. A tick function:
  //    - move current x toward target x with lerp (same for y)
  //    - write current x/y into the dot's transform
  //    - ask for the next frame

  const tick = () => {
    currentX = lerp(currentX, targetX, ease);
    currentY = lerp(currentY, targetY, ease);
    cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(tick);
  };
  // 10. Start the loop
  requestAnimationFrame(tick);
};

init();
// 11. Call init
