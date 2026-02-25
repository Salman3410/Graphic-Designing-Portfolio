// Typed.js for animated text
new Typed(".text", {
  strings: ["Graphic Designer", "Thumbnail Designer", "Poster Designer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// Navbar toggle
const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
