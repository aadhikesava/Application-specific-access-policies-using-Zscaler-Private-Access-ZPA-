document.addEventListener('DOMContentLoaded', () => {
    // Scroll event for Navigation Bar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-slate-950/90', 'backdrop-blur-md', 'border-b', 'border-white/5');
            navbar.classList.remove('bg-transparent', 'py-6');
            navbar.classList.add('py-4');
        } else {
            navbar.classList.remove('bg-slate-950/90', 'backdrop-blur-md', 'border-b', 'border-white/5', 'py-4');
            navbar.classList.add('bg-transparent', 'py-6');
        }
    });

    // Intersection Observer for Fade-in effects
    const observerOptions = {
        root: null,
        rootMargin: '-100px',
        threshold: 0
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => fadeObserver.observe(el));
});
