import { state } from './state.js';
import { createGroupedMultiSelect } from './create-grouped-multi-select.js';
import { renderFilteredArticles } from './render-filtered-articles.js';

export function createSortSelect() {
    const wrapper = document.createElement('div');
    wrapper.className = 'article-filters__sort';
    
    const groups = [
        {
            name: 'По дате',
            options: [
                { value: 'date-desc', label: 'Сначала новые' },
                { value: 'date-asc', label: 'Сначала старые' }
            ]
        },
        {
            name: 'По алфавиту',
            options: [
                { value: 'title-asc', label: 'А–Я' },
                { value: 'title-desc', label: 'Я–А' }
            ]
        }
    ];
    
    const initialSelected = [];
    if (state.currentSortBy.date) initialSelected.push(state.currentSortBy.date);
    if (state.currentSortBy.title) initialSelected.push(state.currentSortBy.title);
    
    const multiSelect = createGroupedMultiSelect({
        groups,
        placeholder: 'Cортировка',
        onChange: (selectedValues) => {
            state.currentSortBy = {
                date: selectedValues.find(v => v.startsWith('date-')) || null,
                title: selectedValues.find(v => v.startsWith('title-')) || null
            };
            state.currentPage = 0;
            renderFilteredArticles(state.articlesListContainer);
        },
        initialSelected
    });
    
    wrapper.appendChild(multiSelect);
    
    return wrapper;
}