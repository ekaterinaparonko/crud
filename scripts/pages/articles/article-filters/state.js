export const state = {
    currentFilter: 'all',
    currentSearchQuery: '',
    currentSelectedTags: new Set(),
    currentSortBy: {
        date: 'date-desc',
        title: null
    },
    articlesListContainer: null,
    renderArticlesFn: null,
    currentPage: 0,
    pageSize: 6,
    loadMoreButton: null,
    loadMoreContainer: null
};