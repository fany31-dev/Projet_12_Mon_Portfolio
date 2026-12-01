/*****************************************************************************/
/*************************menu hamburger version mobile **********************/
/*****************************************************************************/

const menuHamburger = document.querySelector('.header_nav-menuHamburger');
const navLinks = document.querySelector('.header_nav-links');
const title = document.querySelector('.header__banner-text');

menuHamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-menu');
  title.classList.toggle('invisible');
});

/*****************************************************************************/
/***************************animation loader*********************************/
/*****************************************************************************/

window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-container');

  setTimeout(() => {
    loader.classList.add('hidden');

    setTimeout(() => {
      loader.remove();
    }, 1000);
  }, 3000);
});

/*****************************************************************************/
/***************************animation card flip*********************************/
/*****************************************************************************/

const cards = document.querySelectorAll('.path_card');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((otherCard) => {
      if (otherCard !== card) {
        otherCard.classList.remove('is-flipped');
      }
    });

    card.classList.toggle('is-flipped');
  });
});

/***************************animation apparition card flip******************************/

document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.path_card');

  // quand on arrive sur le container path animation cascade se lance
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // delai pour apparition en cascade
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 600); // 600ms de décalage entre chaque carte
        }
      });
    },
    {
      threshold: 0.2, // L'animation se déclenche quand 20% de la carte est visible
    }
  );
  // pour chaque card
  cards.forEach((card) => {
    observer.observe(card);
  });
});
