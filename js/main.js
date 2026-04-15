import { initFavorites, showFavoritesPanel, setFavoritesChangeHandler, getFavoriteIds, toggleFavorite } from './favorites.js';
import { initFilters, renderGenres, bindGenreSelection } from './filters.js';
import { initGames, bindGameCardClicks, bindFavoriteButtonClicks, renderGameCards, renderLoading, renderError, showGameDetail, showDetailLoading } from './games.js';
import { fetchPopularGames, fetchGenres, fetchGameDetails, fetchYoutubeTrailers, searchGames, fetchGamesByGenre } from './api.js';
import { qs } from './utils.js';

const searchInput = qs('#searchInput');
const searchButton = qs('#searchButton');
const favoritesToggle = qs('#favoritesToggle');
let currentGames = [];

async function performSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    renderLoading('Searching for games...');
    try {
        const games = await searchGames(query);
        currentGames = games;
        renderGameCards(games, getFavoriteIds());
    } catch (error) {
        console.error('Search failed:', error);
        renderError('Unable to search games. Please try again.');
    }
}

async function filterByGenre(genreId) {
    renderLoading('Loading games by genre...');
    try {
        const games = await fetchGamesByGenre(genreId);
        currentGames = games;
        renderGameCards(games, getFavoriteIds());
    } catch (error) {
        console.error('Filter failed:', error);
        renderError('Unable to load games. Please try again.');
    }
}

function bindUiEvents() {
    searchButton.addEventListener('click', performSearch);

    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });

    favoritesToggle.addEventListener('click', () => {
        showFavoritesPanel();
    });

    bindGenreSelection(genreId => {
        filterByGenre(genreId);
    });

    bindGameCardClicks(async gameId => {
        try {
            showDetailLoading();
            const game = await fetchGameDetails(gameId);
            const trailers = await fetchYoutubeTrailers(game.name).catch(() => []);
            showGameDetail(game, trailers);
        } catch (error) {
            console.error('Failed to load game details:', error);
            renderError('Unable to load game details.');
        }
    });

    bindFavoriteButtonClicks(gameId => {
        const game = currentGames.find(item => item.id === Number(gameId) || item.id === gameId);
        if (!game) return;
        toggleFavorite(game);
        renderGameCards(currentGames, getFavoriteIds());
    });
}

async function loadInitialContent() {
    renderLoading('Loading popular games...');

    try {
        const [games, genres] = await Promise.all([
            fetchPopularGames(),
            fetchGenres(),
        ]);

        currentGames = games;
        renderGameCards(games, getFavoriteIds());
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
    setFavoritesChangeHandler(() => {
        renderGameCards(currentGames, getFavoriteIds());
    });
    initFavorites();
    loadInitialContent();
}

window.addEventListener('DOMContentLoaded', initApp);

// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();
