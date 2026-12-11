"use strict";
 
const preparedComponents = document.querySelectorAll("[data-js]");
const status = document.querySelector("[data-js-status]");

console.log(`Подготовлено компонентов: ${preparedComponents.length}`);

if (status) {
  status.textContent = `JavaScript подключен, найдено компонентов: ${preparedComponents.length}`;
  status.classList.add("status--ready");
};

const faqItems = document.querySelectorAll("article.faq-item");

faqItems.forEach((article) => {
  article.addEventListener("click", (event) => {
    if (!event.target.closest(".faq-item-header")) return;

    const willOpen = !article.classList.contains("is-open");

    faqItems.forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector("button").textContent = "+";
    });

    if (willOpen) {
      article.classList.add("is-open");
      article.querySelector("button").textContent = "−";
    }
  });
});

// Карусель

const cards = document.querySelectorAll("article.card");

const carouselControlsText = document.querySelector(".carousel-controls p");
const carouselControlsButtons = document.querySelectorAll(".carousel-controls .btn");


let currentCardIndex = 0;

function nextCard() {
  cards[currentCardIndex].hidden = true;
  currentCardIndex = (currentCardIndex + 1) % cards.length;
  cards[currentCardIndex].hidden = false;
  console.log(currentCardIndex);
  carouselControlsText.textContent = `${(currentCardIndex + 1).toString().padStart(2, "0")} / ${cards.length.toString().padStart(2, "0")}`;
};

function prevCard() {
  cards[currentCardIndex].hidden = true;
  currentCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
  cards[currentCardIndex].hidden = false;
  console.log(currentCardIndex);
  carouselControlsText.textContent = `${(currentCardIndex + 1).toString().padStart(2, "0")} / ${cards.length.toString().padStart(2, "0")}`;
};

carouselControlsButtons.forEach((control) => {
  control.addEventListener("click", (event) => {
    if (event.target.closest("button")) {
      if (event.target.closest("button").classList.contains("next")) {
        nextCard();
      } else if (event.target.closest("button").classList.contains("prev")) {
        prevCard();
      }
    }
  });
});


// Waitlist

const form = document.querySelector("[data-js='waitlist-form']");
const waitlistDialog = document.querySelector("[data-js='waitlist-dialog']");

const cabansRide = waitlistDialog.querySelector(".cabans-ride");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (cabansRide) {
    cabansRide.style.animation = "none";
    void cabansRide.offsetWidth;
    cabansRide.style.animation = "";
  }
  waitlistDialog.showModal();
});

waitlistDialog.addEventListener("click", (event) => {
  if (event.target.closest("button")) {
    waitlistDialog.close();
    form.reset();
  }
});