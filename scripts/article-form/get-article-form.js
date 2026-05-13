import { getArticleFormTemplate } from './get-article-form-template.js';
import { initListField } from './list-field.js';
import { initEditor } from './editor.js';
import { buildArticleData } from './build-article-data.js';
import { initArticleActions } from './article-form-actions.js';
import { initImageUpload } from '../shared/image-upload.js';
import { closeModal } from '../shared/modal.js';

export function getArticleForm({ article = null, onSubmit } = {}) {
    const isEditMode = Boolean(article);
    const form = getArticleFormTemplate();

    if (article) {
        form.elements.titleInput.value = article.title || '';
        form.elements.descriptionTextarea.value = article.description || '';
        form.elements.dateInput.value = article.date || '';
        
        form.updateCounters();
    }

    const imageUpload = initImageUpload({
        input: form.elements.coverUploadButton,
        preview: form.elements.coverPreview,
        onImageChange: (hasImage) => {
            form.elements.coverRemoveButton.style.display = hasImage ? 'inline-block' : 'none';
        }
    });

    if (article?.coverImage) {
        imageUpload.setImage(article.coverImage);
    }

    form.elements.coverRemoveButton.addEventListener('click', () => {
        imageUpload.removeImage();
    });

    const authorsField = initListField({
        container: form.elements.authorsContainer,
        addButton: form.elements.addAuthorButton,
        placeholder: 'Автор',
        name: 'author',
        initialValues: article?.authors || []
    });

    const tagsField = initListField({
        container: form.elements.tagsContainer,
        addButton: form.elements.addTagButton,
        placeholder: 'Тег',
        name: 'tag',
        initialValues: article?.tags || []
    });

    const editor = initEditor({
        container: form.elements.editorContainer,
        data: article?.content
    });

    const buildData = async () => {
        const data = await buildArticleData({
            form,
            editor,
            authorsField,
            tagsField
        });
        return {
            ...data,
            coverImage: imageUpload.getImage()
        };
    };

    form.elements.cancelButton.addEventListener('click', () => {
        closeModal(window.modal);
    });

    initArticleActions({
        form,
        buildData,
        article,
        onSubmit,
        isEditMode
    });

    applyFormMode(form, isEditMode, article);

    return form.content;
}

function applyFormMode(form, isEditMode, article) {
    if (!isEditMode) return;

    form.elements.saveButton.textContent = article?.isDraft
        ? 'Опубликовать'
        : 'Сохранить';

    form.elements.draftButton.textContent = 'Сохранить как черновик';
}