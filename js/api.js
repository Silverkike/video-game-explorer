import { RAWG_API_KEY, YOUTUBE_API_KEY } from './config.js';

const BASE_URL = 'https://api.rawg.io/api';
const YOUTUBE_BASE_URL = 'https://www.googleapis.com/youtube/v3/search';

// This module is responsible for all external data requests.
// RAWG is the primary data source, and YouTube is the second external API.
// API keys are imported from config.js for better code organization.

function buildUrl(path, params = {}) {
    const url = new URL(`${BASE_URL}/${path}`);
    url.searchParams.set('key', RAWG_API_KEY);

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            url.searchParams.set(key, value);
        }
    });

    return url.toString();
}

async function fetchRawgResource(path, params = {}) {
    const url = buildUrl(path, params);

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`RAWG API request failed: ${response.status}`);
    }

    return response.json();
}

async function fetchYoutubeResource(params = {}) {
    const url = new URL(YOUTUBE_BASE_URL);
    url.searchParams.set('key', YOUTUBE_API_KEY);
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            url.searchParams.set(key, value);
        }
    });

    const response = await fetch(url.toString());
    if (!response.ok) {
        throw new Error(`YouTube API request failed: ${response.status}`);
    }

    return response.json();
}

export async function fetchPopularGames() {
    const data = await fetchRawgResource('games', {
        ordering: '-rating',
        page_size: 12,
    });

    return data.results ?? [];
}

export async function fetchGameDetails(gameId) {
    return await fetchRawgResource(`games/${gameId}`);
}

export async function searchGames(query) {
    const data = await fetchRawgResource('games', {
        search: query,
        page_size: 12,
    });

    return data.results ?? [];
}

export async function fetchGenres() {
    const data = await fetchRawgResource('genres', {
        page_size: 20,
    });

    return data.results ?? [];
}

export async function fetchYoutubeTrailers(gameName) {
    if (!gameName) return [];

    const searchQuery = `${gameName} official trailer game`;
    const data = await fetchYoutubeResource({
        part: 'snippet',
        q: searchQuery,
        type: 'video',
        maxResults: 5,
    });

    const items = data.items ?? [];

    // Filter for videos where title includes the game name (case insensitive)
    const gameNameLower = gameName.toLowerCase();
    const filtered = items.filter(item =>
        item.snippet.title.toLowerCase().includes(gameNameLower)
    );

    // Return filtered results or fallback to first result
    return filtered.length > 0 ? filtered : items.slice(0, 1);
}

export async function fetchGamesByGenre(genreId) {
    const data = await fetchRawgResource('games', {
        genres: genreId,
        ordering: '-rating',
        page_size: 12,
    });

    return data.results ?? [];
}

export { buildUrl, fetchRawgResource };
