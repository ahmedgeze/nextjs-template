import { DemoResponse } from '@/types/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function getDemo(): Promise<DemoResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/demo`);
  if (!response.ok) {
    throw new Error('Failed to fetch demo');
  }
  return response.json();
}

export async function getDemoByName(name: string): Promise<DemoResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/demo/${encodeURIComponent(name)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch demo');
  }
  return response.json();
}
