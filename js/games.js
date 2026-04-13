import { qs } from './utils.js';

const gameList = qs('#gameList');
const detailView = qs('#detailView');
const detailContent = qs('#detailContent');
const closeDetail = qs('#closeDetail');

let onCardSelect = null;

// This module renders game cards, loading state, and the detail panel.
export function initGames() {
    renderLoading('Game list will appear here once the RAWG API is connected.');
    bindDetailEvents();
}

export function bindGameCardClicks(callback) {
    onCardSelect = callback;
    gameList?.addEventListener('click', event => {
        const card = event.target.closest('.game-card');
        if (!card) return;
        const gameId = card.dataset.gameId;
        if (!gameId) return;
        onCardSelect?.(gameId);
    });
}

export function renderLoading(message) {
    gameList.innerHTML = `<p class="loading-text">${message}</p>`;
}

export function renderError(message) {
    gameList.innerHTML = `<p class="loading-text">${message}</p>`;
}

export function renderGameCards(games) {
    if (!games || games.length === 0) {
        return renderLoading('No games available yet.');
    }

    gameList.innerHTML = games.map(game => {
        return `<article class="game-card" data-game-id="${game.id}">
            <div class="game-card-image">
                <img src="${game.background_image || ''}" alt="${game.name}" loading="lazy">
                <span class="game-rating">${game.rating ?? 'N/A'}</span>
            </div>
            <div class="game-card-body">
                <h3>${game.name}</h3>
                <p>${game.released ?? 'Release date unavailable'}</p>
            </div>
        </article>`;
    }).join('');
}

export function showGameDetail(game) {
    if (!game) {
        return;
    }

    detailContent.innerHTML = `
        <h3>${game.name}</h3>
        <p>Released: ${game.released ?? 'Unknown'}</p>
        <p>Rating: ${game.rating ?? 'N/A'}</p>
        <p>${game.description_raw ?? 'Game description will appear here.'}</p>
    `;
    detailView.classList.remove('hidden');
}

export function hideDetail() {
    detailView.classList.add('hidden');
}

function bindDetailEvents() {
    closeDetail?.addEventListener('click', hideDetail);
}
