"use strict";

const accordion = document.querySelector(".accordion");

accordion.addEventListener("click", (e) => {
  const closestBtn = e.target.closest(".question-button");
  if (!closestBtn) return;
  const isOpen = closestBtn.getAttribute("aria-expanded") === "true";
  accordion.querySelectorAll(".question-button").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
  closestBtn.setAttribute("aria-expanded", !isOpen);
});
