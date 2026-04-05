/* ================================================================
   animations.js – Scroll-in reveal via IntersectionObserver
   ================================================================ */
(function () {
    'use strict';

    if (!('IntersectionObserver' in window)) {
        // Fallback: show everything immediately
        document.querySelectorAll('.anim-up').forEach(el => el.classList.add('show'));
        return;
    }

    /* ── Grid sections: stagger children ─────────────────────── */
    const GRID_SELECTORS = [
        '.features-grid',
        '.pricing-grid',
        '.dev-grid',
        '.privacy-grid',
        '.guide-cards',
        '.diff-items',
        '.specs-cards',
    ];

    GRID_SELECTORS.forEach(selector => {
        const grid = document.querySelector(selector);
        if (!grid) return;

        const children = Array.from(grid.children);
        children.forEach((child, i) => {
            child.classList.add('anim-up');
            child.style.transitionDelay = (i * 0.08) + 's';
        });

        const obs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                children.forEach(child => child.classList.add('show'));
                obs.disconnect();
            }
        }, { threshold: 0.10 });

        obs.observe(grid);
    });

    /* ── Block elements: simple fade-in ──────────────────────── */
    const BLOCK_SELECTORS = [
        '.about-layout',
        '.download-layout',
        '.diff-banner',
        '.dev-cta-box',
        '.warranty-strip',
        '.pricing-note',
    ];

    BLOCK_SELECTORS.forEach(selector => {
        const el = document.querySelector(selector);
        if (!el) return;

        el.classList.add('anim-up');

        const obs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                el.classList.add('show');
                obs.disconnect();
            }
        }, { threshold: 0.10 });

        obs.observe(el);
    });
})();
