import { createCharacterCounter } from './character-counter.js';
import {
    createInputField,
    createTextareaField,
    createDateField,
    createCoverField,
    createListField,
    createEditorField,
    createActionButtons
} from './create-field-elements.js';

export function getArticleFormTemplate() {
    const TITLE_MAX_LENGTH = 64;
    const DESCRIPTION_MAX_LENGTH = 256;

    const container = document.createElement('div');
    container.className = 'article-form';

    const formGroup = document.createElement('div');
    formGroup.className = 'article-form__group';

    const titleField = createInputField({
        name: 'title',
        label: 'Заголовок статьи',
        placeholder: 'Введите заголовок',
        maximumLength: TITLE_MAX_LENGTH,
        required: true,
        minimumLength: 1
    });

    const titleCounter = createCharacterCounter(
        titleField.input,
        titleField.caption,
        TITLE_MAX_LENGTH
    );

    const descriptionField = createTextareaField({
        name: 'description',
        label: 'Краткое описание',
        placeholder: 'Введите краткое описание',
        maximumLength: DESCRIPTION_MAX_LENGTH
    });

    const descriptionCounter = createCharacterCounter(
        descriptionField.textarea,
        descriptionField.caption,
        DESCRIPTION_MAX_LENGTH
    );

    const dateField = createDateField();
    const coverField = createCoverField();

    formGroup.append(
        titleField.field,
        descriptionField.field,
        dateField.field,
        coverField.field
    );

    const authorsField = createListField('Авторы', 'article-form__add-item-button');
    const tagsField = createListField('Теги', 'article-form__add-item-button');

    const listsContainer = document.createElement('div');
    listsContainer.className = 'article-form__group';
    listsContainer.append(authorsField.field, tagsField.field);

    const editorField = createEditorField();
    const actionButtons = createActionButtons();

    container.append(
        formGroup,
        listsContainer,
        editorField.field,
        actionButtons.container
    );

    function updateCounters() {
        titleCounter.update();
        descriptionCounter.update();
    }

    return {
        content: container,
        elements: {
            titleInput: titleField.input,
            descriptionTextarea: descriptionField.textarea,
            dateInput: dateField.input,
            coverPreview: coverField.preview,
            coverUploadButton: coverField.uploadButton,
            coverRemoveButton: coverField.removeButton,
            authorsContainer: authorsField.container,
            addAuthorButton: authorsField.addButton,
            tagsContainer: tagsField.container,
            addTagButton: tagsField.addButton,
            editorContainer: editorField.container,
            saveButton: actionButtons.saveButton,
            draftButton: actionButtons.draftButton,
            cancelButton: actionButtons.cancelButton
        },
        updateCounters
    };
}