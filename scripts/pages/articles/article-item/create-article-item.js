import {
    createViewButton,
    createEditButton,
    createExportButton,
    createDeleteButton
} from './article-item-buttons.js';

import { bindArticleItemActions } from './article-item-actions.js';

export function createArticleItem(article) {
    const item = document.createElement('article');
    item.className = 'article-item';

    if (article.isDraft) {
        item.dataset.draft = 'true';
    }

    const imageContainer = document.createElement('div');
    imageContainer.className = 'article-item__image-container';

    if (article.coverImage) {
        const image = document.createElement('img');
        image.className = 'article-item__image';
        image.src = article.coverImage;
        image.alt = article.title || 'Обложка статьи';

        imageContainer.appendChild(image);
    }

    const overlay = document.createElement('div');
    overlay.className = 'article-item__overlay';

    const status = document.createElement('span');
    status.className = 'article-item__status';

    const statusType = article.isDraft
        ? 'draft'
        : 'published';

    status.dataset.status = statusType;

    status.textContent = article.isDraft
        ? 'Черновик'
        : 'Опубликовано';

    overlay.appendChild(status);
    imageContainer.appendChild(overlay);

    const info = document.createElement('div');
    info.className = 'article-item__info';

    const title = document.createElement('h3');
    title.className = 'article-item__title';
    title.textContent = article.title || 'Без названия';

    const tags = document.createElement('div');
    tags.className = 'article-item__tags';

    (article.tags || []).forEach(tagText => {
        const tag = document.createElement('span');
        tag.className = 'article-item__tag';
        tag.textContent = tagText;

        tags.appendChild(tag);
    });

    const description = document.createElement('p');
    description.className = 'article-item__description';
    description.textContent = article.description || '';

    const meta = document.createElement('div');
    meta.className = 'article-item__meta';

    const authors = document.createElement('span');
    authors.className = 'article-item__authors';
    authors.textContent = (article.authors || []).join(', ');

    const date = document.createElement('span');
    date.className = 'article-item__date';

    if (article.date) {
        date.textContent = new Date(article.date)
            .toLocaleDateString('ru-RU');
    }

    meta.append(authors, date);

    info.append(
        title,
        tags,
        description,
        meta
    );

    const actions = document.createElement('div');
    actions.className = 'article-item__actions';

    const viewSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.4" stroke-linecap="round"
        stroke-linejoin="round">
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/>
            <circle cx="12" cy="12" r="3"/>
        </svg>
    `;

    const editSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.4" stroke-linecap="round"
        stroke-linejoin="round">
            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
        </svg>
    `;

    const exportSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.5" stroke-linecap="round"
        stroke-linejoin="round">
            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/>
            <path d="M14 2v5a1 1 0 0 0 1 1h5"/>
            <path d="M12 12v6"/>
            <path d="m15 15-3-3-3 3"/>
        </svg>
    `;

    const deleteSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.5" stroke-linecap="round"
        stroke-linejoin="round">
            <path d="M10 11v6"/>
            <path d="M14 11v6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
            <path d="M3 6h18"/>
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        </svg>
    `;

    const buttons = {
        view: createViewButton(viewSvg),
        edit: createEditButton(editSvg),
        export: createExportButton(exportSvg),
        delete: createDeleteButton(deleteSvg)
    };

    bindArticleItemActions({
        article,
        item,
        buttons
    });

    actions.append(
        buttons.view,
        buttons.edit,
        buttons.export,
        buttons.delete
    );

    item.append(
        imageContainer,
        info,
        actions
    );

    return item;
}