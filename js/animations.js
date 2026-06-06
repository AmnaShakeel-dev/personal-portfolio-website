/* ─────────────────────────────────────
   animations.js
   Responsibilities:
     1. Scroll-triggered fade-up for any
        element with class .fade-up
     2. Staggered reveal for .tl-item
        (experience timeline entries)
   Uses IntersectionObserver — no scroll
   event listeners, very performant.
───────────────────────────────────── */

(function () {

    /* ── 1. Generic fade-up ── */
    const fadeEls = document.querySelectorAll('.fade-up');

    const fadeObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            });
        },
        { threshold: 0.15 }
    );

    fadeEls.forEach(el => fadeObserver.observe(el));

    /* ── 2. Timeline staggered reveal ── */
    const tlItems = document.querySelectorAll('.tl-item');

    const tlObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (!entry.isIntersecting) return;

                // Find index among all tl-items for stagger delay
                const index = Array.from(tlItems).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 120);

                tlObserver.unobserve(entry.target);
            });
        },
        { threshold: 0.2 }
    );

    tlItems.forEach(item => tlObserver.observe(item));

})();