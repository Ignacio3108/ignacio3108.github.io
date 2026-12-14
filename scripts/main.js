/* ==========================================================================
   NACHU2J — SCRIPT
   Two small jobs, both optional. The site works without this file.
     1. Image reveal: any element with data-reveal wipes in on scroll.
     2. Lightbox:     any <a data-lightbox> opens its image full screen.
   ========================================================================== */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Image reveal -------------------------------------------------- */
  const targets = [...document.querySelectorAll('[data-reveal]')];

  if (!('IntersectionObserver' in window) || reduceMotion) {
    targets.forEach((el) => el.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);          // animate once only
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  }

  /* ---- 2. Lightbox ------------------------------------------------------ */
  const links = [...document.querySelectorAll('a[data-lightbox]')];
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Image viewer');
  dialog.innerHTML =
    '<img alt="">' +
    '<div class="lightbox-bar">' +
    '<span class="lightbox-caption small muted"></span>' +
    '<span class="small"><button type="button" data-prev>Previous</button> &nbsp; ' +
    '<button type="button" data-next>Next</button> &nbsp; ' +
    '<button type="button" data-close>Close</button></span>' +
    '</div>';
  document.body.appendChild(dialog);

  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('.lightbox-caption');
  let index = 0;

  const show = (i) => {
    index = (i + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    img.src = link.getAttribute('href');             // big version = the link's href
    img.alt = thumb ? thumb.alt : '';
    caption.textContent = thumb ? thumb.alt : '';
  };

  const open = (i) => {
    show(i);
    dialog.showModal();
    requestAnimationFrame(() => dialog.classList.add('is-open'));
  };

  const close = () => {
    dialog.classList.remove('is-open');
    setTimeout(() => dialog.close(), reduceMotion ? 0 : 350);
  };

  links.forEach((link, i) =>
    link.addEventListener('click', (e) => { e.preventDefault(); open(i); })
  );

  dialog.addEventListener('click', (e) => {
    if (e.target.matches('[data-close]') || e.target === dialog) close();
    if (e.target.matches('[data-next]')) show(index + 1);
    if (e.target.matches('[data-prev]')) show(index - 1);
  });
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });   // Esc key
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });
})();
