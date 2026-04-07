import { qs } from './utils.js';

const genreFilters = qs('#genreFilters');

// This module handles rendering genre buttons and user filter selection.
export function initFilters() {
    if (genreFilters) {
        genreFilters.innerHTML = '<p class="loading-text">Loading genres...</p>';
    }
}

export function renderGenres(genres) {
    if (!genreFilters) return;

    if (!genres || genres.length === 0) {
        genreFilters.innerHTML = '<p class="loading-text">No genres available.</p>';
        return;
    }

    genreFilters.innerHTML = genres.map(genre => {
        return `<button class="genre-button" data-genre-id="${genre.id}">${genre.name}</button>`;
    }).join('');
}

export function bindGenreSelection(callback) {
    genreFilters?.addEventListener('click', event => {
        const button = event.target.closest('.genre-button');
        if (!button) return;
        const genreId = button.dataset.genreId;
        callback(genreId);
    });
}
