const routes = [];

export function addRoute(path, handler) {
    routes.push({ path, handler });
}

export function initRouter() {
    function resolve() {
        const currentPath = location.hash.replace('#', '') || '/articles';

        for (const route of routes) {
            const params = matchRoute(currentPath, route.path);

            if (params) {
                route.handler(params);
                return;
            }
        }

        document.querySelector('.main').innerHTML = '<h1>404</h1>';
    }

    window.addEventListener('hashchange', resolve);

    resolve();
}

function matchRoute(pathname, route) {
    const pathParts = pathname.split('/').filter(Boolean);
    const routeParts = route.split('/').filter(Boolean);

    if (pathParts.length !== routeParts.length) return null;

    const params = {};

    for (let i = 0; i < routeParts.length; i++) {
        const routePart = routeParts[i];
        const pathPart = pathParts[i];

        if (routePart.startsWith(':')) {
            params[routePart.slice(1)] = pathPart;
        } else if (routePart !== pathPart) {
            return null;
        }
    }

    return params;
}

export function navigate(path) {
    location.hash = path;
}