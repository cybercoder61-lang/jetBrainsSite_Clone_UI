const btn = document.getElementById("dropdown-btn");
const menu = document.getElementById("dropdown-menu");

export const dropDown = (e) => {
  // Prevent the click from "bubbling" up to the window listener
  e.stopPropagation(); 
  
  // Toggling these triggers the CSS transition in your HTML classes
  menu.classList.toggle("invisible");
  menu.classList.toggle("opacity-100");
  menu.classList.toggle("translate-y-0");
};

btn.addEventListener("click", dropDown);

// Close the menu if the user clicks anywhere else on the page
window.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) {
    menu.classList.add("invisible");
    menu.classList.remove("opacity-100", "translate-y-0");
  }
});
