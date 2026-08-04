(() => {
  const WHATSAPP_NUMBER = '50499887766';

  document.getElementById('year').textContent = new Date().getFullYear();

  // Top alert dismiss
  const topAlert = document.getElementById('top-alert');
  const closeAlert = document.getElementById('closeAlert');
  if (closeAlert) {
    closeAlert.addEventListener('click', () => topAlert.classList.add('is-hidden'));
  }

  // Sticky navbar shadow on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  // Gallery lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox]').forEach(tile => {
    tile.addEventListener('click', () => {
      lightboxImg.src = tile.getAttribute('data-lightbox');
      lightboxImg.alt = tile.getAttribute('data-caption') || '';
      lightboxCaption.textContent = tile.getAttribute('data-caption') || '';
      lightbox.classList.add('is-open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightboxImg.removeAttribute('src');
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Booking form -> WhatsApp
  const form = document.getElementById('bookingForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bf-name').value.trim();
    const phone = document.getElementById('bf-phone').value.trim();
    const service = document.getElementById('bf-service').value;
    const barber = document.getElementById('bf-barber').value;
    const date = document.getElementById('bf-date').value;
    const time = document.getElementById('bf-time').value;

    const lines = [
      `Hola Navaja Barbería, soy ${name} (${phone}).`,
      `Quisiera reservar: ${service}.`,
    ];
    if (barber && barber !== 'Sin preferencia') lines.push(`Barbero preferido: ${barber}.`);
    if (date) lines.push(`Fecha: ${date}.`);
    if (time) lines.push(`Hora: ${time}.`);

    const text = encodeURIComponent(lines.join(' '));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
  });
})();
