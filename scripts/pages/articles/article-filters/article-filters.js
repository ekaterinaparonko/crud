import { on, off } from '../../../shared/event-bus.js';
import { state } from './state.js';
import { createSearchBox } from './create-search-box.js';
import { createFilterTabs } from './create-filter-tabs.js';
import { createTagsFilter } from './create-tags-filter.js';
import { createSortSelect } from './create-sort-select.js';
import { renderFilteredArticles, setTagsFilterWrapper } from './render-filtered-articles.js';

function createSeparator() {
    const separator = document.createElement('div');
    separator.className = 'article-filters__separator';
    return separator;
}

export function initArticleFilters(container, listContainer) {
    state.articlesListContainer = listContainer;
    
    const filtersContainer = document.createElement('div');
    filtersContainer.className = 'article-filters';
    filtersContainer.dataset.hidden = 'true';
    
    const searchBox = createSearchBox();
    const filterTabs = createFilterTabs();
    const tagsFilter = createTagsFilter();
    const sortSelect = createSortSelect();
    
    setTagsFilterWrapper(tagsFilter);
    
    const filtersRow = document.createElement('div');
    filtersRow.className = 'article-filters__row';
    filtersRow.append(
        searchBox, 
        createSeparator(),
        sortSelect, 
        tagsFilter,
        createSeparator(), 
        filterTabs
    );

    filtersContainer.append(filtersRow);
    container.insertBefore(filtersContainer, listContainer);
    
    state.renderArticlesFn = () => renderFilteredArticles(listContainer);
    
    on('articles:changed', state.renderArticlesFn);
    
    renderFilteredArticles(listContainer);
}

export function destroyArticleFilters() {
    if (state.renderArticlesFn) {
        off('articles:changed', state.renderArticlesFn);
    }
}