const slides = document.querySelectorAll('.n17-slide');
for (const slide of slides) {
    slide.addEventListener('click', () => {
        clearActiveClasses();
        slide.classList.add('n17-active');
    });
}
function clearActiveClasses() {
    slides.forEach((slide) => {
        slide.classList.remove('n17-active');
    });
}