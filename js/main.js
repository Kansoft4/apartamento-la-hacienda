/*
  Apartamento en La Hacienda — Cali
  JS mínimo: aparición al hacer scroll, lightbox de fotos y año del footer.
  Todos los CTA de WhatsApp son enlaces estáticos (wa.me/573107638296)
  en el HTML — si el número cambia, búscalo en index.html.
  Sin backend ni dependencias de build.
*/
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initRevealOnScroll();
    initLightbox();
    initYear();
  });

  /* Aparición al entrar en viewport (solo secciones bajo el pliegue;
     la portada anima con CSS puro y es visible aunque el JS falle). */
  function initRevealOnScroll() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* Lightbox de las fotos del recorrido (teclado + swipe) */
  function initLightbox() {
    if (typeof window.GLightbox !== 'function') return;
    window.GLightbox({
      selector: '.foto',
      touchNavigation: true,
      keyboardNavigation: true,
      loop: true,
      zoomable: true,
    });
  }

  /* Año dinámico del footer */
  function initYear() {
    var el = document.getElementById('anio');
    if (el) el.textContent = new Date().getFullYear();
  }
})();
