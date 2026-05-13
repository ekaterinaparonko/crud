export function getArticlesTemplate(articles = []) {
    const container = document.createElement('div');
    container.className = 'article-container';

    const list = document.createElement('div');
    list.className = 'article-container__list';

    const addButton = document.createElement('button');
    addButton.className = 'article-container__add-button';
    addButton.innerHTML = `
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-plus-icon lucide-plus"
        >
            <path d="M5 12h14"/>
            <path d="M12 5v14"/>
        </svg>
    `;

    const filterToggleButton = document.createElement('button');
    filterToggleButton.className = 'article-container__filter-toggle-button';
    filterToggleButton.innerHTML = `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-list-filter-icon lucide-list-filter"><path d="M2 5h20"
        />
            <path d="M6 12h12"/>
            <path d="M9 19h6"/>
        </svg>
    `;

    container.appendChild(list);

    return {
        content: container,
        elements: {
            list,
            addButton,
            filterToggleButton
        }
    };
}