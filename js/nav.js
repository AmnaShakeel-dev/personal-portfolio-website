/* ─────────────────────────────────────
   nav.js
   Responsibilities:
     1. Add shadow to navbar on scroll
     2. Highlight active nav link based
        on which section is in view
     3. Toggle mobile hamburger menu
───────────────────────────────────── */

(function () {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    /* ── 1. Scroll shadow ── */
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });

    /* ── 2. Active link on scroll ── */
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink(); // run once on load

    /* ── 3. Mobile hamburger ── */
    menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.classList.toggle('open');
        navLinks.classList.toggle('open', isOpen);
        menuBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            navLinks.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
})();