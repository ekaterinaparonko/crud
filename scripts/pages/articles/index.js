import { getArticlesTemplate } from './template.js';
import { renderPage } from '../../shared/render-page.js';
import { openModal } from '../../shared/modal.js';
import { getArticleForm } from '../../article-form/get-article-form.js';
import { on } from '../../shared/event-bus.js';
import { getArticles } from '../../shared/storage.js';
import { createArticleItem } from '../articles/article-item/create-article-item.js';
import { initArticleFilters, destroyArticleFilters } from './article-filters/article-filters.js';

export function loadArticlesPage(container) {
    const page = getArticlesTemplate();

    const headerActions = document.createElement('div');
    headerActions.className = 'page-content__action-container';
    headerActions.append(page.elements.filterToggleButton, page.elements.addButton);

    renderPage({
        container, 
        headerContent: headerActions,
        mainContent: page.content, 
        titleText: 'Добавленные статьи'
    });

    function renderArticles() {
        const articles = getArticles();

        const items = page.elements.list.querySelectorAll('.article-item');
        items.forEach(element => element.remove());

        articles.forEach(article => {
            const item = createArticleItem(article);
            page.elements.list.append(item);
        });
    }

    renderArticles();

    on('articles:changed', renderArticles);

    page.elements.addButton.addEventListener('click', () => {
        openModal(window.modal, 'Создание статьи', getArticleForm());
    });
    
    const articleContainer = document.querySelector('.article-container');
    let filters = null;
    
    if (articleContainer) {
        filters = initArticleFilters(articleContainer, page.elements.list);
    }
    
    page.elements.filterToggleButton.addEventListener('click', () => {
        const filtersContainer = articleContainer?.querySelector('.article-filters');
        if (filtersContainer) {
            const isHidden = filtersContainer.dataset.hidden === 'true';
            
            if (isHidden) {
                filtersContainer.dataset.hidden = 'false';
                page.elements.filterToggleButton.classList.add('article-container__filter-toggle-button--active');
            } else {
                filtersContainer.dataset.hidden = 'true';
                page.elements.filterToggleButton.classList.remove('article-container__filter-toggle-button--active');
            }
        }
    });
    
    return () => {
        destroyArticleFilters();
    };
}