// Typed.js for animated text
new Typed(".text", {
  strings: ["Graphic Designer", "Thumbnail Designer", "Poster Designer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// Mobile drawer controls
const menuBtn = document.getElementById("menu-btn");
const navCloseBtn = document.getElementById("nav-close");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

if (menuBtn && navbar) {
  const setMenuState = (isOpen) => {
    navbar.classList.toggle("active", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen ? "&times;" : "&#9776;";
    menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  const toggleMenu = () => {
    const isOpen = navbar.classList.contains("active");
    setMenuState(!isOpen);
  };

  menuBtn.addEventListener("click", toggleMenu);

  if (navCloseBtn) {
    navCloseBtn.addEventListener("click", () => setMenuState(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      setMenuState(false);
    }
  });
}
