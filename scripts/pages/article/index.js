import { getArticlePageTemplate } from './template.js';
import { getArticleById } from '../../shared/storage.js';
import { formatDateToRu } from '../../shared/date.js';

export function loadArticlePage(container, params) {
    const page = getArticlePageTemplate();

    const id = extractId(params.slugId);
    const article = getArticleById(id);

    container.innerHTML = '';

    if (!article) {
        container.innerHTML = '<h1>Статья не найдена</h1>';
        return;
    }

    page.elements.title.textContent = article.title || 'Без названия';

    page.elements.description.textContent = article.description || '';

    const formattedDate = formatDateToRu(article.date);
    const authors = (article.authors || []).join(', ');

    const metaParts = [];

    if (formattedDate) {
        metaParts.push(`<div class="article-page__meta-item">${formattedDate}</div>`);
    }

    if (authors) {
        metaParts.push(`<div class="article-page__meta-item">${authors}</div>`);
    }

    page.elements.meta.innerHTML = metaParts.join('<span>|</span>');

    page.elements.tags.innerHTML = (article.tags || [])
        .map(tag => `<span class="article-page__tag"># ${tag}</span>`)
        .join('');

    page.elements.content.innerHTML = '';

    (article.content?.blocks || []).forEach(block => {
        if (block.type === 'paragraph') {
            const p = document.createElement('p');
            p.innerHTML = block.data.text;
            page.elements.content.appendChild(p);
        }
    });

    container.appendChild(page.content);
}

function extractId(slugId) {
    return slugId.split('__').at(-1);
}