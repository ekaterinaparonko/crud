const THRESHOLD_CONFIG = {
    danger: {
        ratio: 0.95,
        color: 'var(--color-danger-400)'
    },
    warning: {
        ratio: 0.88,
        color: 'var(--color-warning-500)'
    },
    notice: {
        ratio: 0.8,
        color: 'var(--color-notice-500)'
    },
    default: {
        color: 'var(--color-neutral-400)'
    }
};

export function createCharacterCounter(inputElement, captionElement, maximumLength) {
    function update() {
        const length = inputElement.value.length;
        captionElement.textContent = `${length} / ${maximumLength}`;

        const ratio = length / maximumLength;

        if (ratio >= THRESHOLD_CONFIG.danger.ratio) {
            captionElement.style.color = THRESHOLD_CONFIG.danger.color;
        } else if (ratio >= THRESHOLD_CONFIG.warning.ratio) {
            captionElement.style.color = THRESHOLD_CONFIG.warning.color;
        } else if (ratio >= THRESHOLD_CONFIG.notice.ratio) {
            captionElement.style.color = THRESHOLD_CONFIG.notice.color;
        } else {
            captionElement.style.color = THRESHOLD_CONFIG.default.color;
        }
    }

    inputElement.addEventListener('input', update);

    return {
        update,
        getMaximumLength() {
            return maximumLength;
        }
    };
}