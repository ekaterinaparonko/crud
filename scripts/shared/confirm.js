let confirmInstance = null;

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

export function initConfirm() {
    let confirmContainer = document.querySelector('.confirm-modal');

    if (!confirmContainer) {
        confirmContainer = document.createElement('div');

        confirmContainer.className = 'confirm-modal';
        confirmContainer.dataset.hidden = 'true';

        confirmContainer.innerHTML = `
            <div class="confirm-modal__window">
                <div class="confirm-modal__body">
                    <p class="confirm-modal__message"></p>
                </div>

                <div class="confirm-modal__actions">
                    <button class="confirm-modal__cancel-button">
                        Отмена
                    </button>

                    <button class="confirm-modal__ok-button">
                        Хорошо
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(confirmContainer);
    }

    const messageEl = confirmContainer.querySelector(
        '.confirm-modal__message'
    );

    const cancelBtn = confirmContainer.querySelector(
        '.confirm-modal__cancel-button'
    );

    const okBtn = confirmContainer.querySelector(
        '.confirm-modal__ok-button'
    );

    function showConfirm(message) {
        return new Promise((resolve) => {
            messageEl.textContent = message;

            confirmContainer.dataset.hidden = 'false';

            lockScroll();

            function cleanup() {
                confirmContainer.dataset.hidden = 'true';

                unlockScroll();

                cancelBtn.removeEventListener(
                    'click',
                    handleCancel
                );

                okBtn.removeEventListener(
                    'click',
                    handleOk
                );

                document.removeEventListener(
                    'keydown',
                    handleKeydown
                );
            }

            function handleCancel() {
                cleanup();
                resolve(false);
            }

            function handleOk() {
                cleanup();
                resolve(true);
            }

            function handleKeydown(e) {
                if (e.key === 'Escape') {
                    handleCancel();
                }

                if (e.key === 'Enter') {
                    handleOk();
                }
            }

            cancelBtn.addEventListener(
                'click',
                handleCancel
            );

            okBtn.addEventListener(
                'click',
                handleOk
            );

            document.addEventListener(
                'keydown',
                handleKeydown
            );
        });
    }

    return {
        showConfirm
    };
}

export async function showConfirm(message) {
    if (!confirmInstance) {
        confirmInstance = initConfirm();
    }

    return confirmInstance.showConfirm(message);
}