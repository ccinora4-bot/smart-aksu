// АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ

const revealElements = document.querySelectorAll(
    '.about, .reserve-info, .routes-section, .guide-section, .sos-section, .pulse-section'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});