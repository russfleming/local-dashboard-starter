/** Data contracts shared by the Fastify server and Vue client. */
export interface Story {
  id: number;
  title: string;
  category: string;
  date: string; // ISO date string: JSON does not preserve JavaScript Date objects.
  views: number;
  rating: number;
}

export interface TrendPoint {
  date: string;
  views: number;
  rating: number;
}

export interface Summary {
  totalStories: number;
  totalViews: number;
  averageRating: number;
}
