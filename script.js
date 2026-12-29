'use strict';

// Keep the site usable without JavaScript; enhance controls only when available.
document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navPanel = document.querySelector('#primary-menu');
const navLinks = document.querySelectorAll('.nav-links a');

function closeMenu() {
  if (!menuButton || !navPanel) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
  navPanel.classList.remove('is-open');
}

if (menuButton && navPanel) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navPanel.classList.toggle('is-open', !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!navPanel.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

// Highlight the current section in the desktop and mobile navigation.
if ('IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-34% 0px -58% 0px', threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
}

// A static portfolio cannot receive form submissions. Prepare a message in the visitor's email app.
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const recipient = 'your.name@example.com';
    const subject = String(data.get('subject') || 'Portfolio inquiry');
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      '',
      String(data.get('message') || '')
    ].join('\n');
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const status = contactForm.querySelector('.form-status');
    if (status) status.textContent = 'Opening your email app with the message ready to send…';
    window.location.href = mailto;
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
