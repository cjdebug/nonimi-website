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

function formSubmissionError(response, result) {
  if (response.status === 429) {
    return 'The submission limit has been reached. Please wait and try again later.';
  }
  if (response.status >= 500) {
    return 'Formspree is temporarily unavailable. Please try again later.';
  }
  const hasFieldErrors = Array.isArray(result?.errors) && result.errors.some((error) => error?.field);
  if (response.status === 400 || response.status === 422 || hasFieldErrors) {
    return 'Formspree could not validate your submission. Please check your entries and try again.';
  }
  return 'We could not confirm your submission. Please try again later.';
}

document.querySelectorAll('[data-formspree]').forEach((form) => {
  const button = form.querySelector('.form-submit');
  const buttonLabel = button.textContent;
  const status = form.querySelector('.form-status');
  const requiredTextareas = form.querySelectorAll('textarea[required]');

  form.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
    if (!button.disabled) status.textContent = '';
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;

    requiredTextareas.forEach((field) => {
      field.setCustomValidity(field.value.trim() ? '' : 'Enter a value for this field.');
    });
    if (!form.reportValidity()) return;

    const restoreButtonFocus = document.activeElement === button;
    button.disabled = true;
    button.textContent = 'Submitting...';
    status.textContent = 'Submitting...';

    try {
      const response = await fetch(form.action, {
        method: form.method.toUpperCase(),
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = await response.json().catch(() => null);
      const confirmed = result?.ok === true || (typeof result?.next === 'string' && result.next.trim() !== '');

      if (response.ok && confirmed && result?.ok !== false && !result?.error && !result?.errors?.length) {
        form.reset();
        status.textContent = form.dataset.successMessage;
      } else {
        status.textContent = formSubmissionError(response, result);
      }
    } catch {
      status.textContent = 'We could not reach Formspree. Check your connection and try again.';
    } finally {
      button.disabled = false;
      button.textContent = buttonLabel;
      if (restoreButtonFocus && document.activeElement === document.body) {
        button.focus({ preventScroll: true });
      }
    }
  });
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
