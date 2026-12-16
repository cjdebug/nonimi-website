const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');
const mobileLayout = window.matchMedia('(max-width: 56rem)');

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

navigation.querySelector('[href="#home"]').addEventListener('click', () => {
  if (mobileLayout.matches) {
    setMenuOpen(false);
    document.querySelector('main').focus({ preventScroll: true });
  }
});

mobileLayout.addEventListener('change', (event) => {
  const focusedElement = document.activeElement;
  setMenuOpen(false);

  if (event.matches && navigation.contains(focusedElement)) {
    menuToggle.focus();
  } else if (!event.matches && focusedElement === menuToggle) {
    navigation.querySelector('a').focus();
  }
});

const sectionDialog = document.querySelector('.section-dialog');
const dialogTitle = sectionDialog.querySelector('h2');
const originalSectionLink = sectionDialog.querySelector('.original-section-link');

if (typeof sectionDialog.showModal === 'function') {
  document.querySelectorAll('[data-preview]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      dialogTitle.textContent = `${link.dataset.preview} is coming soon`;
      originalSectionLink.href = link.href;
      sectionDialog.showModal();
    });
  });
}
