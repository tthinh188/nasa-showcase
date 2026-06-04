import type { ApodResponse } from '../types';

const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY;
const NASA_BASE_URL = 'https://api.nasa.gov';

function getApiKey() {
  if (!NASA_API_KEY) {
    throw new Error('Missing VITE_NASA_API_KEY in .env');
  }

  return NASA_API_KEY;
}

async function fetchNasa<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('NASA request failed');
  }

  return response.json();
}

export async function getApod(date?: string): Promise<ApodResponse> {
  const params = new URLSearchParams({
    api_key: getApiKey(),
    thumbs: 'true',
  });

  if (date) {
    params.set('date', date);
  }

  return fetchNasa<ApodResponse>(
    `${NASA_BASE_URL}/planetary/apod?${params.toString()}`
  );
}

export async function getRandomApods(count = 1): Promise<ApodResponse[]> {
  const params = new URLSearchParams({
    api_key: getApiKey(),
    count: String(count),
    thumbs: 'true',
  });

  return fetchNasa<ApodResponse[]>(
    `${NASA_BASE_URL}/planetary/apod?${params.toString()}`
  );
}

export async function getApodRange(
  startDate: string,
  endDate: string
): Promise<ApodResponse[]> {
  const params = new URLSearchParams({
    api_key: getApiKey(),
    start_date: startDate,
    end_date: endDate,
    thumbs: 'true',
  });

  return fetchNasa<ApodResponse[]>(
    `${NASA_BASE_URL}/planetary/apod?${params.toString()}`
  );
}