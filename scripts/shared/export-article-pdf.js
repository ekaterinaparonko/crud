import { getArticlePageTemplate } from '../pages/article/template.js';
import { formatDateToRu } from './date.js';

export async function exportArticleToPDF(article) {
    const page = getArticlePageTemplate();

    page.elements.title.textContent = article.title || 'Без названия';
    page.elements.description.textContent = article.description || '';

    const formattedDate = formatDateToRu(article.date);

    page.elements.meta.innerHTML = `
        <div class="article-page__meta-item">
            ${formattedDate ? formattedDate + ',' : ''}
        </div>
        <div class="article-page__meta-item">
            ${(article.authors || []).join(', ')}
        </div>
    `;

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

    const clone = page.content.cloneNode(true);

    clone.style.padding = '0mm';
    clone.style.margin = '0';
    clone.style.boxSizing = 'border-box';

    const wrapper = document.createElement('div');
    wrapper.style.position = 'fixed';
    wrapper.style.left = '-99999px';
    wrapper.style.width = '150mm';
    wrapper.appendChild(clone);

    document.body.appendChild(wrapper);

    await html2pdf()
        .set({
            filename: `${article.slug || 'article'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        })
        .from(clone)
        .save();

    document.body.removeChild(wrapper);
}