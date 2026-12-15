const header = document.querySelector('.site-header');
const languages = document.querySelector('.language');
const navigation = document.querySelector('.navigation');
const toggle = document.querySelector('.menu-toggle');
const menuLabel = toggle.getAttribute('aria-label');
const smallScreen = window.matchMedia('(max-width: 62rem)');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? toggle.dataset.close : menuLabel);
  if (open) {
    languages.open = false;
    navigation.querySelector('a').focus({ preventScroll: true });
  }
}

toggle.addEventListener('click', () => {
  setMenu(!navigation.classList.contains('is-open'));
});
smallScreen.addEventListener('change', () => setMenu(false));
navigation.addEventListener('click', () => setMenu(false));

languages.addEventListener('toggle', () => {
  if (languages.open) setMenu(false);
});

function closeOutside(event) {
  if (!languages.contains(event.target)) languages.open = false;
  if (!header.contains(event.target)) setMenu(false);
}

document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (languages.open) {
    languages.open = false;
    languages.querySelector('summary').focus();
  } else if (navigation.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Match the current section when switching to another language.
function updateLanguageLinks() {
  for (const link of languages.querySelectorAll('a')) {
    link.hash = location.hash;
  }
}
updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);

document.documentElement.classList.add('interactive');
for (const link of document.querySelectorAll('[data-service]')) {
  const panel = document.getElementById(link.dataset.service);
  if (!panel?.showModal) continue;
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', panel.id);
  link.addEventListener('click', event => {
    event.preventDefault();
    panel.showModal();
    panel.scrollTop = 0;
  });
}

for (const panel of document.querySelectorAll('dialog')) {
  panel.querySelector('.dialog-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target === panel) panel.close();
  });
}

for (const button of document.querySelectorAll('[data-copy]')) {
  const group = button.closest('.mail-address');
  const status = group.querySelector('.copy-status');
  let reset;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.classList.add('copied');
      status.textContent = status.dataset.copied;
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(group.querySelector('.mail-link'));
      status.textContent = status.dataset.selected;
    }
    reset = setTimeout(() => {
      button.classList.remove('copied');
      status.textContent = '';
    }, 2800);
  });
}
