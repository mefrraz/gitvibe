import { query, mutation } from './_generated/server';
import { v } from 'convex/values';

// Import prompt templates
import { 
  systemPrompt, 
  profileRoastPrompt, 
  repoRoastPrompt 
} from './promptTemplates';

interface GitHubProfile {
  id: number;
  login: string;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  company: string | null;
  blog: string | null;
}

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  topics: string[];
  default_branch: string;
  pushed_at: string;
  created_at: string;
}

// Get roast history for the current user
export const getHistory = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    const roasts = await ctx.db
      .query('roasts')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .order('desc')
      .take(20);

    return roasts;
  },
});

// Generate a new roast
export const generate = mutation({
  args: {
    profile: v.any(),
    repos: v.array(v.any()),
    targetType: v.union(v.literal('profile'), v.literal('repository')),
  },
  handler: async (ctx, args): Promise<{
    roast: string;
    vibeScore: number;
    proTips: string[];
    targetType: 'profile' | 'repository';
    analyzedAt: string;
  }> => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('User must be authenticated');
    }

    // Get user to check for API key
    const user = await ctx.db
      .query('users')
      .withIndex('by_userId', (q) => q.eq('userId', identity.subject))
      .first();

    if (!user?.apiKeyHash) {
      throw new Error('No API key configured');
    }

    // Get the raw API key (in production, decrypt it from the hash)
    // For now, we'll simulate the API call - in real implementation,
    // you'd decrypt the stored key
    const apiKey = user.apiKeyHash; // This should be decrypted in production

    // Build the prompt based on target type
    let prompt: string;
    let targetName: string;

    if (args.targetType === 'profile') {
      const profile = args.profile as GitHubProfile;
      targetName = profile.login;
      prompt = profileRoastPrompt(profile, args.repos as Repository[]);
    } else {
      const repo = (args.repos as Repository[])[0];
      targetName = repo.full_name;
      prompt = repoRoastPrompt(repo);
    }

    // Call Gemini API
    const result = await callGeminiAPI(apiKey, systemPrompt, prompt);

    // Parse the response
    const parsed = parseRoastResponse(result);

    // Save to history
    await ctx.db.insert('roasts', {
      userId: identity.subject,
      targetType: args.targetType,
      targetName,
      roast: parsed.roast,
      vibeScore: parsed.vibeScore,
      proTips: parsed.proTips,
    });

    return {
      ...parsed,
      targetType: args.targetType,
      analyzedAt: new Date().toISOString(),
    };
  },
});

// Call Gemini API
async function callGeminiAPI(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: systemPrompt },
            { text: userPrompt },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.9,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 1024,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Gemini API error: ${error}`);
  }

  const data = await response.json();
  
  if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
    throw new Error('Invalid response from Gemini API');
  }

  return data.candidates[0].content.parts[0].text;
}

// Parse the roast response from Gemini
function parseRoastResponse(response: string): {
  roast: string;
  vibeScore: number;
  proTips: string[];
} {
  // Try to extract JSON from the response
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        roast: parsed.roast || response,
        vibeScore: Math.min(100, Math.max(0, parsed.vibeScore || 50)),
        proTips: Array.isArray(parsed.proTips) ? parsed.proTips : [],
      };
    } catch {
      // Fall back to parsing the raw response
    }
  }

  // Fallback parsing
  const lines = response.split('\n').filter((l) => l.trim());
  
  // Extract vibe score if present
  let vibeScore = 50;
  const scoreMatch = response.match(/vibe.?score[:\s]*(\d+)/i);
  if (scoreMatch) {
    vibeScore = parseInt(scoreMatch[1], 10);
  }

  // Extract tips (lines starting with - or *)
  const tips = lines
    .filter((l) => l.trim().startsWith('-') || l.trim().startsWith('*'))
    .map((l) => l.replace(/^[-*]\s*/, '').trim());

  return {
    roast: response,
    vibeScore: Math.min(100, Math.max(0, vibeScore)),
    proTips: tips.length > 0 ? tips : ['Consider adding a bio to your profile'],
  };
}
