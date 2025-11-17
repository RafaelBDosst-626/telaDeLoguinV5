document.addEventListener("DOMContentLoaded", () => {
  // ===== Destacar botão ativo no cabeçalho =====
  const links = document.querySelectorAll(".nav-link");
  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // ===== Menu hamburguer e sidebar do usuário =====
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.getElementById("userSidebar");

  if (hamburger && sidebar) {
    hamburger.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }

  // ===== Animação do nome da empresa (opcional) =====
  const companyName = document.querySelector(".company-name");
  if (companyName) {
    companyName.style.animationPlayState = "running";
    companyName.classList.remove("animated");
    void companyName.offsetWidth;
    companyName.classList.add("animated");
  }
});
