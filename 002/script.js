"use strict";

const cards = document.querySelectorAll("[data-tabs]");

const createTabs = (root) => {
  const tablist = root.querySelector('[role="tablist"]');
  const tabs = [...root.querySelectorAll('[role="tab"]')];

  const selectTab = (chosen) => {
    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", "false");
      tab.setAttribute("tabindex", "-1");
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      panel.hidden = true;
    });

    chosen.setAttribute("aria-selected", "true");
    chosen.setAttribute("tabindex", "0");
    const panel = document.getElementById(chosen.getAttribute("aria-controls"));
    panel.hidden = false;
  };

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    selectTab(tab);
  });

  tablist.addEventListener("keydown", (event) => {
    const currentIndex = tabs.indexOf(event.target);
    if (currentIndex === -1) return;

    const last = tabs.length - 1;
    let nextIndex;
    if (event.key === "ArrowLeft") {
      nextIndex = currentIndex === 0 ? last : currentIndex - 1;
    } else if (event.key === "ArrowRight") {
      nextIndex = currentIndex === last ? 0 : currentIndex + 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = last;
    } else {
      return;
    }

    const next = tabs[nextIndex];
    event.preventDefault();
    selectTab(next);
    next.focus();
  });
};

cards.forEach(createTabs);
