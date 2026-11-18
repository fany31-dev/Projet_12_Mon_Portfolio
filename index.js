/*****************menu hamburger version mobile ********/
const menuHamburger = document.querySelector('.header_nav-menuHamburger');
const navLinks = document.querySelector('.header_nav-links');

menuHamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-menu');
});
