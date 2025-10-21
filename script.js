document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const form = document.querySelector(".cta__form");
  if (form) {
    form.addEventListener("submit", (event) => {
      const button = form.querySelector("button[type='submit']");
      if (button) {
        button.disabled = true;
        button.textContent = "Wird gesendet...";
        button.classList.add("is-loading");
        setTimeout(() => {
          button.disabled = false;
          button.textContent = "Anfrage senden";
          button.classList.remove("is-loading");
        }, 3200);
      }
    });
  }
});
