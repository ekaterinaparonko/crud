import { createArticle, updateArticle } from '../shared/storage.js';
import { closeModal } from '../shared/modal.js';
import { validateArticleForm, validateArticleData } from './validate-article-form.js';
import { showConfirm } from '../shared/confirm.js';

export function initArticleActions({
    form,
    buildData,
    article,
    onSubmit,
    isEditMode
}) {
    async function handleSave(isDraft = false) {
        const isFormValid = validateArticleForm(form.elements);
        if (!isFormValid) return;

        const data = await buildData();
        
        const dataValidation = validateArticleData(data);
        if (!dataValidation.isValid) {
            await showConfirm(dataValidation.errors.join('\n'));
            return
        }

        if (isEditMode) {
            updateArticle(article.id, {
                ...data,
                isDraft
            });
        } else {
            createArticle({
                ...data,
                isDraft
            });
        }

        onSubmit?.();
        closeModal(window.modal);
    }

    form.elements.saveButton.addEventListener('click', async () => {
        await handleSave(false);
    });

    form.elements.draftButton.addEventListener('click', async () => {
        await handleSave(true);
    });
}