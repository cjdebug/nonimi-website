const menuToggle = document.querySelector('.menu-toggle');
const siteHeader = document.querySelector('.site-header');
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

siteHeader.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

siteHeader.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !siteHeader.contains(event.relatedTarget)) setMenuOpen(false);
});

localNavLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!mobileLayout.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    setMenuOpen(false);
    const target = document.querySelector(link.hash === '#home' ? '#main-content' : link.hash);
    target.focus({ preventScroll: true });
  });
});

const homeLink = localNavLinks.find((link) => link.hash === '#home');
const sectionLinks = [...document.querySelectorAll('main > section[id]')].flatMap((section) => {
  const link = localNavLinks.find((item) => item.hash === '#' + section.id);
  return link ? [{ section, link }] : [];
}).reverse();

let currentLink = navigation.querySelector('[aria-current]');
let navigationFrame = 0;
let fragmentTimer = 0;

function setCurrentLink(link) {
  if (link === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  link.setAttribute('aria-current', 'location');
  currentLink = link;
}

function linkAt(line, buffer = 0) {
  // Sections without a menu link keep the preceding linked section active.
  return sectionLinks.find(({ section, link }) => {
    const boundary = line + (link === currentLink ? buffer : -buffer);
    return section.getBoundingClientRect().top <= boundary;
  })?.link ?? homeLink;
}

function updateCurrentLink() {
  navigationFrame = 0;
  if (fragmentTimer) return;

  if (window.scrollY <= 1) {
    setCurrentLink(homeLink);
    return;
  }
  if (document.documentElement.scrollHeight - window.innerHeight - window.scrollY <= 1) {
    setCurrentLink(sectionLinks[0].link);
    return;
  }

  const headerBottom = Math.max(0, siteHeader.getBoundingClientRect().bottom);
  const readingLine = headerBottom + (window.innerHeight - headerBottom) / 4;
  setCurrentLink(linkAt(readingLine, 12));
}

function resumeScrollTracking() {
  clearTimeout(fragmentTimer);
  fragmentTimer = 0;
  queueCurrentLinkUpdate();
}

function waitForFragmentScroll() {
  clearTimeout(fragmentTimer);
  fragmentTimer = setTimeout(resumeScrollTracking, 150);
}

function queueCurrentLinkUpdate() {
  if (fragmentTimer) {
    waitForFragmentScroll();
  } else if (!navigationFrame) {
    navigationFrame = requestAnimationFrame(updateCurrentLink);
  }
}

function highlightFragment(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) {
    resumeScrollTracking();
    return;
  }

  setCurrentLink(linkAt(target.getBoundingClientRect().top));
  // Keep the requested link active while the browser scrolls to the fragment.
  waitForFragmentScroll();
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  highlightFragment(link.hash);
});

window.addEventListener('scroll', queueCurrentLinkUpdate, { passive: true });
window.addEventListener('resize', queueCurrentLinkUpdate);
window.addEventListener('hashchange', () => highlightFragment(window.location.hash));
window.addEventListener('popstate', queueCurrentLinkUpdate);
window.addEventListener('pageshow', queueCurrentLinkUpdate);
window.addEventListener('wheel', resumeScrollTracking, { passive: true });
window.addEventListener('touchstart', resumeScrollTracking, { passive: true });
highlightFragment(window.location.hash);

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
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(form.action, {
        method: form.method.toUpperCase(),
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: controller.signal,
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
      status.textContent = controller.signal.aborted
        ? 'We could not confirm your submission in time. Please try again later.'
        : 'We could not reach Formspree. Check your connection and try again.';
    } finally {
      clearTimeout(timeout);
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

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const editorialBlocks = document.querySelectorAll('.about-photo, .work-heading, .impact-heading, .project-gallery-heading');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (reducedMotion.matches) return;

      target.classList.add('section-entering');
      target.addEventListener('animationend', () => target.classList.remove('section-entering'), { once: true });
    });
  });

  editorialBlocks.forEach((block) => {
    if (block.getBoundingClientRect().top >= window.innerHeight) observer.observe(block);
  });
}
