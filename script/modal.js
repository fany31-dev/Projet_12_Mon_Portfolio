/******************************************************/
/*****************Variables globales*****************/
/***************************************************/
let projects = [];
let previouslyFocusedElement = null;
const focusableSelector =
  "button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])";
const modal = document.querySelector('#project-modal');
const modalContent = document.querySelector('#modal-content');

/********************************************************************/
/****Fonction affichage des card projects dans section Projets******/
/******************************************************************/
function displayProjects(projects) {
  const projectSection = document.querySelector('#projects-grid');
  projectSection.innerHTML = '';

  projects.forEach((project) => {
    /* creation des elements de la section Projet*/
    const card = document.createElement('article');
    card.className = 'projects_card';

    /* creation image*/
    const imageElement = document.createElement('img');
    imageElement.src = project.image;
    imageElement.alt = project.alt;
    imageElement.loading = 'lazy';
    imageElement.className = 'projects_card-image';

    /* creation cardContent*/
    const cardContent = document.createElement('div');
    cardContent.className = 'projects_card-content';

    /* creation title*/
    const cardTitle = document.createElement('h3');
    cardTitle.textContent = project.title;
    cardTitle.className = 'projects_card-title';

    /* creation bouton ouverture modale */
    const btnOpenModal = document.createElement('button');
    btnOpenModal.className = 'projects_card-btnOpen';
    btnOpenModal.type = 'button';
    btnOpenModal.textContent = 'Découvrir le projet';
    /* gestion du bouton ouverture modale */
    btnOpenModal.addEventListener('click', () => {
      setCardModal(project);
      openModal();
    });

    /*Ajout des cards dans section Projects*/
    cardContent.appendChild(cardTitle);
    cardContent.appendChild(btnOpenModal);
    card.appendChild(imageElement);
    card.appendChild(cardContent);
    projectSection.appendChild(card);
  });
}

