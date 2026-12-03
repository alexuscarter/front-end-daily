"use strict";
const cards = [...document.querySelectorAll("[data-tabs]")];
const createTabs = (root) => {
  const tabList = root.querySelector('[role="tablist"]');
  const tabs = [...root.querySelectorAll('[role="tab"]')];

  const selectTab = (chosen) => {
    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", "false");
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      panel.hidden = true;
    });

    chosen.setAttribute("aria-selected", "true");
    chosen.setAttribute("tabindex", "0");
    const panel = document.getElementById(chosen.getAttribute("aria-controls"));
    panel.hidden = false;
  }; // end of selectedTab fn

  tabList.addEventListener("click", (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    selectTab(tab);
  });

  tabList.addEventListener("keydown", (e) => {
    const curIndex = tabs.indexOf(e.target);
    if (curIndex === -1) return;
  });
};

cards.forEach(createTabs);
