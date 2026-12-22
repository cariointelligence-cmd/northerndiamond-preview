document.addEventListener("DOMContentLoaded", () => {
  // Category filter
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".product-card");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      cards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Appointment modal
  const backdrop = document.getElementById("consultModal");
  const openers = document.querySelectorAll("[data-open-modal]");
  const closeBtn = document.getElementById("closeModal");
  const form = document.getElementById("consultForm");
  const success = document.getElementById("consultSuccess");

  openers.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      backdrop.classList.add("open");
    });
  });
  const close = () => backdrop.classList.remove("open");
  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.style.display = "block";
    form.reset();
  });
});
