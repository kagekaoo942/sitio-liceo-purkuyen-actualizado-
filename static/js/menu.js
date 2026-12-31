const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const menuBackdrop = document.querySelector('.menu-backdrop');
const menuClose = document.querySelector('.menu-close');

function setMenuOpen(isOpen) {
    if (isOpen) {
        menu.hidden = false;
        menuBackdrop.hidden = false;
        menu.inert = false;
        menu.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => {
            menu.classList.add('is-open');
            menuBackdrop.classList.add('is-visible');
        });
        menu.querySelector('a').focus();
    } else {
        menu.classList.remove('is-open');
        menuBackdrop.classList.remove('is-visible');
        menu.inert = true;
        menu.setAttribute('aria-hidden', 'true');
    }
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de secciones' : 'Abrir menú de secciones');

    if (!isOpen) {
        menuToggle.focus();
    }
}

menu.addEventListener('transitionend', (event) => {
    if (event.propertyName === 'transform' && !menu.classList.contains('is-open')) {
        menu.hidden = true;
        menuBackdrop.hidden = true;
    }
});

menuToggle.addEventListener('click', () => {
    setMenuOpen(menu.hidden);
});

menuClose.addEventListener('click', () => {
    setMenuOpen(false);
});

menuBackdrop.addEventListener('click', () => {
    setMenuOpen(false);
});

menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
        setMenuOpen(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});
