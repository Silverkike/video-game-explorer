import { qs } from './utils.js';

const STORAGE_KEY = 'video-game-explorer-favorites';
const favoritesSection = qs('#favoritesSection');
const favoritesList = qs('#favoritesList');
const closeFavorites = qs('#closeFavorites');

let favorites = [];
let onFavoritesChanged = () => { };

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
                <button class="favorite-remove-btn" type="button" data-id="${game.id}">Remove</button>
            </div>
        </article>`;
    }).join('');
}

function notifyFavoritesChanged() {
    saveFavorites();
    renderFavorites();
    onFavoritesChanged(favorites);
}

// This module manages the favorites panel and persistence in localStorage.
export function initFavorites() {
    loadFavorites();
    renderFavorites();

    closeFavorites?.addEventListener('click', () => {
        favoritesSection?.classList.add('hidden');
    });

    favoritesList?.addEventListener('click', event => {
        const removeButton = event.target.closest('.favorite-remove-btn');
        if (!removeButton) return;

        event.stopPropagation();
        const gameId = removeButton.dataset.id;
        if (!gameId) return;

        removeFavorite(gameId);
    });
}

export function setFavoritesChangeHandler(callback) {
    onFavoritesChanged = callback;
}

export function getFavoriteIds() {
    return favorites.map(game => game.id);
}

export function showFavoritesPanel() {
    favoritesSection?.classList.remove('hidden');
    renderFavorites();
}

export function addFavorite(game) {
    if (!game || !game.id) return false;
    const exists = favorites.some(item => item.id === game.id);
    if (exists) return false;
    favorites.push(game);
    notifyFavoritesChanged();
    return true;
}

export function removeFavorite(gameId) {
    const normalizedId = typeof gameId === 'string' ? Number(gameId) : gameId;
    const beforeCount = favorites.length;
    favorites = favorites.filter(item => item.id !== normalizedId);
    if (favorites.length === beforeCount) return false;
    notifyFavoritesChanged();
    return true;
}

export function toggleFavorite(game) {
    if (!game || !game.id) return false;
    const isFavorited = favorites.some(item => item.id === game.id);
    if (isFavorited) {
        return removeFavorite(game.id);
    }
    return addFavorite(game);
}
