import { mockArticles } from './mock-articles-data.js'

const STORAGE_KEY = 'articles';

export function initializeMockArticles() {
    const existingArticles = localStorage.getItem(
        STORAGE_KEY
    );
    
    if (existingArticles) {
        return;
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(mockArticles)
    );
}