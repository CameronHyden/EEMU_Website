// Tells the CSS that JS is running, so the arrow buttons show
document.documentElement.classList.add('js');

// Set up every carousel on the page (one per crawl card)
document.querySelectorAll('.carousel').forEach((carousel) => {
    const slides = carousel.querySelector('.slides');
    const items = slides.querySelectorAll('.slide');
    const dotsWrap = carousel.nextElementSibling;   // the .dots div right after it

    // Which slide is currently showing
    const current = () => Math.round(slides.scrollLeft / slides.clientWidth);

    // Go to a slide (wraps round at either end)
    const goTo = (i) => {
        const n = (i + items.length) % items.length;
        slides.scrollTo({ left: n * slides.clientWidth });
    };

    // One dot per slide
    items.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'dot';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll('.dot');

    const updateDots = () => {
        const c = current();
        dots.forEach((d, i) => d.setAttribute('aria-current', i === c));
    };

    carousel.querySelector('.prev').addEventListener('click', () => goTo(current() - 1));
    carousel.querySelector('.next').addEventListener('click', () => goTo(current() + 1));
    slides.addEventListener('scroll', updateDots, { passive: true });
    updateDots();
});
