const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');
const mobileLayout = window.matchMedia('(max-width: 56rem)');
const localNavLinks = [...navigation.querySelectorAll('a[href^="#"]')];

function setMenuOpen(isOpen) {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

localNavLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!mobileLayout.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    setMenuOpen(false);
    const target = document.querySelector(link.hash === '#home' ? '#main-content' : link.hash);
    target.focus({ preventScroll: true });
  });
});

function updateCurrentLink() {
  const hash = window.location.hash || '#home';
  const section = hash === '#education' ? '#work' : hash;
  const currentLink = localNavLinks.find((link) => link.hash === section);
  navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
  currentLink?.setAttribute('aria-current', 'location');
}

window.addEventListener('hashchange', updateCurrentLink);
updateCurrentLink();

mobileLayout.addEventListener('change', (event) => {
  const focusedElement = document.activeElement;
  setMenuOpen(false);

  if (event.matches && navigation.contains(focusedElement)) {
    menuToggle.focus();
  } else if (!event.matches && focusedElement === menuToggle) {
    navigation.querySelector('a').focus();
  }
});

document.querySelectorAll('[data-preview-form]').forEach((form) => {
  const status = form.querySelector('.form-status');
  const requiredText = form.querySelectorAll('input[type="text"][required], textarea[required]');

  form.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
    status.textContent = '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    requiredText.forEach((field) => {
      field.setCustomValidity(field.value.trim() ? '' : 'Enter a value for this field.');
    });

    if (form.reportValidity()) {
      status.textContent = 'Fields checked locally. Sending is disabled in this preview.';
    }
  });

  form.querySelector('.form-check').disabled = false;
});

const projectGallery = document.querySelector('.project-gallery-grid');
const photoLightbox = document.querySelector('.photo-lightbox');
const lightboxClose = photoLightbox.querySelector('.photo-lightbox-close');
const lightboxCaption = photoLightbox.querySelector('figcaption');
const lightboxImage = document.createElement('img');
lightboxImage.className = 'photo-lightbox-image';
let photoTrigger;
let startedOnBackdrop = false;

if (typeof photoLightbox.showModal === 'function') {
  projectGallery.addEventListener('click', (event) => {
    const link = event.target.closest('.project-photo-link');
    const thumbnail = link?.querySelector('img');
    if (!thumbnail || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const caption = link.closest('figure').querySelector('figcaption:not([hidden])');
    lightboxCaption.textContent = caption?.textContent.trim() ?? '';
    lightboxCaption.hidden = !lightboxCaption.textContent;
    lightboxImage.alt = thumbnail.alt;
    lightboxImage.src = link.href;
    lightboxCaption.before(lightboxImage);
    photoTrigger = link;
    photoLightbox.showModal();
  });

  lightboxClose.addEventListener('click', () => photoLightbox.close());

  photoLightbox.addEventListener('pointerdown', (event) => {
    startedOnBackdrop = event.target === photoLightbox;
  });

  photoLightbox.addEventListener('click', (event) => {
    if (startedOnBackdrop && event.target === photoLightbox) photoLightbox.close();
    startedOnBackdrop = false;
  });

  photoLightbox.addEventListener('close', () => {
    if (photoLightbox.open) return;
    lightboxImage.remove();
    startedOnBackdrop = false;
    photoTrigger?.focus({ preventScroll: true });
    photoTrigger = undefined;
  });
}
