export function createInputField(configuration) {
    const label = document.createElement('label');
    label.className = 'article-form__label';
    label.htmlFor = configuration.name;
    label.textContent = configuration.label;

    const input = document.createElement('input');
    input.placeholder = configuration.placeholder;
    input.className = 'article-form__input';
    input.name = configuration.name;
    input.id = configuration.name;
    input.maxLength = configuration.maximumLength;
    
    if (configuration.required) {
        input.dataset.required = 'true';
    }
    
    if (configuration.minimumLength) {
        input.dataset.minLength = String(configuration.minimumLength);
    }
    
    if (configuration.maximumLength) {
        input.dataset.maxLength = String(configuration.maximumLength);
    }

    const caption = document.createElement('span');
    caption.className = 'article-form__caption';
    caption.textContent = `0 / ${configuration.maximumLength}`;

    const field = document.createElement('div');
    field.className = 'article-form__field';
    
    if (configuration.required) {
        field.dataset.required = 'true';
    }
    
    field.append(label, input, caption);

    return {
        field,
        input,
        caption
    };
}

export function createTextareaField(configuration) {
    const label = document.createElement('label');
    label.className = 'article-form__label';
    label.htmlFor = configuration.name;
    label.textContent = configuration.label;

    const textarea = document.createElement('textarea');
    textarea.placeholder = configuration.placeholder;
    textarea.className = 'article-form__textarea';
    textarea.name = configuration.name;
    textarea.id = configuration.name;
    textarea.maxLength = configuration.maximumLength;
    textarea.dataset.maxLength = String(configuration.maximumLength);

    const caption = document.createElement('span');
    caption.className = 'article-form__caption';
    caption.textContent = `0 / ${configuration.maximumLength}`;

    const field = document.createElement('div');
    field.className = 'article-form__field';
    field.append(label, textarea, caption);

    return {
        field,
        textarea,
        caption
    };
}

export function createDateField() {
    const label = document.createElement('label');
    label.className = 'article-form__label';
    label.htmlFor = 'date';
    label.textContent = 'Дата публикации';

    const input = document.createElement('input');
    input.type = 'date';
    input.className = 'article-form__input';
    input.name = 'date';
    input.id = 'date';
    input.dataset.required = 'true';

    const field = document.createElement('div');
    field.className = 'article-form__field';
    field.dataset.required = 'true';
    field.append(label, input);

    return {
        field,
        input
    };
}

export function createCoverField() {
    const label = document.createElement('span');
    label.className = 'article-form__label';
    label.textContent = 'Обложка статьи';

    const preview = document.createElement('div');
    preview.className = 'article-form__cover-preview';

    const uploadButton = document.createElement('button');
    uploadButton.className = 'article-form__cover-upload-button';
    uploadButton.type = 'button';
    uploadButton.textContent = 'Загрузить обложку';

    const removeButton = document.createElement('button');
    removeButton.className = 'article-form__cover-remove-button';
    removeButton.type = 'button';
    removeButton.textContent = 'Удалить обложку';
    removeButton.style.display = 'none';

    const actions = document.createElement('div');
    actions.className = 'article-form__cover-actions';
    actions.append(uploadButton, removeButton);

    const field = document.createElement('div');
    field.className = 'article-form__field';
    field.append(label, preview, actions);

    return {
        field,
        preview,
        uploadButton,
        removeButton
    };
}

export function createListField(labelText, buttonClassName) {
    const label = document.createElement('span');
    label.className = 'article-form__label';
    label.textContent = labelText;

    const wrapper = document.createElement('div');
    wrapper.className = 'article-form__list-wrapper';

    const container = document.createElement('div');
    container.className = 'article-form__list';

    const addButton = document.createElement('button');
    addButton.className = buttonClassName;
    addButton.type = 'button';
    addButton.innerHTML = `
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
            class="lucide lucide-plus-icon lucide-plus"
        >
            <path d="M5 12h14"/>
            <path d="M12 5v14"/>
        </svg>
    `;

    container.append(addButton);
    wrapper.append(container);

    const field = document.createElement('div');
    field.className = 'article-form__field';
    field.dataset.requiredList = 'true';
    field.append(label, wrapper);

    return {
        field,
        container,
        addButton
    };
}

export function createEditorField() {
    const label = document.createElement('span');
    label.className = 'article-form__label';
    label.textContent = 'Содержание статьи';

    const container = document.createElement('div');
    container.id = 'editorjs';

    const field = document.createElement('div');
    field.className = 'article-form__field';
    field.append(label, container);

    return {
        field,
        container
    };
}

export function createActionButtons() {
    const container = document.createElement('div');
    container.className = 'article-form__actions';

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Отмена';
    cancelButton.type = 'button';
    cancelButton.name = 'cancel';
    cancelButton.className = 'article-form__cancel-button';

    const draftButton = document.createElement('button');
    draftButton.textContent = 'Сохранить как черновик';
    draftButton.type = 'button';
    draftButton.name = 'draft';

    const saveButton = document.createElement('button');
    saveButton.textContent = 'Добавить статью';
    saveButton.type = 'button';
    saveButton.name = 'save';

    function createSeparator() {
        const separator = document.createElement('div');
        separator.className = 'article-form__actions-separator';
        return separator;
    }

    container.append(cancelButton, createSeparator(), draftButton, saveButton);

    return {
        container,
        cancelButton,
        draftButton,
        saveButton
    };
}