import { getArticles } from '../../../shared/storage.js';
import { createArticleItem } from '../article-item/create-article-item.js';
import { filterArticles } from './filter-articles.js';
import { sortArticles } from './sort-articles.js';
import { state } from './state.js';

let tagsFilterWrapper = null;

export function setTagsFilterWrapper(wrapper) {
    tagsFilterWrapper = wrapper;
}

function highlightText(element, query) {
    if (!query || !element) return;
    
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function(node) {
                if (node.parentElement?.tagName === 'MARK') {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );
    
    const nodesToReplace = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const text = node.textContent;
        const lowerText = text.toLowerCase();
        const lowerQuery = query.toLowerCase();
        
        if (lowerText.includes(lowerQuery)) {
            nodesToReplace.push(node);
        }
    }
    
    nodesToReplace.forEach(node => {
        const text = node.textContent;
        const lowerText = text.toLowerCase();
        const lowerQuery = query.toLowerCase();
        
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        let index = lowerText.indexOf(lowerQuery, lastIndex);
        
        while (index !== -1) {
            if (index > lastIndex) {
                fragment.appendChild(document.createTextNode(text.slice(lastIndex, index)));
            }
            
            const mark = document.createElement('mark');
            mark.className = 'article-item__highlight';
            mark.textContent = text.slice(index, index + query.length);
            fragment.appendChild(mark);
            
            lastIndex = index + query.length;
            index = lowerText.indexOf(lowerQuery, lastIndex);
        }
        
        if (lastIndex < text.length) {
            fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        
        node.parentNode.replaceChild(fragment, node);
    });
}

function createLoadMoreButton() {
    const container = document.createElement('div');
    container.className = 'article-container__load-more';
    
    const button = document.createElement('button');
    button.className = 'article-container__load-more-button';
    button.textContent = 'Загрузить ещё';
    
    container.appendChild(button);
    
    button.addEventListener('click', () => {
        state.currentPage++;
        renderFilteredArticles(state.articlesListContainer);
    });
    
    state.loadMoreButton = button;
    state.loadMoreContainer = container;
    
    return container;
}

export function renderFilteredArticles(listContainer) {
    if (tagsFilterWrapper && tagsFilterWrapper.updateTagsList) {
        tagsFilterWrapper.updateTagsList();
    }
    
    const articles = getArticles();
    const filtered = filterArticles(articles);
    const sorted = sortArticles(filtered);
    
    const pageSize = state.pageSize;
    const totalPages = Math.ceil(sorted.length / pageSize);
    const currentPage = state.currentPage;
    
    const startIndex = 0;
    const endIndex = (currentPage + 1) * pageSize;
    const paginatedArticles = sorted.slice(startIndex, endIndex);
    
    if (currentPage === 0) {
        const items = listContainer.querySelectorAll('.article-item');
        items.forEach(item => item.remove());
        
        const oldLoadMore = listContainer.parentElement?.querySelector('.article-container__load-more');
        if (oldLoadMore) {
            oldLoadMore.remove();
        }
    } else {
        const oldLoadMore = listContainer.parentElement?.querySelector('.article-container__load-more');
        if (oldLoadMore) {
            oldLoadMore.remove();
        }
    }
    
    if (currentPage > 0) {
        const startIndexOfNew = currentPage * pageSize;
        const newArticles = paginatedArticles.slice(startIndexOfNew);
        
        newArticles.forEach(article => {
            const item = createArticleItem(article);
            
            if (state.currentSearchQuery) {
                highlightText(item, state.currentSearchQuery);
            }
            
            listContainer.appendChild(item);
        });
    } else {
        paginatedArticles.forEach(article => {
            const item = createArticleItem(article);
            
            if (state.currentSearchQuery) {
                highlightText(item, state.currentSearchQuery);
            }
            
            listContainer.appendChild(item);
        });
    }
    
    if (endIndex < sorted.length) {
        const listParent = listContainer.parentElement;
        const loadMore = createLoadMoreButton();
        listParent.appendChild(loadMore);
    }
    
    if (state.loadMoreButton) {
        const remaining = sorted.length - endIndex;
        state.loadMoreButton.textContent = `Загрузить ещё (${remaining})`;
    }
}