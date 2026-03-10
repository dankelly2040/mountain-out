export type VisibilityLabel =
  | "crystal_clear"
  | "partially_visible"
  | "maybe"
  | "not_today";

export interface VisibilityReading {
  id: string;
  timestamp: string;
  visibility_score: number;
  visibility_label: VisibilityLabel;
  is_visible: boolean;
  cloud_cover_low: number;
  cloud_cover_mid: number;
  cloud_cover_high: number;
  meteorological_visibility_miles: number;
  precipitation_mm: number;
  humidity: number;
  temperature_f: number;
  wind_speed_mph: number;
  community_confirmations: number;
  community_denials: number;
}

export interface HourlyForecast {
  hour: string;
  score: number;
  label: VisibilityLabel;
  temp_f: number;
}

export interface Viewpoint {
  id: string;
  name: string;
  neighborhood: string;
  description: string;
  latitude: number;
  longitude: number;
  image_url: string;
  has_parking: boolean;
  is_accessible: boolean;
  best_time_of_day?: string;
  tips?: string;
  photo_count: number;
}

function labelFromScore(score: number): VisibilityLabel {
  if (score >= 90) return "crystal_clear";
  if (score >= 70) return "partially_visible";
  if (score >= 40) return "maybe";
  return "not_today";
}

function labelText(label: VisibilityLabel): string {
  switch (label) {
    case "crystal_clear":
      return "Crystal clear";
    case "partially_visible":
      return "Partially visible";
    case "maybe":
      return "Worth a look";
    case "not_today":
      return "Not today";
  }
}

function answerText(label: VisibilityLabel): string {
  switch (label) {
    case "crystal_clear":
      return "YES!";
    case "partially_visible":
      return "Yes";
    case "maybe":
      return "Maybe";
    case "not_today":
      return "No";
  }
}

export const visibilityHelpers = { labelFromScore, labelText, answerText };

// Mock current reading — simulates a clear day
export function getCurrentReading(): VisibilityReading {
  const score = 92;
  return {
    id: "1",
    timestamp: new Date().toISOString(),
    visibility_score: score,
    visibility_label: labelFromScore(score),
    is_visible: score >= 40,
    cloud_cover_low: 5,
    cloud_cover_mid: 10,
    cloud_cover_high: 15,
    meteorological_visibility_miles: 45,
    precipitation_mm: 0,
    humidity: 52,
    temperature_f: 58,
    wind_speed_mph: 8,
    community_confirmations: 12,
    community_denials: 1,
  };
}

export function getHourlyForecast(): HourlyForecast[] {
  const hours: HourlyForecast[] = [];
  const now = new Date();
  const scores = [92, 90, 88, 85, 82, 78, 72, 65, 58, 50, 45, 42, 48, 55, 62, 70, 75, 80, 84, 88, 90, 85, 78, 70];
  for (let i = 0; i < 24; i++) {
    const h = new Date(now.getTime() + i * 60 * 60 * 1000);
    const score = scores[i];
    hours.push({
      hour: h.toLocaleTimeString("en-US", { hour: "numeric", hour12: true }),
      score,
      label: labelFromScore(score),
      temp_f: 55 + Math.round(Math.sin((i - 6) / 24 * Math.PI * 2) * 8),
    });
  }
  return hours;
}

export const NEIGHBORHOODS = [
  "Queen Anne",
  "Capitol Hill",
  "West Seattle",
  "Beacon Hill",
  "Ballard",
  "Wallingford",
  "Columbia City",
  "Magnolia",
  "Fremont",
  "University District",
  "Greenwood",
  "Rainier Beach",
  "Seward Park",
];

