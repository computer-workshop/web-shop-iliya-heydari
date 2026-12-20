// Hamburger menu: open and close the nav on small screens
const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  mainNav.classList.toggle("active");
});