/* ================================================================
   hero.js – Live clock display on the watch mockup
   ================================================================ */
(function () {
    'use strict';

    const watchTimeEl = document.getElementById('watchTime');
    const watchDateEl = document.getElementById('watchDate');

    if (!watchTimeEl && !watchDateEl) return;

    const DAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

    function updateClock() {
        const now = new Date();

        if (watchTimeEl) {
            watchTimeEl.textContent =
                String(now.getHours()).padStart(2, '0') + ':' +
                String(now.getMinutes()).padStart(2, '0');
        }

        if (watchDateEl) {
            watchDateEl.textContent =
                DAYS[now.getDay()] + ', ' +
                now.getDate() + '/' + (now.getMonth() + 1);
        }
    }

    updateClock();
    setInterval(updateClock, 30000);
})();
