/* ================================================================
   gallery.js – Horizontal slider cho Video – Hình ảnh
   ================================================================ */
(function () {
    'use strict';

    const track  = document.getElementById('galleryTrack');
    const btnPrev = document.getElementById('galleryPrev');
    const btnNext = document.getElementById('galleryNext');
    const dotsEl  = document.getElementById('galleryDots');

    if (!track || !btnPrev || !btnNext) return;

    const items = Array.from(track.children);
    const total = items.length;
    let current = 0;

    /* ── Build dot indicators ─────────────────────────────────── */
    items.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'gallery-dot';
        dot.setAttribute('aria-label', 'Chuyển đến slide ' + (i + 1));
        dot.addEventListener('click', () => goTo(i));
        dotsEl.appendChild(dot);
    });

    /* ── Core navigate function ───────────────────────────────── */
    function goTo(index) {
        // Dừng video đang phát (reset iframe src để stop)
        const activeIframe = items[current] && items[current].querySelector('iframe');
        if (activeIframe) {
            const src = activeIframe.src;
            activeIframe.src = '';
            activeIframe.src = src;
        }

        // Quay vòng
        current = ((index % total) + total) % total;
        track.style.transform = 'translateX(-' + (current * 100) + '%)';

        // Cập nhật dots
        const dots = dotsEl.querySelectorAll('.gallery-dot');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === current));

        // Nút luôn bật (không disable vì quay vòng)
        btnPrev.disabled = false;
        btnNext.disabled = false;
    }

    /* ── Arrow buttons ────────────────────────────────────────── */
    btnPrev.addEventListener('click', () => goTo(current - 1));
    btnNext.addEventListener('click', () => goTo(current + 1));

    /* ── Keyboard navigation ──────────────────────────────────── */
    document.addEventListener('keydown', (e) => {
        const slider = document.getElementById('gallerySlider');
        if (!slider) return;
        if (e.key === 'ArrowLeft')  goTo(current - 1);
        if (e.key === 'ArrowRight') goTo(current + 1);
    });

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
        // Chỉ xử lý swipe ngang (tránh nhầm với scroll dọc)
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
            dx > 0 ? goTo(current + 1) : goTo(current - 1);
        }
    }, { passive: true });

    /* ── Init ─────────────────────────────────────────────────── */
    goTo(0);
})();
