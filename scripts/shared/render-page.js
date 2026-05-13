export function renderPage({ container, headerContent, mainContent, titleText = null }) {
    container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'page-content';

    const pageHeader = document.createElement('div');
    pageHeader.className = 'page-content__header';

    const headerActionContainer = document.createElement('div');
    headerActionContainer.className = 'page-content__action-panel';

    headerActionContainer.append(headerContent);

    if (titleText) {
        const title = document.createElement('h1');
        title.className = 'page-content__title'

        title.textContent = titleText;
        pageHeader.appendChild(title);
    }

    pageHeader.append(headerActionContainer)

    wrapper.appendChild(pageHeader);

    if (Array.isArray(mainContent)) {
        mainContent.forEach(node => wrapper.appendChild(node));
    } else {
        wrapper.appendChild(mainContent);
    }

    container.appendChild(wrapper);
}