/********************************************************************/
/***************creation des elements CardModal dans Projets *****************/
/********************************************************************/
function setCardModal(project) {
  modalContent.innerHTML = '';

  /* creation bouton fermeture modale */
  const btnCloseModal = document.createElement('button');
  btnCloseModal.className = ' js-modal-close btn-close';
  btnCloseModal.type = 'button';
  btnCloseModal.setAttribute('aria-label', 'Fermer la fenêtre');
  btnCloseModal.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  /* gestion du bouton Fermeture modale */
  btnCloseModal.addEventListener('click', closeModal);

  /* creation image*/
  const cardModalLogo = document.createElement('img');
  cardModalLogo.src = project.imageLogo;
  cardModalLogo.alt = project.altLogo;
  cardModalLogo.className = 'cardModal_logo';

  /* creation Titre CONTEXTE */
  const contexteTitle = document.createElement('h4');
  contexteTitle.textContent = 'Contexte';
  contexteTitle.className = 'cardModal_contexte-title';

  /* creation CONTENT CONTEXTE */
  const contentContexte = document.createElement('p');
  contentContexte.textContent = project.contexte;
  contentContexte.className = 'cardModal_contexte-content';

  /* creation Titre objectifs */
  const objectifsTitle = document.createElement('h4');
  objectifsTitle.textContent = 'Objectifs';
  objectifsTitle.className = 'cardModal_objectifs-title';

  /* creation content objectifs */
  const objectifsContent = document.createElement('p');
  objectifsContent.textContent = project.objectifs;
  objectifsContent.className = 'cardModal_objectif-content';

  /* creation Titre tags */
  const tagsTitle = document.createElement('h4');
  tagsTitle.textContent = 'Technologies';

  /* creation liste de tags */
  function createTags(tags) {
    const tagsContainer = document.createElement('div');
    tagsContainer.className = 'cardModal_tags-container';
    tags.forEach((tag) => {
      const tagElement = document.createElement('span');
      tagElement.className = 'cardModal_tags-list';
      tagElement.textContent = tag;
      tagsContainer.appendChild(tagElement);
    });
    return tagsContainer;
  }

  /* creation Titre skills */
  const skillsTitle = document.createElement('h4');
  skillsTitle.textContent = 'Compétences développées';

  /* creation Liste skills*/
  function listSkills(skills) {
    const skillsElement = document.createElement('ul');
    skillsElement.className = 'cardModal_skills';
    skills.forEach((skill) => {
      const li = document.createElement('li');
      li.textContent = skill;
      skillsElement.appendChild(li);
    });
    return skillsElement;
  }

  /* creation Titre resultat */
  const resultatTitle = document.createElement('h4');
  resultatTitle.textContent = 'Résultat';

  /* creation content resultat */
  const resultatContent = document.createElement('p');
  resultatContent.textContent = project.resultat;
  resultatContent.className = 'cardModal_resultat-content';

  /* creation Titre amelioration */
  const ameliorationTitle = document.createElement('h4');
  ameliorationTitle.textContent = "Pistes d'amélioration";

  /* creation content amelioration */
  const ameliorationContent = document.createElement('p');
  ameliorationContent.textContent = project.amelioration;
  ameliorationContent.className = 'cardModal_amelioration-content';

  /* creation linkContainer*/
  const linkContainer = document.createElement('div');
  linkContainer.className = 'cardModal_link-container';

  /* creation lien vers Github */
  const githubLink = document.createElement('a');
  githubLink.href = project.github;
  githubLink.target = '_blank';
  githubLink.rel = 'noopener noreferrer';
  githubLink.textContent = 'Voir le code GitHub';

  /* creation lien vers site projet */

  const websiteLink = document.createElement('a');
  websiteLink.href = project.website;
  websiteLink.target = '_blank';
  websiteLink.rel = 'noopener noreferrer';
  websiteLink.textContent = 'Découvrir le site';

  /*Ajout des element modal dans modalContent*/
  modalContent.appendChild(btnCloseModal);
  modalContent.appendChild(cardModalLogo);
  modalContent.appendChild(contexteTitle);
  modalContent.appendChild(contentContexte);
  modalContent.appendChild(objectifsTitle);
  modalContent.appendChild(objectifsContent);
  modalContent.appendChild(tagsTitle);
  modalContent.appendChild(createTags(project.tags));
  modalContent.appendChild(skillsTitle);
  modalContent.appendChild(listSkills(project.skills));
  modalContent.appendChild(resultatTitle);
  modalContent.appendChild(resultatContent);
  modalContent.appendChild(ameliorationTitle);
  modalContent.appendChild(ameliorationContent);
  linkContainer.appendChild(githubLink);
  linkContainer.appendChild(websiteLink);
  modalContent.appendChild(linkContainer);
}

/********************************************************************/
/********récupération des données depuis le fichier json*************/
async function getDataProject() {
  try {
    const response = await fetch('./Data/projects.json');
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    /*Données/réponses retournées par le fichier json */
    projects = await response.json();
    displayProjects(projects);
  } catch (error) {
    console.error('Erreur chargement projets :', error.message);
  }
}
getDataProject();

/********************************************************************/
/************************Ouverture de la modale**********************/
/********************************************************************/
function openModal() {
  // Récupère les éléments focusables dans la modale ouverte
  previouslyFocusedElement = document.activeElement;
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  modal.setAttribute('aria-modal', 'true');
  const firstFocusable = modal.querySelector(focusableSelector);
  // Focus sur le premier élément focusable
  firstFocusable?.focus();
}

/********************************************************************/
/************************Fermeture de la modale**********************/
/********************************************************************/
function closeModal() {
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  modal.removeAttribute('aria-modal');
  if (previouslyFocusedElement) {
    previouslyFocusedElement.focus();
  }
}

/********************************************************************/
/**Gestion de la fermeture avec la touche Echap**/
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    closeModal();
  }
});

/********************************************************************/
/**Focus trap de la modale**/

modal.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;
  const focusables = modal.querySelectorAll(focusableSelector);
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/********************************************************************/
/**Gestion de la fermeture de l'overlay**/
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});
