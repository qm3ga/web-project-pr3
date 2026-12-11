"use strict";

const status = document.querySelector("[data-js-status]");

if (status) {
  status.textContent = "JavaScript подключен";
  status.classList.add("status--ready");
}

// Меню
function initMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");

  if (!button || !menu) return;

  const label = button.querySelector(".menu-toggle__label");

  function closeMenu() {
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
    if (label) {
      label.textContent = "Menu";
    }
  }

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));

    if (label) {
      if (isOpen) {
        label.textContent = "Close";
      } else {
        label.textContent = "Menu";
      }
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
}

// Табы
function initTabs() {
  const tabsBlocks = document.querySelectorAll("[data-tabs]");

  tabsBlocks.forEach((tabsBlock) => {
    const tabs = tabsBlock.querySelectorAll("[data-tab]");
    const panels = tabsBlock.querySelectorAll("[data-panel]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
          const isActive = item === tab;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach((panel) => {
          if (panel.dataset.panel === target) {
            panel.hidden = false;
          } else {
            panel.hidden = true;
          }
        });
      });
    });
  });
}

initMenu();
initTabs();
