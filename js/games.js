import { qs } from './utils.js';

const gameList = qs('#gameList');
const detailView = qs('#detailView');
const detailContent = qs('#detailContent');
const closeDetail = qs('#closeDetail');

let onCardSelect = null;
let onFavoriteToggle = null;

// This module renders game cards, loading state, and the detail panel.
export function initGames() {
    renderLoading('Game list will appear here once the RAWG API is connected.');
    bindDetailEvents();
}

export function bindGameCardClicks(callback) {
    onCardSelect = callback;
    gameList?.addEventListener('click', event => {
        const favoriteBtn = event.target.closest('.favorite-btn');
        if (favoriteBtn) return;

        const card = event.target.closest('.game-card');
        if (!card) return;
        const gameId = card.dataset.gameId;
        if (!gameId) return;
        onCardSelect?.(gameId);
    });
}

export function bindFavoriteButtonClicks(callback) {
    onFavoriteToggle = callback;
    gameList?.addEventListener('click', event => {
        const button = event.target.closest('.favorite-btn');
        if (!button) return;

        const gameId = button.dataset.favoriteId;
        if (!gameId) return;
        onFavoriteToggle?.(gameId);
    });
}

export function renderLoading(message) {
    gameList.innerHTML = `<p class="loading-text">${message}</p>`;
}

export function renderError(message) {
    gameList.innerHTML = `<p class="loading-text">${message}</p>`;
}

export function showDetailLoading() {
    // Only update detail content, DO NOT touch gameList
    detailContent.innerHTML = `<p class="loading-text">Loading game details...</p>`;
    detailView.classList.remove('hidden');
}

export function renderGameCards(games, favoriteIds = []) {
    if (!games || games.length === 0) {
        return renderLoading('No games available yet.');
    }

    gameList.innerHTML = games.map(game => {
        const isFavorited = favoriteIds.includes(game.id);
        return `<article class="game-card" data-game-id="${game.id}">
            <div class="game-card-image">
                <img src="${game.background_image || ''}" alt="${game.name}" loading="lazy">
                <span class="game-rating">${game.rating ?? 'N/A'}</span>
                <button class="favorite-btn ${isFavorited ? 'favorite-active' : ''}" type="button" data-favorite-id="${game.id}" aria-label="Toggle favorite">
                    ♥
                </button>
            </div>
            <div class="game-card-body">
                <h3>${game.name}</h3>
                <p>${game.released ?? 'Release date unavailable'}</p>
            </div>
        </article>`;
    }).join('');
}

export function showGameDetail(game, trailers = []) {
    if (!game) {
        return;
    }

    const genresHtml = game.genres && game.genres.length > 0
        ? `<p><strong>Genres:</strong> ${game.genres.map(g => g.name).join(', ')}</p>`
        : '';

    const trailerHtml = trailers && trailers.length > 0
        ? `<div class="trailers-section">
            <h4>Watch Trailer</h4>
            <div class="trailers-container">
                ${trailers.slice(0, 1).map(trailer => {
            const videoId = trailer.id.videoId;
            return `<iframe width="100%" height="315" src="https://www.youtube.com/embed/${videoId}" 
                        title="${trailer.snippet.title}" frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen></iframe>`;
        }).join('')}
            </div>
        </div>`
        : '<p>No trailers available.</p>';

    detailContent.innerHTML = `
        <div class="detail-header">
            ${game.background_image ? `<img src="${game.background_image}" alt="${game.name}" class="detail-image">` : ''}
            <div class="detail-meta">
                <h2>${game.name}</h2>
                <p><strong>Released:</strong> ${game.released ?? 'Unknown'}</p>
                <p><strong>Rating:</strong> ${game.rating ?? 'N/A'} / 5</p>
                ${genresHtml}
            </div>
        </div>
        <div class="detail-description">
            <h3>About</h3>
            <p>${game.description_raw ?? game.description ?? 'No description available.'}</p>
        </div>
        <div class="detail-trailers">
            ${trailerHtml}
        </div>
    `;
    detailView.classList.remove('hidden');
}

export function hideDetail() {
    detailView.classList.add('hidden');
}

function bindDetailEvents() {
    closeDetail?.addEventListener('click', hideDetail);
}
