/* ================================================================
   guide.js – Tab navigation + FAQ động từ questions.json
   ================================================================ */
(function () {
    'use strict';

    /* ── Tab switching ────────────────────────────────────────── */
    const tabs   = document.querySelectorAll('.guide-tab');
    const panels = document.querySelectorAll('.guide-panel');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            const target = tab.dataset.tab;
            tabs.forEach(function (t) {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            panels.forEach(function (p) { p.classList.remove('active'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            const panel = document.getElementById('panel-' + target);
            if (panel) panel.classList.add('active');
        });
    });

    /* ── FAQ – load và render ─────────────────────────────────── */
    const topicsEl    = document.getElementById('faqTopics');
    const questionsEl = document.getElementById('faqQuestions');

    if (!topicsEl || !questionsEl) return;

    fetch('/data/questions.json')
        .then(function (res) { return res.json(); })
        .then(function (json) { buildFaq(json.data || []); })
        .catch(function () {
            questionsEl.innerHTML =
                '<div class="faq-loading">Không thể tải dữ liệu. Vui lòng thử lại sau.</div>';
        });

    /* ── Nhóm câu hỏi theo topicName ─────────────────────────── */
    function buildFaq(data) {
        // Giữ thứ tự topic xuất hiện đầu tiên
        const topicMap = {};
        const topicOrder = [];
        data.forEach(function (item) {
            if (!topicMap[item.topicName]) {
                topicMap[item.topicName] = [];
                topicOrder.push(item.topicName);
            }
            topicMap[item.topicName].push(item);
        });

        // Render sidebar topics
        topicsEl.innerHTML = '';
        topicOrder.forEach(function (name, idx) {
            const btn = document.createElement('button');
            btn.className = 'faq-topic-btn' + (idx === 0 ? ' active' : '');
            btn.dataset.topic = name;
            btn.innerHTML =
                '<span>' + escapeHtml(name) + '</span>' +
                '<span class="faq-topic-count">' + topicMap[name].length + '</span>';
            btn.addEventListener('click', function () {
                topicsEl.querySelectorAll('.faq-topic-btn').forEach(function (b) {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
                renderQuestions(topicMap[name]);
            });
            topicsEl.appendChild(btn);
        });

        // Render câu hỏi của topic đầu tiên
        renderQuestions(topicMap[topicOrder[0]]);
    }

    /* ── Render danh sách câu hỏi accordion ──────────────────── */
    function renderQuestions(questions) {
        questionsEl.innerHTML = '<div class="faq-list" id="faqList"></div>';
        const list = document.getElementById('faqList');

        questions.forEach(function (q) {
            const item = document.createElement('div');
            item.className = 'faq-item';
            item.innerHTML =
                '<button class="faq-question" aria-expanded="false">' +
                    '<span>' + escapeHtml(q.question) + '</span>' +
                    '<i class="fas fa-chevron-down faq-icon"></i>' +
                '</button>' +
                '<div class="faq-answer"><div>' + cleanHtml(q.answerContent) + '</div></div>';

            const btn = item.querySelector('.faq-question');
            btn.addEventListener('click', function () {
                const isOpen = item.classList.contains('open');
                // Đóng tất cả
                list.querySelectorAll('.faq-item').forEach(function (i) {
                    i.classList.remove('open');
                    i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                });
                if (!isOpen) {
                    item.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });

            list.appendChild(item);
        });
    }

    /* ── Loại bỏ inline style của MS Word HTML ────────────────── */
    function cleanHtml(html) {
        if (!html) return '';
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        doc.querySelectorAll('[style]').forEach(function (el) { el.removeAttribute('style'); });
        doc.querySelectorAll('[lang]').forEach(function (el) { el.removeAttribute('lang'); });
        doc.querySelectorAll('[class]').forEach(function (el) { el.removeAttribute('class'); });
        // Unwrap <span> giữ nội dung bên trong
        doc.querySelectorAll('span').forEach(function (el) {
            el.replaceWith(...el.childNodes);
        });
        return doc.body.innerHTML;
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
})();
