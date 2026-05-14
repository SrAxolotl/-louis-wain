const menuBtn = document.getElementById("menu-btn");
const menuItems = document.querySelectorAll(".menu-item");
const logo = document.querySelector(".logo");
const lang = document.querySelector(".lang-switch");

menuBtn.addEventListener("click", () => {


  menuItems.forEach(item => {
    item.classList.toggle("show");
  });


  logo.classList.toggle("hidden");
  lang.classList.toggle("hidden");
});
