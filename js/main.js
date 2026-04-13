import { initFavorites, showFavoritesPanel } from './favorites.js';
import { initFilters, renderGenres, bindGenreSelection } from './filters.js';
import { initGames, bindGameCardClicks, renderGameCards, renderLoading, renderError, showGameDetail } from './games.js';
import { fetchPopularGames, fetchGenres, fetchGameDetails } from './api.js';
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

    bindGenreSelection(genreId => {
        console.log('Genre selected:', genreId);
    });

    bindGameCardClicks(async gameId => {
        try {
            const game = await fetchGameDetails(gameId);
            showGameDetail(game);
        } catch (error) {
            console.error('Failed to load game details:', error);
            renderError('Unable to load game details.');
        }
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
