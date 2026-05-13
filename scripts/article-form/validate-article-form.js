const VALIDATORS = {
    required: (element) => {
        const value = element.value.trim();
        return value.length > 0;
    },
    minLength: (element, length) => {
        return element.value.trim().length >= length;
    },
    maxLength: (element, length) => {
        return element.value.trim().length <= length;
    },
    requiredList: (fieldElement) => {
        const inputs = fieldElement.querySelectorAll(
            '.article-form__list__item input'
        );
        return Array.from(inputs).some(input => input.value.trim().length > 0);
    }
};

function setInvalid(element, isInvalid) {
    if (isInvalid) {
        element.dataset.invalidInput = 'true';
    } else {
        delete element.dataset.invalidInput;
    }
}

function setListInvalid(fieldElement, isInvalid) {
    const items = fieldElement.querySelectorAll('.article-form__list__item');
    items.forEach(item => {
        if (isInvalid) {
            item.dataset.invalidInput = 'true';
        } else {
            delete item.dataset.invalidInput;
        }
    });
}

function clearOnInput(element) {
    element.addEventListener('input', () => {
        if (element.dataset.invalidInput === 'true') {
            delete element.dataset.invalidInput;
        }
    }, { once: false });
}

function clearListOnInput(fieldElement) {
    const inputs = fieldElement.querySelectorAll(
        '.article-form__list__item input'
    );
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            setListInvalid(fieldElement, false);
        }, { once: false });
    });
}

function validateElement(element) {
    const validators = {};

    if (element.dataset.required === 'true') {
        validators.required = { fn: VALIDATORS.required };
    }

    if (element.dataset.minLength) {
        validators.minLength = {
            fn: VALIDATORS.minLength,
            arg: parseInt(element.dataset.minLength)
        };
    }

    if (element.dataset.maxLength) {
        validators.maxLength = {
            fn: VALIDATORS.maxLength,
            arg: parseInt(element.dataset.maxLength)
        };
    }

    return validators;
}

export function validateArticleForm(formElements) {
    let isValid = true;
    let firstInvalidField = null;

    const formElement = Object.values(formElements).find(
        element => element instanceof HTMLElement
    )?.closest('.article-form');

    const allElements = Object.values(formElements).filter(
        element => element instanceof HTMLElement &&
            (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA')
    );

    allElements.forEach(element => {
        if (!element.__clearBound) {
            clearOnInput(element);
            element.__clearBound = true;
        }

        const validators = validateElement(element);

        Object.entries(validators).forEach(([key, { fn, arg }]) => {
            const passed = arg ? fn(element, arg) : fn(element);

            if (!passed) {
                setInvalid(element, true);
                isValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = element.closest('.article-form__field');
                }
            }
        });
    });

    if (formElement) {
        const listFields = formElement.querySelectorAll('.article-form__field[data-required-list="true"]');
        
        listFields.forEach(fieldElement => {
            if (!fieldElement.__clearListBound) {
                clearListOnInput(fieldElement);
                fieldElement.__clearListBound = true;
            }

            if (!VALIDATORS.requiredList(fieldElement)) {
                setListInvalid(fieldElement, true);
                isValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = fieldElement;
                }
            }
        });
    }

    if (!isValid && firstInvalidField) {
        firstInvalidField.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }

    return isValid;
}

export function validateArticleData({ title, authors, tags, content }) {
    const errors = [];

    if (!title || title.trim().length < 3 || title.trim().length > 64) {
        errors.push('Заголовок обязателен (3-64 символа)');
    }

    if (!authors || authors.length === 0) {
        errors.push('Необходимо указать хотя бы одного автора');
    }

    if (!tags || tags.length === 0) {
        errors.push('Необходимо указать хотя бы один тег');
    }

    if (!content || !content.blocks || content.blocks.length === 0) {
        errors.push('Содержание статьи обязательно');
    } else {
        const textContent = content.blocks
            .filter(b => b.type === 'paragraph')
            .map(b => b.data.text)
            .join(' ')
            .trim();

        if (textContent.length < 50) {
            errors.push('Содержание должно быть минимум 50 символов');
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}