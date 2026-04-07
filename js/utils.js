export const qs = selector => document.querySelector(selector);
export const qsa = selector => Array.from(document.querySelectorAll(selector));

export function createElement(tag, options = {}) {
    const element = document.createElement(tag);

    if (options.className) {
        element.className = options.className;
    }

    if (options.text) {
        element.textContent = options.text;
    }

    Object.entries(options)
        .filter(([key]) => key !== 'className' && key !== 'text')
        .forEach(([key, value]) => {
            element.setAttribute(key, value);
        });

    return element;
}

export function formatDate(value) {
    if (!value) return 'Unknown';
    return new Date(value).toLocaleDateString();
}

export function debounce(fn, delay = 300) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}
