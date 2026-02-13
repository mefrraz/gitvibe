// GitHub Profile Types
export interface GitHubProfile {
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
  twitter_username: string | null;
  hireable: boolean | null;
  created_at: string;
  updated_at: string;
}

// Repository Types
export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  clone_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  default_branch: string;
  pushed_at: string;
  created_at: string;
  updated_at: string;
  license: {
    name: string;
    spdx_id: string;
  } | null;
  topics: string[];
  forks: number;
  open_issues: number;
  watchers: number;
  homepage: string | null;
  size: number;
  archived: boolean;
  disabled: boolean;
  private: boolean;
}

// Roast Result Types
export interface RoastResult {
  roast: string;
  vibeScore: number;
  proTips: string[];
  targetType: 'profile' | 'repository';
  analyzedAt: string;
}

// User Settings Types
export interface UserSettings {
  userId: string;
  hasApiKey: boolean;
  preferences: {
    theme: 'dark' | 'light';
    roastIntensity: 'mild' | 'medium' | 'spicy';
  };
}

// Roast History Types
export interface RoastHistoryItem {
  _id: string;
  _creationTime: number;
  userId: string;
  targetType: 'profile' | 'repository';
  targetName: string;
  roast: string;
  vibeScore: number;
  proTips: string[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Convex Document Types
export type Doc<TableName extends string> = {
  [key: string]: unknown;
} & TableName extends 'users'
  ? {
      userId: string;
      apiKeyHash?: string;
      preferences: {
        theme: 'dark';
        roastIntensity: 'mild' | 'medium' | 'spicy';
      };
    }
  : TableName extends 'roasts'
  ? {
      userId: string;
      targetType: 'profile' | 'repository';
      targetName: string;
      roast: string;
      vibeScore: number;
      proTips: string[];
    }
  : never;
