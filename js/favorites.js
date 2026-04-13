import { qs } from './utils.js';

const STORAGE_KEY = 'video-game-explorer-favorites';
const favoritesSection = qs('#favoritesSection');
const favoritesList = qs('#favoritesList');
const closeFavorites = qs('#closeFavorites');

let favorites = [];

function loadFavorites() {
    const stored = localStorage.getItem(STORAGE_KEY);
    try {
        favorites = stored ? JSON.parse(stored) : [];
    } catch (error) {
        favorites = [];
    }
    return favorites;
}

function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function renderFavorites() {
    if (!favoritesList) return;

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="loading-text">Your favorite games will appear here.</p>';
        return;
    }

    favoritesList.innerHTML = favorites.map(game => {
        return `<article class="game-card" data-game-id="${game.id}">
            <div class="game-card-body">
                <h3>${game.name}</h3>
                <p>Rating: ${game.rating ?? 'N/A'}</p>
            </div>
        </article>`;
    }).join('');
}

// This module manages the favorites panel and persistence in localStorage.
export function initFavorites() {
    loadFavorites();
    renderFavorites();

    closeFavorites?.addEventListener('click', () => {
        favoritesSection?.classList.add('hidden');
    });
}

export function showFavoritesPanel() {
    favoritesSection?.classList.remove('hidden');
}

export function addFavorite(game) {
    if (!game || !game.id) return;
    const exists = favorites.some(item => item.id === game.id);
    if (exists) return;
    favorites.push(game);
    saveFavorites();
    renderFavorites();
}

export function removeFavorite(gameId) {
    favorites = favorites.filter(item => item.id !== gameId);
    saveFavorites();
    renderFavorites();
}
