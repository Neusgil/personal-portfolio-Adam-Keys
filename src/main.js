import "../scss/style.scss";

// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.querySelector(".contact__form");
const emailInput = document.querySelector("#email");
const emailField = document.querySelector(".contact__field--email");

// ==============================
// EMAIL VALIDATION
// ==============================

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!emailInput.validity.valid) {
    emailField.classList.add("contact__field--error");
    return;
  }

  emailField.classList.remove("contact__field--error");
});

emailInput.addEventListener("input", () => {
  if (emailInput.validity.valid) {
    emailField.classList.remove("contact__field--error");
  }
});
