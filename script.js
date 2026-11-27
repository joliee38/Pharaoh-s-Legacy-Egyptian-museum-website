
// 1. MOBILE MENU

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");


function openMenu() {
  navMenu.classList.add("open");
  navToggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && navMenu) {

  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
}

// 2. FOOTER CURRENT YEAR
const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}