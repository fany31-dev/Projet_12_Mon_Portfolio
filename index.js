/*****************menu hamburger version mobile ********/
const menuHamburger = document.querySelector('.header_nav-menuHamburger');
const navLinks = document.querySelector('.header_nav-links');
const title = document.querySelector('.header__banner-text');

menuHamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-menu');
  title.classList.toggle('invisible');
});
