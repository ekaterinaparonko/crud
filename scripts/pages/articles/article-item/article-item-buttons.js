function createButton(className, svg, title) {
    const button = document.createElement('div');
    button.className = `article-item__action-button ${className}`;
    button.innerHTML = svg;
    button.title = title;
    return button;
}

export function createViewButton(svg, onClick) {
    const button = createButton('article-item__action-button--view', svg, 'Просмотр');
    button.addEventListener('click', onClick);
    return button;
}

export function createEditButton(svg, onClick) {
    const button = createButton('article-item__action-button--edit', svg, 'Редактировать');
    button.addEventListener('click', onClick);
    return button;
}

export function createExportButton(svg, onClick) {
    const button = createButton('article-item__action-button--export', svg, 'Экспорт в PDF');
    button.addEventListener('click', onClick);
    return button;
}

export function createDeleteButton(svg, onClick) {
    const button = createButton('article-item__action-button--delete', svg, 'Удалить');
    button.addEventListener('click', onClick);
    return button;
}