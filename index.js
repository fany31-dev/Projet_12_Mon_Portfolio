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
/*************creation dynamique du message de validation du formulaire*******/
/*****************************************************************************/
const form = document.getElementById('contact__form');
const footerContent = document.querySelector('.footer__contact');
const submitButton = form.querySelector('.btn_submit');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  //Désactiver le bouton pendant l'envoi
  submitButton.disabled = true;
  submitButton.textContent = 'Envoi en cours...';

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
    });

    if (response.ok) {
      // animation delai disparition formulaire
      setTimeout(() => {
        form.style.display = 'none';

        // Message de validation
        const successMessage = document.createElement('div');
        successMessage.className = 'footer__contact-successMessage';
        successMessage.innerHTML = `<p>
               Merci pour votre prise de contact.<br>
               Je reviendrai vers vous dans les meilleurs délais.
             </p>
           <button id="resetFormBtn">Envoyer un autre message</button>`;

        // Message succés apparait dans footer_content à la place du formulaire
        footerContent.insertAdjacentElement('afterbegin', successMessage);

        const resetButton = successMessage.querySelector('#resetFormBtn');
        resetButton.addEventListener('click', () => {
          // Cacher le message
          successMessage.remove();

          // Réafficher et vider le formulaire
          form.style.display = 'flex';

          form.reset();

          submitButton.disabled = false;
          submitButton.textContent = 'Envoyer';
        });
      }, 500);
    } else {
      displayError("Oups ! Une erreur s'est produite. Veuillez réessayer.");

      submitButton.disabled = false;
      submitButton.textContent = 'Envoyer';
    }
  } catch (error) {
    displayError('Erreur de connexion. Vérifiez votre réseau.');

    submitButton.disabled = false;
    submitButton.textContent = 'Envoyer';
  }
});

/*****************************************************************************/
/************************ Affichage erreurs **********************************/
/*****************************************************************************/

function displayError(message) {
  const oldError = document.querySelector('.footer__contact-errorMessage');

  if (oldError) {
    oldError.remove();
  }
  // Message d'ereur
  const errorMessage = document.createElement('div');
  errorMessage.className = 'footer__contact-errorMessage';
  errorMessage.innerHTML = message;

  form.insertAdjacentElement('afterbegin', errorMessage);

  setTimeout(() => {
    errorMessage.remove();
    form.reset();
  }, 2000);
}
