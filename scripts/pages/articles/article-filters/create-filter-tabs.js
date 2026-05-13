import { state } from './state.js';
import { renderFilteredArticles } from './render-filtered-articles.js';

export function createFilterTabs() {
    const tabsContainer = document.createElement('div');
    tabsContainer.className = 'article-filters__tabs';
    
    const filters = [
        { id: 'all', label: 'Все' },
        { id: 'published', label: 'Опубликованные' },
        { id: 'drafts', label: 'Черновики' }
    ];
    
    filters.forEach(filter => {
        const tab = document.createElement('button');
        tab.className = `article-filters__tab ${state.currentFilter === filter.id ? 'article-filters__tab--active' : ''}`;
        tab.textContent = filter.label;
        tab.dataset.filter = filter.id;
        
        tab.addEventListener('click', () => {
            document.querySelectorAll('.article-filters__tab').forEach(t => {
                t.classList.remove('article-filters__tab--active');
            });
            tab.classList.add('article-filters__tab--active');
            state.currentFilter = filter.id;
            state.currentPage = 0;
            renderFilteredArticles(state.articlesListContainer);
        });
        
        tabsContainer.appendChild(tab);
    });
    
    return tabsContainer;
}