import type { NeoFeedResponse } from '../types';

const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY;
const NASA_BASE_URL = 'https://api.nasa.gov';

function getApiKey() {
  if (!NASA_API_KEY) {
    throw new Error('Missing VITE_NASA_API_KEY in .env');
  }

  return NASA_API_KEY;
}

export async function getAsteroidFeed(
  startDate: string,
  endDate: string
): Promise<NeoFeedResponse> {
  const params = new URLSearchParams({
    api_key: getApiKey(),
    start_date: startDate,
    end_date: endDate,
  });

  const response = await fetch(
    `${NASA_BASE_URL}/neo/rest/v1/feed?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch asteroid feed');
  }

  return response.json();
}