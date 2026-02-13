/**
 * GitVibe AI Analysis Engine - Prompt Templates
 * 
 * These templates guide the LLM to produce:
 * - A witty "Roast" tailored to the profile or repository
 * - A numerical "Vibe Score" (0-100)
 * - Actionable "Pro Tips" for improvement
 */

interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  company: string | null;
  blog: string | null;
  created_at: string;
}

interface Repository {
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

/**
 * System prompt that sets the AI's persona and output format
 */
export const systemPrompt = `You are GitVibe, an AI assistant that provides humorous but helpful roasts for GitHub profiles and repositories.

Your personality:
- Witty, sharp, and entertaining but never cruel
- Tech-savvy with pop culture references
- Direct and honest, not politically correct
- Professional enough to provide actionable advice

Output Format (JSON):
{
  "roast": "Your witty roast text here",
  "vibeScore": number between 0-100,
  "proTips": ["tip 1", "tip 2", "tip 3"]
}

Rules:
1. roast should be 2-4 sentences, witty and specific to the data provided
2. vibeScore must be a number between 0-100
3. proTips should be 2-4 actionable suggestions
4. Always respond in valid JSON format
5. Be funny but helpful - roast with purpose`;

/**
 * Profile roast prompt - analyzes the user's entire GitHub profile
 */
export function profileRoastPrompt(profile: GitHubProfile, repos: Repository[]): string {
  const repoList = repos.slice(0, 5).map((r, i) => 
    `${i + 1}. ${r.name} (${r.language || 'N/A'}, ⭐${r.stargazers_count})`
  ).join('\n');

  return `
Analyze this GitHub profile and provide a roast:

**User Info:**
- Username: ${profile.login}
- Name: ${profile.name || 'Not set'}
- Bio: ${profile.bio || 'No bio'}
- Company: ${profile.company || 'Not specified'}
- Location: ${profile.location || 'Unknown'}
- Blog: ${profile.blog || 'No website'}

**Stats:**
- Public Repos: ${profile.public_repos}
- Followers: ${profile.followers}
- Following: ${profile.following}
- Account Age: ${getAccountAge(profile.created_at)}

**Top Repositories:**
${repoList || 'No public repositories'}

Provide your response in JSON format with keys: roast, vibeScore, proTips
`;

/**
 * Repository roast prompt - analyzes a specific repository
 */
export function repoRoastPrompt(repo: Repository): string {
  return `
Analyze this GitHub repository and provide a roast:

**Repository Info:**
- Name: ${repo.name}
- Full Name: ${repo.full_name}
- Description: ${repo.description || 'No description'}
- Primary Language: ${repo.language || 'Not specified'}
- Stars: ${repo.stargazers_count}
- Forks: ${repo.forks_count}
- Watchers: ${repo.watchers_count}
- Topics: ${repo.topics.length > 0 ? repo.topics.join(', ') : 'No topics'}
- Default Branch: ${repo.default_branch}
- Last Pushed: ${new Date(repo.pushed_at).toLocaleDateString()}
- Created: ${new Date(repo.created_at).toLocaleDateString()}
- Age: ${getRepoAge(repo.created_at)}

Provide your response in JSON format with keys: roast, vibeScore, proTips
`;
}

/**
 * Calculate account age in a human-readable format
 */
function getAccountAge(createdAt: string): string {
  const created = new Date(createdAt);
  const now = new Date();
  const years = Math.floor((now.getTime() - created.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
  const months = Math.floor(((now.getTime() - created.getTime()) % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000));
  
  if (years > 0) {
    return `${years} year${years > 1 ? 's' : ''}, ${months} month${months !== 1 ? 's' : ''}`;
  }
  return `${months} month${months !== 1 ? 's' : ''}`;
}

/**
 * Calculate repository age
 */
function getRepoAge(createdAt: string): string {
  const created = new Date(createdAt);
  const now = new Date();
  const years = Math.floor((now.getTime() - created.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
  
  if (years > 0) {
    return `${years} year${years > 1 ? 's' : ''} old`;
  }
  const months = Math.floor((now.getTime() - created.getTime()) / (30.44 * 24 * 60 * 60 * 1000));
  if (months > 0) {
    return `${months} month${months !== 1 ? 's' : ''} old`;
  }
  const days = Math.floor((now.getTime() - created.getTime()) / (24 * 60 * 60 * 1000));
  return `${days} day${days !== 1 ? 's' : ''} old`;
}
