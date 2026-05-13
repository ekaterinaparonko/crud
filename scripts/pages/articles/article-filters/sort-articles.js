import { state } from './state.js';

export function sortArticles(articles) {
    let sorted = [...articles];
    
    sorted.sort((a, b) => {
        if (state.currentSortBy.date) {
            const dateResult = state.currentSortBy.date === 'date-desc'
                ? new Date(b.date) - new Date(a.date)
                : new Date(a.date) - new Date(b.date);
            
            if (dateResult !== 0) return dateResult;
        }
        
        if (state.currentSortBy.title) {
            const titleResult = state.currentSortBy.title === 'title-asc'
                ? (a.title || '').localeCompare(b.title || '', 'ru')
                : (b.title || '').localeCompare(a.title || '', 'ru');
            
            if (titleResult !== 0) return titleResult;
        }
        
        if (!state.currentSortBy.date && !state.currentSortBy.title) {
            return new Date(b.date) - new Date(a.date);
        }
        
        return 0;
    });
    
    return sorted;
}