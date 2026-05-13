import { deleteArticle } from '../../../shared/storage.js';
import { openModal } from '../../../shared/modal.js';
import { getArticleForm } from '../../../article-form/get-article-form.js';
import { exportArticleToPDF } from '../../../shared/export-article-pdf.js';
import { showConfirm } from '../../../shared/confirm.js';

export function bindArticleItemActions({
    article,
    item,
    buttons
}) {
    buttons.view.addEventListener('click', () => {
        const url = `/index.html#/articles/${article.slug}__${article.id}`;
        window.open(url, '_blank');
    });

    buttons.edit.addEventListener('click', () => {
        const content = getArticleForm({ article });
        openModal(window.modal, 'Редактирование статьи', content);
    });

    buttons.export.addEventListener('click', () => {
        exportArticleToPDF(article);
    });

    buttons.delete.addEventListener('click', async () => {
        const confirmed = await showConfirm(
            'Вы уверены, что хотите удалить эту статью? Это действие нельзя отменить.'
        );
        
        if (confirmed) {
            deleteArticle(article.id);
            item.remove();
        }
    });
}