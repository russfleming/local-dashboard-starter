import type { Story, Summary, TrendPoint } from '@myapp/common';

async function get<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Request failed (${response.status}): ${path}`);
  return response.json() as Promise<T>;
}

export const getSummary = () => get<Summary>('/api/summary');
export const getStories = () => get<Story[]>('/api/stories');
export const getTrends = () => get<TrendPoint[]>('/api/trends');
