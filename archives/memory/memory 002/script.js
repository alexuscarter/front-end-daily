"use strict";

const toggleBtns = document.querySelectorAll(".toggle-button");
const form = document.querySelector("form");
const email = document.querySelector("#email");
const name = document.querySelector("#name");
const emailError = document.getElementById("#email-error");

const checkValidation = (field) => {
  if (field.validity.valueMissing) {
    emailError.textContent = "";
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
});

toggleBtns.forEach((btn) => {
  btn.addEventListener(
    ("click",
    () => {
      const isOn = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", String(!isOn));
    }),
  );
});
