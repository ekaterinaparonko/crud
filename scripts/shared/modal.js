import { showConfirm } from './confirm.js';

let scrollLocks = 0;

function lockScroll() {
    scrollLocks += 1;

    if (scrollLocks === 1) {
        document.body.style.overflow = 'hidden';
    }
}

function unlockScroll() {
    scrollLocks -= 1;

    if (scrollLocks <= 0) {
        scrollLocks = 0;
        document.body.style.overflow = '';
    }
}

export function initializeModal(modal) {
    const closeButton = modal.querySelector(
        '.modal__window__header__close-button'
    );

    closeButton.addEventListener('click', async () => {
        const confirmed = await showConfirm('Точно закрыть окно? Несохраненные изменения сотрутся!');
        
        if (confirmed) {
            closeModal(modal);
        }
    });

    window.modal = modal;
}

export function openModal(modal, title, content) {
    const modalTitle = modal.querySelector(
        '.modal__window__header__title'
    );

    modalTitle.textContent = title;

    const modalBody = modal.querySelector(
        '.modal__window__body'
    );

    modalBody.innerHTML = '';

    modalBody.append(content);

    modal.setAttribute('data-hidden', false);

    lockScroll();
}

export function closeModal(modal) {
    const modalTitle = modal.querySelector(
        '.modal__window__header__title'
    );

    modalTitle.textContent = '';

    const modalBody = modal.querySelector(
        '.modal__window__body'
    );

    modalBody.innerHTML = '';

    modal.setAttribute('data-hidden', true);

    unlockScroll();
}