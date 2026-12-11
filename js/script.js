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

// Аккордеон — одновременно открыт только один пункт
function initAccordion() {
  const accordions = document.querySelectorAll("[data-accordion]");

  accordions.forEach((accordion) => {
    const buttons = accordion.querySelectorAll("[data-accordion-button]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const content = item.querySelector("[data-accordion-content]");
        const willOpen = button.getAttribute("aria-expanded") !== "true";

        // сначала закрываем все
        buttons.forEach((otherButton) => {
          const otherItem = otherButton.closest(".accordion-item");
          const otherContent = otherItem.querySelector("[data-accordion-content]");
          const otherSpan = otherButton.querySelector("span");

          otherButton.setAttribute("aria-expanded", "false");
          if (otherSpan) {
            otherSpan.textContent = "+";
          }
          otherItem.classList.remove("is-open");
          otherContent.hidden = true;
        });

        // если кликнули по закрытому — открываем
        if (willOpen) {
          button.setAttribute("aria-expanded", "true");
          const span = button.querySelector("span");
          if (span) {
            span.textContent = "−";
          }
          item.classList.add("is-open");
          content.hidden = false;
        }
      });
    });
  });
}

// Слайдер
function initSlider() {
  const sliders = document.querySelectorAll("[data-slider]");

  sliders.forEach((slider) => {
    const slides = slider.querySelectorAll("[data-slide]");
    const prevButton = slider.querySelector("[data-slider-prev]");
    const nextButton = slider.querySelector("[data-slider-next]");
    const counter = slider.querySelector("[data-slider-counter]");

    if (!slides.length || !prevButton || !nextButton || !counter) return;

    let currentIndex = 0;

    function showSlide(index) {
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== currentIndex;
      });

      const current = (currentIndex + 1).toString().padStart(2, "0");
      const total = slides.length.toString().padStart(2, "0");
      counter.textContent = `${current} / ${total}`;
      console.log("slide:", currentIndex);
    }

    prevButton.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });

    showSlide(currentIndex);
  });
}

initMenu();
initTabs();
initAccordion();
initSlider();
