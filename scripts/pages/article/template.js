export function getArticlePageTemplate() {
    const root = document.createElement('div');
    root.className = 'article-page';

    const container = document.createElement('div');
    container.className = 'article-page__container';

    const info = document.createElement('div');
    info.className = 'article-page__info';

    const header = document.createElement('div');
    header.className = 'article-page__header';

    const title = document.createElement('h1');
    title.className = 'article-page__title';

    const meta = document.createElement('div');
    meta.className = 'article-page__meta';

    const description = document.createElement('div');
    description.className = 'article-page__description';

    const tags = document.createElement('div');
    tags.className = 'article-page__tags';

    header.append(title, meta);
    info.append(header, description, tags);

    const articleContent = document.createElement('div');
    articleContent.className = 'article-page__article';

    const content = document.createElement('div');
    content.className = 'article-page__content';

    articleContent.append(content);

    container.append(info, articleContent);
    root.appendChild(container);

    return {
        content: root,
        elements: {
            title,
            meta,
            description,
            tags,
            content
        }
    };
}