export function getViewpoints(): Viewpoint[] {
  return [
    {
      id: "1",
      name: "Kerry Park",
      neighborhood: "Queen Anne",
      description:
        "The iconic postcard view of Seattle with Mt. Rainier. Arguably the most famous viewpoint in the city.",
      latitude: 47.6295,
      longitude: -122.36,
      image_url:
        "https://images.unsplash.com/photo-1502175353174-a7a70e73b4c3?w=600&h=400&fit=crop",
      has_parking: false,
      is_accessible: true,
      best_time_of_day: "Golden hour",
      tips: "Gets very crowded on clear weekends. Visit early morning for fewer people.",
      photo_count: 234,
    },
    {
      id: "2",
      name: "Jose Rizal Bridge",
      neighborhood: "Beacon Hill",
      description:
        "Great south-facing view with the city skyline in the foreground. A local favorite.",
      latitude: 47.5918,
      longitude: -122.3189,
      image_url:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: true,
      best_time_of_day: "Sunrise",
      tips: "The bridge sidewalk can be narrow. Be mindful of cyclists.",
      photo_count: 156,
    },
    {
      id: "3",
      name: "Gasworks Park",
      neighborhood: "Wallingford",
      description:
        "North Lake Union view with the mountain rising over the skyline. Great for kite flying too.",
      latitude: 47.6456,
      longitude: -122.3344,
      image_url:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: true,
      best_time_of_day: "Afternoon",
      tips: "Climb the hill for the best unobstructed view.",
      photo_count: 189,
    },
    {
      id: "4",
      name: "Seward Park",
      neighborhood: "Seward Park",
      description:
        "Quiet, forested peninsula with stunning views on clear days. A peaceful escape.",
      latitude: 47.5494,
      longitude: -122.2621,
      image_url:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: false,
      best_time_of_day: "Morning",
      tips: "Walk the loop trail to the south end for the best mountain view.",
      photo_count: 98,
    },
    {
      id: "5",
      name: "Hamilton Viewpoint Park",
      neighborhood: "West Seattle",
      description:
        "Panoramic view across Elliott Bay. One of West Seattle's best-kept secrets.",
      latitude: 47.5947,
      longitude: -122.3862,
      image_url:
        "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: true,
      best_time_of_day: "Sunset",
      tips: "Bring a blanket and watch the sun set behind the Olympics while Rainier glows.",
      photo_count: 112,
    },
    {
      id: "6",
      name: "Ella Bailey Park",
      neighborhood: "Magnolia",
      description:
        "Hidden gem with views of the Sound and Rainier. Much less crowded than Kerry Park.",
      latitude: 47.6371,
      longitude: -122.3924,
      image_url:
        "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: false,
      best_time_of_day: "Golden hour",
      tips: "The park has a playground and open fields. Great for families.",
      photo_count: 67,
    },
    {
      id: "7",
      name: "Jefferson Park",
      neighborhood: "Beacon Hill",
      description:
        "Wide open space with unobstructed southern views. A local running and sports hub.",
      latitude: 47.5705,
      longitude: -122.3099,
      image_url:
        "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: true,
      best_time_of_day: "Morning",
      tips: "Head to the lawn bowling area for the clearest sightline.",
      photo_count: 78,
    },
    {
      id: "8",
      name: "Golden Gardens",
      neighborhood: "Ballard",
      description:
        "Beach views with the mountain in the distance. Perfect for sunset photography.",
      latitude: 47.6917,
      longitude: -122.4028,
      image_url:
        "https://images.unsplash.com/photo-1434394354979-a235cd36269d?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: true,
      best_time_of_day: "Sunset",
      tips: "The beach gets packed in summer. The upper park area has good views too.",
      photo_count: 145,
    },
    {
      id: "9",
      name: "Volunteer Park Water Tower",
      neighborhood: "Capitol Hill",
      description:
        "Climb to the top for 360-degree views. On clear days, Rainier dominates the southern horizon.",
      latitude: 47.6305,
      longitude: -122.3158,
      image_url:
        "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600&h=400&fit=crop",
      has_parking: false,
      is_accessible: false,
      best_time_of_day: "Afternoon",
      tips: "The water tower is open dawn to dusk. Narrow spiral staircase to the top.",
      photo_count: 92,
    },
    {
      id: "10",
      name: "Kubota Garden",
      neighborhood: "Rainier Beach",
      description:
        "A serene Japanese garden with Rainier peaking through the trees. A meditative experience.",
      latitude: 47.5121,
      longitude: -122.2682,
      image_url:
        "https://images.unsplash.com/photo-1502175353174-a7a70e73b4c3?w=600&h=400&fit=crop",
      has_parking: true,
      is_accessible: false,
      best_time_of_day: "Morning",
      tips: "Visit in spring for cherry blossoms framing the mountain.",
      photo_count: 54,
    },
  ];
}
