const BASE_URL = 'https://api.rawg.io/api';
const API_KEY = '4ad45cec798b422fa0fc396dc487cc34';
const YOUTUBE_BASE_URL = 'https://www.googleapis.com/youtube/v3/search';
const YOUTUBE_API_KEY = 'AIzaSyC81-k8DYwSaGnmGPfg9iamrFdTWt29HcM';

// This module is responsible for all external data requests.
// RAWG is the primary data source, and YouTube is the second external API.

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

export async function fetchYoutubeTrailers(query) {
    const searchQuery = `${query} trailer`;
    const data = await fetchYoutubeResource({
        part: 'snippet',
        q: searchQuery,
        type: 'video',
        maxResults: 3,
    });

    return data.items ?? [];
}

export { buildUrl, fetchRawgResource };
