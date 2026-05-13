import { getArticles } from '../../../shared/storage.js';
import { state } from './state.js';
import { createMultiSelect } from './create-multi-select.js';
import { renderFilteredArticles } from './render-filtered-articles.js';

export function createTagsFilter() {
    const wrapper = document.createElement('div');
    wrapper.className = 'article-filters__tags';
    
    const multiSelect = createMultiSelect({
        placeholder: 'Выберите теги...',
        searchPlaceholder: 'Поиск тегов...',
        emptyMessage: 'Нет тегов',
        onChange: (selectedTags) => {
            state.currentSelectedTags = new Set(selectedTags);
            state.currentPage = 0;
            renderFilteredArticles(state.articlesListContainer);
        }
    });
    
    wrapper.appendChild(multiSelect);
    
    function updateTagsList() {
        const articles = getArticles();
        const allTags = new Set();
        articles.forEach(article => {
            if (article.tags && Array.isArray(article.tags)) {
                article.tags.forEach(tag => allTags.add(tag));
            }
        });
        
        const sortedTags = Array.from(allTags).sort();
        multiSelect.setOptions(sortedTags, Array.from(state.currentSelectedTags));
    }
    
    wrapper.updateTagsList = updateTagsList;
    
    updateTagsList();
    
    return wrapper;
}