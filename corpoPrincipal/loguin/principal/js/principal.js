document.addEventListener("DOMContentLoaded", () => {
  // ===== Botão "Começar Agora" rola para os cards =====
  const startButton = document.querySelector(".hero button");
  const cardsSection = document.querySelector(".cards");

  if (startButton && cardsSection) {
    startButton.addEventListener("click", () => {
      cardsSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ===== Animação de entrada nos cards (opcional) =====
  const cards = document.querySelectorAll(".card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(card => observer.observe(card));
});
