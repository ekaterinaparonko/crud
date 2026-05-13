import { initRouter, addRoute } from './scripts/shared/router.js';
import { loadArticlesPage } from './scripts/pages/articles/index.js';
import { loadArticlePage } from './scripts/pages/article/index.js';
import { initializeModal } from './scripts/shared/modal.js';
import { initConfirm } from './scripts/shared/confirm.js';

// import and inittilize mock articles
import { initializeMockArticles } from './mock/mock-articles.js';
initializeMockArticles();
//

const main = document.querySelector('.main');
const modal = document.querySelector('.modal');

export const basePage = '/articles';

addRoute('/articles/:slugId', (params) => {
    loadArticlePage(main, params);
});

addRoute('/articles', (params) => {
    loadArticlesPage(main, params);
});

initRouter();
initializeModal(modal);
initConfirm();