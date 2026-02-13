/**
 * GitVibe API Client
 * 
 * Local development API client that works without Convex.
 * Uses Express + Prisma + SQLite for local testing.
 * 
 * To use:
 * 1. npm install express prisma @prisma/client cors body-parser
 * 2. npx prisma generate
 * 3. npx prisma db push  
 * 4. node server/index.js
 * 5. Set VITE_USE_LOCAL_API=true in .env
 */

const API_BASE = import.meta.env.VITE_USE_LOCAL_API === 'true'
  ? 'http://localhost:3001/api'
  : '/api';

export const api = {
  // User endpoints
  async checkApiKey(clerkId: string): Promise<boolean> {
    const res = await fetch(`${API_BASE}/users/${clerkId}/has-api-key`);
    const data = await res.json();
    return data.hasApiKey;
  },

  async saveApiKey(clerkId: string, apiKey: string): Promise<void> {
    await fetch(`${API_BASE}/users/${clerkId}/api-key`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apiKey }),
    });
  },

  async deleteApiKey(clerkId: string): Promise<void> {
    await fetch(`${API_BASE}/users/${clerkId}/api-key`, {
      method: 'DELETE',
    });
  },

  // Roast endpoints
  async getRoastHistory(clerkId: string): Promise<any[]> {
    const res = await fetch(`${API_BASE}/users/${clerkId}/roasts`);
    return res.json();
  },

  async generateRoast(
    clerkId: string,
    profile: any,
    repos: any[],
    targetType: 'profile' | 'repository'
  ): Promise<{
    roast: string;
    vibeScore: number;
    proTips: string[];
    targetType: string;
    analyzedAt: string;
  }> {
    const res = await fetch(`${API_BASE}/roasts/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clerkId, profile, repos, targetType }),
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to generate roast');
    }
    
    return res.json();
  },
};

export default api;
