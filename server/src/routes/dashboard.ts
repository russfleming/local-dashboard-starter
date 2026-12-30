import type { FastifyInstance } from 'fastify';
import type { Story, Summary, TrendPoint } from '@myapp/common';

// Replace this sample data with calls into your existing data-reading and
// processing modules. Keep that business logic independent of Fastify.
const stories: Story[] = [
  { id: 1, title: 'Example story one', category: 'Example', date: '2026-12-01', views: 12450, rating: 4.8 },
  { id: 2, title: 'Example story two', category: 'Example', date: '2026-12-08', views: 9820, rating: 4.6 },
  { id: 3, title: 'Example story three', category: 'Research', date: '2026-12-15', views: 7340, rating: 4.9 },
  { id: 4, title: 'Example story four', category: 'Research', date: '2026-12-22', views: 5120, rating: 4.5 }
];

export async function registerDashboardRoutes(app: FastifyInstance): Promise<void> {
  app.get<{ Reply: Story[] }>('/api/stories', async () => stories);

  app.get<{ Reply: Summary }>('/api/summary', async () => ({
    totalStories: stories.length,
    totalViews: stories.reduce((sum, story) => sum + story.views, 0),
    averageRating: Number((stories.reduce((sum, story) => sum + story.rating, 0) / stories.length).toFixed(2))
  }));

  app.get<{ Reply: TrendPoint[] }>('/api/trends', async () =>
    stories.map(({ date, views, rating }) => ({ date, views, rating }))
  );
}
