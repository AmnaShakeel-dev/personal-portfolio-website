
/* ─────────────────────────────────────
   skillbars.js
   Reads data-level attribute from each
   .skill-bar and animates the fill bar
   width when it enters the viewport.
   Width never animates until visible —
   no wasted motion off-screen.
───────────────────────────────────── */

(function () {
    const bars = document.querySelectorAll('.skill-bar');

    if (!bars.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const bar = entry.target;
                const level = bar.getAttribute('data-level') || '0';
                const fill = bar.querySelector('.skill-bar-fill');

                if (fill) {
                    // Small delay so the section transition completes first
                    setTimeout(() => {
                        fill.style.width = level + '%';
                    }, 120);
                }

                // Animate only once
                observer.unobserve(bar);
            });
        },
        { threshold: 0.3 }
    );

    bars.forEach(bar => observer.observe(bar));
})();