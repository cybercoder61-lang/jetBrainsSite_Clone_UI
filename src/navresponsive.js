const toggleBtn = document.getElementById("toggle-btn");
const mobileNav = document.querySelector(".mobile-nav");
const menuIconI = document.getElementById("menu-icon-i");

export const navResponsive = () => {
  // --- Menu Animation ---
  mobileNav.classList.toggle("opacity-0");
  mobileNav.classList.toggle("opacity-100");
  mobileNav.classList.toggle("invisible");
  mobileNav.classList.toggle("visible");
  mobileNav.classList.toggle("-translate-y-4");
  mobileNav.classList.toggle("translate-y-0");

  // --- Icon Transition Logic ---
  if (mobileNav.classList.contains("visible")) {
    // 1. Rotate karo (180 degree)
    menuIconI.classList.add("rotate-180");
    // 2. Icon change karo
    setTimeout(() => {
      menuIconI.classList.replace("fa-bars", "fa-xmark");
    }, 100); // 100ms ka gap takki rotation feel ho
  } else {
    // Wapas purana state
    menuIconI.classList.remove("rotate-180");
    setTimeout(() => {
      menuIconI.classList.replace("fa-xmark", "fa-bars");
    }, 100);
  }
};

toggleBtn.addEventListener("click", navResponsive);
