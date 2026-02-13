import { auth } from '@clerk/nextjs/server';
import { ConvexHttpClient } from 'convex/browser';

// Clerk authentication helper
export async function getAuthUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}

// Create authenticated Convex client
export function createAuthenticatedClient(authToken: string): ConvexHttpClient {
  const convexUrl = process.env.CONVEX_URL;
  if (!convexUrl) {
    throw new Error('CONVEX_URL is not set');
  }
  
  const client = new ConvexHttpClient(convexUrl);
  client.setAuth(authToken);
  return client;
}

// Get the user's Clerk user ID from the request
export async function requireUserId(): Promise<string> {
  const userId = await getAuthUserId();
  if (!userId) {
    throw new Error('User must be authenticated');
  }
  return userId;
}
