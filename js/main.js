import { initFavorites, showFavoritesPanel } from './favorites.js';
import { initFilters, renderGenres } from './filters.js';
import { initGames, renderGameCards, renderLoading, renderError } from './games.js';
import { fetchPopularGames, fetchGenres } from './api.js';
import { qs } from './utils.js';

const searchInput = qs('#searchInput');
const searchButton = qs('#searchButton');
const favoritesToggle = qs('#favoritesToggle');

function bindUiEvents() {
    searchButton.addEventListener('click', () => {
        const query = searchInput.value.trim();
        console.log('Search clicked:', query);
    });

    favoritesToggle.addEventListener('click', () => {
        showFavoritesPanel();
    });
}

async function loadInitialContent() {
    renderLoading('Loading popular games...');

    try {
        const [games, genres] = await Promise.all([
            fetchPopularGames(),
            fetchGenres(),
        ]);

        renderGameCards(games);
        renderGenres(genres);
    } catch (error) {
        console.error('Initialization failed:', error);
        renderError('Unable to load popular games. Please check your RAWG API key and internet connection.');
    }
}

export function initApp() {
    bindUiEvents();
    initFilters();
    initGames();
    initFavorites();
    loadInitialContent();
}

window.addEventListener('DOMContentLoaded', initApp);
