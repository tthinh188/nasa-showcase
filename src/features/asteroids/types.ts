export type CloseApproachData = {
  close_approach_date: string;
  close_approach_date_full: string;
  relative_velocity: {
    kilometers_per_hour: string;
    miles_per_hour: string;
  };
  miss_distance: {
    kilometers: string;
    miles: string;
    lunar: string;
  };
  orbiting_body: string;
};

export type NearEarthObject = {
  id: string;
  name: string;
  nasa_jpl_url: string;
  absolute_magnitude_h: number;
  estimated_diameter: {
    kilometers: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
    meters: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
  };
  is_potentially_hazardous_asteroid: boolean;
  close_approach_data: CloseApproachData[];
};

export type NeoFeedResponse = {
  element_count: number;
  near_earth_objects: Record<string, NearEarthObject[]>;
};