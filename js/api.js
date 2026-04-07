const BASE_URL = 'https://api.rawg.io/api';
const API_KEY = '4ad45cec798b422fa0fc396dc487cc34';

// This module is responsible for all external data requests.
// Replace YOUR_RAWG_API_KEY with your own RAWG API key.

function buildUrl(path, params = {}) {
    const url = new URL(`${BASE_URL}/${path}`);
    url.searchParams.set('key', API_KEY);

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

export async function fetchYoutubeTrailers(query) {
    return [];
}

export { buildUrl, fetchRawgResource };
