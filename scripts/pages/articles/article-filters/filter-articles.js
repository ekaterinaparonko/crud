import { state } from './state.js';

export function filterArticles(articles) {
    let filtered = [...articles];
    
    if (state.currentFilter === 'published') {
        filtered = filtered.filter(article => !article.isDraft);
    } else if (state.currentFilter === 'drafts') {
        filtered = filtered.filter(article => article.isDraft);
    }
    
    if (state.currentSearchQuery) {
        filtered = filtered.filter(article => {
            const titleMatch = article.title?.toLowerCase().includes(state.currentSearchQuery);
            const descMatch = article.description?.toLowerCase().includes(state.currentSearchQuery);

            const tagsMatch = (article.tags || []).some(tag => 
                tag.toLowerCase().includes(state.currentSearchQuery)
            );

            const authorsMatch = (article.authors || []).some(author => 
                author.toLowerCase().includes(state.currentSearchQuery)
            );
            return titleMatch || descMatch || tagsMatch || authorsMatch;
        });
    }
    
    if (state.currentSelectedTags.size > 0) {
        filtered = filtered.filter(article => {
            if (!article.tags || !Array.isArray(article.tags)) return false;
            return article.tags.some(tag => state.currentSelectedTags.has(tag));
        });
    }
    
    return filtered;
}