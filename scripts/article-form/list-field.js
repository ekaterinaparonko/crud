export function initListField({
    container,
    addButton,
    placeholder,
    name,
    initialValues = []
}) {
    function createAutoResizeInput(input) {
        const measure = document.createElement('span');

        measure.style.position = 'absolute';
        measure.style.visibility = 'hidden';
        measure.style.whiteSpace = 'pre';
        measure.style.pointerEvents = 'none';

        document.body.appendChild(measure);

        function updateWidth() {
            const styles = window.getComputedStyle(input);

            measure.style.font = styles.font;
            measure.style.fontSize = styles.fontSize;
            measure.style.fontWeight = styles.fontWeight;
            measure.style.letterSpacing = styles.letterSpacing;

            measure.textContent =
                input.value || input.placeholder || '';

            input.style.width = `${measure.offsetWidth + 16}px`;
        }

        input.addEventListener('input', updateWidth);

        updateWidth();

        return () => {
            measure.remove();
        };
    }

    function createItem(value = '') {
        const item = document.createElement('div');

        item.className = 'article-form__list__item';

        const input = document.createElement('input');

        input.placeholder = placeholder;
        input.name = name;
        input.value = value;

        const destroyAutoResize =
            createAutoResizeInput(input);

        const removeButton = document.createElement('button');

        removeButton.type = 'button';

        removeButton.className =
            'article-form__list__item__remove-button';

        removeButton.innerHTML = `
            <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                stroke-width="1" 
                stroke-linecap="round" 
                stroke-linejoin="round"
            >
                <path d="M5 12h14"></path>
                <path d="M12 5v14"></path>
            </svg>
        `;

        removeButton.addEventListener('click', () => {
            destroyAutoResize();
            item.remove();
        });

        item.append(input, removeButton);

        return item;
    }

    function addItem(value = '') {
        container.insertBefore(
            createItem(value),
            addButton
        );
    }

    const items = container.querySelectorAll(
        '.article-form__list__item'
    );

    items.forEach(element => element.remove());

    if (initialValues.length) {
        initialValues.forEach(v => addItem(v));
    } else {
        addItem();
    }

    if (!addButton.__bound) {
        addButton.addEventListener('click', () => {
            addItem();
        });

        addButton.__bound = true;
    }

    return {
        getValues() {
            const inputs = container.querySelectorAll(
                `input[name="${name}"]`
            );

            return Array.from(inputs)
                .map(input => input.value.trim())
                .filter(Boolean);
        }
    };
}