/* ================================================================
   pricing.js – Horizontal slider cho Gói cước
   ================================================================ */
(function () {
    'use strict';

    const track   = document.getElementById('pricingTrack');
    const btnPrev = document.getElementById('pricingPrev');
    const btnNext = document.getElementById('pricingNext');
    const dotsEl  = document.getElementById('pricingDots');

    if (!track || !btnPrev || !btnNext) return;

    const items = Array.from(track.children);
    const total = items.length;
    let current = 0;

    /* ── Build dot indicators ─────────────────────────────────── */
    items.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'pricing-dot';
        dot.setAttribute('aria-label', 'Chuyển đến nhóm gói ' + (i + 1));
        dot.addEventListener('click', () => goTo(i));
        dotsEl.appendChild(dot);
    });

    /* ── Core navigate function ───────────────────────────────── */
    function goTo(index) {
        current = Math.max(0, Math.min(index, total - 1));
        track.style.transform = 'translateX(-' + (current * 100) + '%)';

        const dots = dotsEl.querySelectorAll('.pricing-dot');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === current));

        btnPrev.disabled = current === 0;
        btnNext.disabled = current === total - 1;
    }

    /* ── Arrow buttons ────────────────────────────────────────── */
    btnPrev.addEventListener('click', () => goTo(current - 1));
    btnNext.addEventListener('click', () => goTo(current + 1));

    /* ── Touch / swipe support ────────────────────────────────── */
    let touchStartX = 0;
    let touchStartY = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const dx = touchStartX - e.changedTouches[0].clientX;
        const dy = touchStartY - e.changedTouches[0].clientY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
            dx > 0 ? goTo(current + 1) : goTo(current - 1);
        }
    }, { passive: true });

    /* ── Init ─────────────────────────────────────────────────── */
    goTo(0);
})();
