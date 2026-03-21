const searchContainer = document.getElementById("search-container");
const openSearchBtn = document.querySelectorAll(".open-search"); // Desktop icon
const closeSearchBtn = document.getElementById("close-search");
const searchInput = document.getElementById("search-input");
const navContent = document.getElementById("nav-content");
// Function to Open\
export const openSearch = () => {
  // Toggle Classes for Animation
  searchContainer.classList.remove("scale-x-0", "opacity-0", "invisible");
  searchContainer.classList.add("scale-x-100", "opacity-100", "visible");

  navContent.classList.add("opacity-0", "invisible");
  // Auto-focus input
  setTimeout(() => searchInput.focus(), 300);
};

openSearchBtn.forEach((btn) => {
  btn.addEventListener("click", openSearch);
});

// Function to Close
export const closeSearch = () => {
  searchContainer.classList.add("scale-x-0", "opacity-0", "invisible");
  searchContainer.classList.remove("scale-x-100", "opacity-100", "visible");
  navContent.classList.remove("opacity-0", "invisible");
};
closeSearchBtn.addEventListener("click", closeSearch);
