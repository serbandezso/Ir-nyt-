// ------------------------------
// IRÁNYTŰ - Interakciók
// ------------------------------

document.addEventListener('DOMContentLoaded', function() {

    // --- Fade-in animáció az elemekre, amikor megjelennek ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Opcionális: abbahagyhatjuk a figyelést, ha már látható
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // 10%-os láthatóságnál indul
        rootMargin: '0px 0px -50px 0px' // Kicsit előbb indul
    });

    fadeElements.forEach(el => observer.observe(el));

    // --- Egyszerű sötét mód váltó (opcionális, de jól mutat) ---
    // Ide lehet majd bővíteni, ha szeretnéd.

    // --- Konzol üzenet (már csak a hangulat miatt) ---
    console.log('🧭 IRÁNYTŰ – „Az igazság nem elsősorban birtoklás, hanem kapcsolódás.”');
});