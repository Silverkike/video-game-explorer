import { qs } from './utils.js';

const favoritesSection = qs('#favoritesSection');
const favoritesList = qs('#favoritesList');
const closeFavorites = qs('#closeFavorites');

// This module manages the favorites panel and persistence in localStorage.
export function initFavorites() {
    if (favoritesList) {
        favoritesList.innerHTML = '<p class="loading-text">Your favorite games will appear here.</p>';
    }

    closeFavorites?.addEventListener('click', () => {
        favoritesSection?.classList.add('hidden');
    });
}

export function showFavoritesPanel() {
    favoritesSection?.classList.remove('hidden');
}

export function addFavorite(game) {
    console.log('Add to favorites', game);
}

export function removeFavorite(gameId) {
    console.log('Remove favorite', gameId);
}
