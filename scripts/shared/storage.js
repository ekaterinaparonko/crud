import { slugify } from './slugify.js';
import { emit } from './event-bus.js';

const STORAGE_KEY = 'articles';

export function getArticles() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

export function getDrafts() {
    return getArticles().filter(a => a.isDraft);
}

export function getPublishedArticles() {
    return getArticles().filter(a => !a.isDraft);
}

export function getArticleById(id) {
    const articles = getArticles();
    return articles.find(a => a.id === id) || null;
}

export function createArticle(article) {
    const articles = getArticles();

    const id = crypto.randomUUID();
    const slug = slugify(article.title || 'untitled');

    const newArticle = {
        ...article,
        id,
        slug,
        isDraft: article.isDraft ?? false,
        createdAt: new Date().toISOString(),
        updatedAt: null
    };

    articles.push(newArticle);
    setArticles(articles);

    return newArticle;
}

export function updateArticle(id, updatedData) {
    const articles = getArticles();

    const updatedArticles = articles.map(article => {
        if (article.id !== id) return article;

        const isTitleChanged =
            updatedData.title && updatedData.title !== article.title;

        return {
            ...article,
            ...updatedData,
            slug: isTitleChanged
                ? slugify(updatedData.title)
                : article.slug,
            updatedAt: new Date().toISOString()
        };
    });

    setArticles(updatedArticles);
}

export function deleteArticle(id) {
    const articles = getArticles();
    const filtered = articles.filter(a => a.id !== id);
    setArticles(filtered);
}

function setArticles(articles) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    emit('articles:changed', articles);
}