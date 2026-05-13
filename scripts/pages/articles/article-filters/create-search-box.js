import { state } from './state.js';
import { renderFilteredArticles } from './render-filtered-articles.js';

export function createSearchBox() {
    const wrapper = document.createElement('div');
    wrapper.className = 'article-filters__search';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Поиск по заголовку, описанию или тегам';
    input.className = 'article-filters__search-input';
    
    let debounceTimer;
    input.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            state.currentSearchQuery = e.target.value.trim().toLowerCase();
            state.currentPage = 0;
            renderFilteredArticles(state.articlesListContainer);
        }, 300);
    });
    
    wrapper.appendChild(input);
    return wrapper;
}