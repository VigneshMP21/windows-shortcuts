/* ── Back-to-top button ── */
window.addEventListener('scroll', function () {
    const btn = document.querySelector('.back-to-top');
    if (btn) btn.style.display = window.pageYOffset > 300 ? 'flex' : 'none';
});

/* ── Scroll-reveal for sections ── */
const allSections = document.querySelectorAll('section');

setTimeout(() => {
    allSections.forEach(s => s.classList.add('visible'));
}, 2000);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

allSections.forEach(s => { s.classList.add('fade-in-section'); observer.observe(s); });

/* ── Build print-only container at page load ── */
(function buildPrintContainer() {
    const container = document.createElement('div');
    container.id = 'print-only';

    // Title block
    const titleBlock = document.createElement('div');
    titleBlock.id = 'print-title-block';
    titleBlock.innerHTML =
        '<div id="print-title">Windows Keyboard Shortcuts – Ultimate Cheat Sheet</div>' +
        '<p id="print-desc">This comprehensive cheat sheet provides a quick reference for essential Windows keyboard shortcuts. ' +
        'Use these shortcuts to boost your productivity and navigate Windows 10/11 more efficiently. ' +
        'Press the corresponding key combinations to perform actions instantly without reaching for your mouse.</p>';
    container.appendChild(titleBlock);

    // Clone every section cleanly
    document.querySelectorAll('section').forEach(function(sec) {
        const clone = sec.cloneNode(true);
        // Strip all classes and inline styles so nothing is hidden
        clone.className = 'print-section';
        clone.removeAttribute('style');
        // Also clean child elements
        clone.querySelectorAll('*').forEach(function(el) {
            el.removeAttribute('style');
        });
        container.appendChild(clone);
    });

    document.body.appendChild(container);
})();