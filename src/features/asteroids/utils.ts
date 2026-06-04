import type { NearEarthObject, NeoFeedResponse } from './types';

export type AsteroidViewModel = {
  id: string;
  name: string;
  date: string;
  isHazardous: boolean;
  estimatedDiameterMeters: number;
  speedKph: number;
  missDistanceKm: number;
  missDistanceLunar: number;
};

export function flattenAsteroids(
  response: NeoFeedResponse
): AsteroidViewModel[] {
  return Object.entries(response.near_earth_objects).flatMap(
    ([date, asteroids]) =>
      asteroids.map((asteroid) => mapAsteroidToViewModel(date, asteroid))
  );
}

function mapAsteroidToViewModel(
  date: string,
  asteroid: NearEarthObject
): AsteroidViewModel {
  const approach = asteroid.close_approach_data[0];

  const minDiameter =
    asteroid.estimated_diameter.meters.estimated_diameter_min;
  const maxDiameter =
    asteroid.estimated_diameter.meters.estimated_diameter_max;

  return {
    id: asteroid.id,
    name: asteroid.name,
    date,
    isHazardous: asteroid.is_potentially_hazardous_asteroid,
    estimatedDiameterMeters: (minDiameter + maxDiameter) / 2,
    speedKph: Number(approach.relative_velocity.kilometers_per_hour),
    missDistanceKm: Number(approach.miss_distance.kilometers),
    missDistanceLunar: Number(approach.miss_distance.lunar),
  };
}

export function getAsteroidSummary(asteroids: AsteroidViewModel[]) {
  const hazardousCount = asteroids.filter((item) => item.isHazardous).length;

  const closest = [...asteroids].sort(
    (a, b) => a.missDistanceKm - b.missDistanceKm
  )[0];

  const fastest = [...asteroids].sort((a, b) => b.speedKph - a.speedKph)[0];

  const largest = [...asteroids].sort(
    (a, b) => b.estimatedDiameterMeters - a.estimatedDiameterMeters
  )[0];

  return {
    total: asteroids.length,
    hazardousCount,
    closest,
    fastest,
    largest,
  };
}

export function getRiskLabel(asteroid: AsteroidViewModel) {
  if (asteroid.isHazardous) return 'Hazardous';
  if (asteroid.missDistanceLunar < 10) return 'Watch';
  return 'Safe';
}