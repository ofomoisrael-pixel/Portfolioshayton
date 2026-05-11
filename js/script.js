/* =========================
   SCROLL REVEAL
========================= */

const elements = document.querySelectorAll(
    '.section, .hero-content, .project-card, .card, .timeline-item, .about-container'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        }

    });

}, {

    threshold: 0.1
});

// on observe chaque élément
elements.forEach(el => observer.observe(el));