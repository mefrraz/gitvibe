import { query, mutation } from './_generated/server';
import { v } from 'convex/values';

// Get user by Clerk ID
export const getUser = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', args.userId))
      .first();
    return user;
  },
});

// Check if user has an API key configured
export const hasApiKey = query({
  args: {},
  handler: async (ctx) => {
    // Get the current user's ID from the auth context
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return false;
    }
    
    const user = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .first();
    
    return !!user?.apiKeyHash;
  },
});

// Save or update API key for a user
export const saveApiKey = mutation({
  args: { apiKey: v.string() },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('User must be authenticated');
    }

    // Simple hash for storage (in production, use proper encryption)
    const keyHash = await hashString(args.apiKey);

    const existingUser = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .first();

    if (existingUser) {
      // Update existing user
      await ctx.db.patch(existingUser._id, {
        apiKeyHash: keyHash,
      });
    } else {
      // Create new user
      await ctx.db.insert('users', {
        userId: identity.subject,
        apiKeyHash: keyHash,
        preferences: {
          theme: 'dark',
          roastIntensity: 'medium',
        },
      });
    }

    return { success: true };
  },
});

// Delete API key for a user
export const deleteApiKey = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('User must be authenticated');
    }

    const user = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .first();

    if (user) {
      await ctx.db.patch(user._id, {
        apiKeyHash: undefined,
      });
    }

    return { success: true };
  },
});

// Simple string hash function (for demo purposes)
// In production, use proper encryption like AES-256
async function hashString(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

// Get user preferences
export const getPreferences = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const user = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .first();

    return user?.preferences ?? null;
  },
});

// Update user preferences
export const updatePreferences = mutation({
  args: {
    preferences: v.object({
      theme: v.optional(v.union(v.literal('dark'), v.literal('light'))),
      roastIntensity: v.optional(
        v.union(v.literal('mild'), v.literal('medium'), v.literal('spicy'))
      ),
    }),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('User must be authenticated');
    }

    const user = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .first();

    if (user) {
      await ctx.db.patch(user._id, {
        preferences: {
          ...user.preferences,
          ...args.preferences,
        },
      });
    }

    return { success: true };
  },
});
