const navigation = document.getElementById('mainNav');
const menuButton = navigation.querySelector('.nav-toggle');
const sectionLinks = [...navigation.querySelectorAll('.site-links a')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
let currentLink;

function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.hidden = false;
menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
});

document.addEventListener('click', event => {
    if (!navigation.contains(event.target) || event.target.closest('.site-links a, .site-mark')) {
        closeMenu();
    }
});

navigation.addEventListener('focusout', event => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget)) closeMenu();
});

navigation.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
    }
});

function updateCurrentSection() {
    const threshold = navigation.offsetHeight + 32;
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
    const index = atBottom
        ? sections.length - 1
        : sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
    const nextLink = sectionLinks[index];

    if (nextLink === currentLink) return;

    currentLink?.removeAttribute('aria-current');
    nextLink?.setAttribute('aria-current', 'location');
    currentLink = nextLink;
}

window.addEventListener('scroll', updateCurrentSection, { passive: true });
window.addEventListener('resize', updateCurrentSection);
window.addEventListener('load', updateCurrentSection);

new ResizeObserver(() => {
    document.documentElement.style.setProperty('--nav-offset', `${navigation.offsetHeight}px`);
    updateCurrentSection();
}).observe(navigation);
