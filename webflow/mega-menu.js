"use strict";

const initMegaMenu = () => {
  // 1. Find the nav. If it isn't on the page, stop.
  const megaMenu = document.querySelector("[data-mega-menu]");
  if (!megaMenu) return;

  // 2. All the triggers, as a real array
  const navTriggers = [...megaMenu.querySelectorAll(".nav_trigger")];

  // 3. Helper: give it a trigger, get its panel back
  const getPanel = (trigger) => {
    const panel = document.getElementById(
      trigger.getAttribute("aria-controls"),
    );
    return panel;
  };

  // 4. closeAll: your code, now using getPanel
  const closeAll = () => {
    navTriggers.forEach((button) => {
      button.setAttribute("aria-expanded", "false");
      getPanel(button).hidden = true;
    });
  };

  // 5. open(trigger)
  const open = (selected) => {
    // TODO: close everything
    closeAll();
    // TODO: set THIS trigger's aria-expanded to "true"
    selected.setAttribute("aria-expanded", "true");
    // TODO: show THIS trigger's panel (getPanel + hidden)
    getPanel(selected).hidden = false;
  };

  // Start closed
  closeAll();

  // 6. One click listener on the whole nav
  megaMenu.addEventListener("click", (e) => {
    // TODO: find the trigger that was clicked:
    //
    const clicked = e.target.closest(".nav_trigger");
    // TODO: if there isn't one, stop
    if (!clicked) return;

    // TODO: if its aria-expanded is "true", closeAll()
    if (clicked.getAttribute("aria-expanded") === "true") {
      closeAll();
    } else {
      open(clicked);
    }
  });

  // 7. Escape: later

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;

    const openTrigger = navTriggers.find((trigger) => {
      return trigger.getAttribute("aria-expanded") === "true";
    });

    if (!openTrigger) return;
    closeAll();
    openTrigger.focus();
  });
  // 8. Click outside: later

  document.addEventListener("click", (e) => {
    const insideNav = e.target.closest("[data-mega-menu]");
    if (insideNav) return;
    closeAll();
  });
};

initMegaMenu();
