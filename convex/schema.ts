import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  // User table - stores user preferences and API keys
  users: defineTable({
    userId: v.string(), // Clerk user ID
    apiKeyHash: v.optional(v.string()), // Hash of the encrypted API key
    preferences: v.object({
      theme: v.optional(v.union(v.literal('dark'), v.literal('light'))),
      roastIntensity: v.optional(
        v.union(v.literal('mild'), v.literal('medium'), v.literal('spicy'))
      ),
    }),
  })
    .index('by_userId', ['userId']),

  // Roasts table - stores roast history
  roasts: defineTable({
    userId: v.string(), // Clerk user ID
    targetType: v.union(v.literal('profile'), v.literal('repository')),
    targetName: v.string(), // Username or repo name
    roast: v.string(), // The generated roast text
    vibeScore: v.number(), // 0-100 vibe score
    proTips: v.array(v.string()), // Array of improvement tips
  })
    .index('by_userId', ['userId'])
    .index('by_creationTime', ['_creationTime']),
});
