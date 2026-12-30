/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  function setMenu(isOpen) {
    navLinks.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
  }

  function menuLinksOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
  }

  // Open and close menu
  menuToggle.addEventListener("click", () => {
    setMenu(!menuLinksOpen());
  });

  // Close when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenu(false);
    });
  });

  // Close using Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuLinksOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Reset when returning to desktop
  window
    .matchMedia("(max-width: 767px)")
    .addEventListener("change", (event) => {
      if (!event.matches) {
        setMenu(false);
      }
    });
}
