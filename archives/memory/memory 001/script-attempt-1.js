"use strict";
const cards = [...document.querySelectorAll("[data-tabs]")];
const createTabs = (root) => {
  const tabList = root.querySelector('[role="tablist"]');
  const tabs = [...root.querySelectorAll('[role="tab"]')];

  const selectedTab = (chosen) => {
    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", "false");
      const panel = document.getElementById(
        chosen.getAttribute("aria-controls"),
      );
      panel.hidden = true;
    });
  }; // end of selectedTab fn
}; //end off fn

cards.forEach(createTabs);
