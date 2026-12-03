document.getElementById('main-content').addEventListener('click', event => {
    const button = event.target.closest('.abstract-toggle');
    if (!button) return;

    const abstract = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = abstract.hidden;
    abstract.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
});
