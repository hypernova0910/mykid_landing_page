/* ================================================================
   scroll.js – Smooth anchor scroll + back-to-top button
   ================================================================ */
(function () {
    'use strict';

    const navbar  = document.getElementById('navbar');
    const backTop = document.getElementById('backToTop');

    /* ── Back-to-top visibility ──────────────────────────────── */
    if (backTop) {
        window.addEventListener('scroll', () => {
            backTop.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });
    }

    /* ── Smooth anchor scroll ────────────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href   = this.getAttribute('href');
            const target = document.querySelector(href);
            if (!target || href === '#') return;

            e.preventDefault();
            const offset = navbar ? navbar.offsetHeight : 0;
            const top    = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
})();
