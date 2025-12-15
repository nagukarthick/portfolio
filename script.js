const myheader = document.querySelector(".myheader");
const mobile = document.querySelector(".mob-nav");
mobile.addEventListener("click", function () {
  myheader.classList.toggle("nav-open");
});
