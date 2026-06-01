/* =============================================================
   main.js — Scroll animations + Lightbox
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Intersection Observer: revela elementos al hacer scroll ---- */
  const revealEls = document.querySelectorAll(
    '.era__header, .milestone, .interest-card'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Pequeño delay escalonado para cards de interest
        const delay = entry.target.classList.contains('interest-card')
          ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100
          : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));


  /* ---- Lightbox ---- */
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxCap  = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // Abre el lightbox al hacer clic en una tarjeta
  document.querySelectorAll('.milestone__card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.milestone__img');
      const title = card.querySelector('.milestone__title')?.textContent || '';
      const year  = card.querySelector('.milestone__year')?.textContent || '';

      if (!img || !img.src) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = year ? `${year} · ${title}` : title;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Cierra el lightbox
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 350);
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });


  /* ---- Efecto parallax suave en el hero ---- */
  const heroBg = document.querySelector('.hero__year-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = `translateX(-50%) translateY(${y * 0.3}px)`;
    }, { passive: true });
  }

});
