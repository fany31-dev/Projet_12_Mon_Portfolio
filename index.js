/*****************menu hamburger version mobile ********/
const menuHamburger = document.querySelector('.header_nav-menuHamburger');
const navLinks = document.querySelector('.header_nav-links');
const title = document.querySelector('.header__banner-text');

menuHamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-menu');
  title.classList.toggle('invisible');
});

/*******animation loader******************/

window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-container');

  setTimeout(() => {
    loader.classList.add('hidden');

    setTimeout(() => {
      loader.remove();
    }, 1000);
  }, 3000);
});
