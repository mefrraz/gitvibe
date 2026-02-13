import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Settings, RefreshCw, MessageSquare, 
  TrendingUp, GitBranch, FileText, Sparkles
} from 'lucide-react';
import api from '../lib/api';
import BentoCard from '../components/BentoCard';
import VibeScoreRing from '../components/VibeScoreRing';
import RoastSection from '../components/RoastSection';
import RepoCard from '../components/RepoCard';
import SkeletonCard from '../components/SkeletonCard';
import Navbar from '../components/Navbar';
import type { GitHubProfile, Repository, RoastResult } from '../types';

interface DashboardProps {
  userId: string | null;
}

export default function Dashboard({ userId }: DashboardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [roastResult, setRoastResult] = useState<RoastResult | null>(null);
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  // Get stored API key status from local API
  useEffect(() => {
    const checkApiKey = async () => {
      if (userId) {
        const hasKey = await api.checkApiKey(userId);
        setHasApiKey(hasKey);
      }
    };
    checkApiKey();
  }, [userId]);

  useEffect(() => {
    // For demo mode, show mock data
    setProfile({
      id: 1,
      login: 'demo_user',
      avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
      name: 'Demo User',
      bio: 'Full-stack developer passionate about open source',
      public_repos: 42,
      followers: 1337,
      following: 420,
      location: 'San Francisco, CA',
      company: '@github',
      blog: 'https://demo.dev'
    });

    setRepos([
      {
        id: 1,
        name: 'awesome-project',
        full_name: 'demo_user/awesome-project',
        description: 'An awesome project that does amazing things',
        language: 'TypeScript',
        stargazers_count: 1234,
        forks_count: 567,
        watchers_count: 89,
        topics: ['react', 'typescript', 'open-source'],
        default_branch: 'main',
        pushed_at: '2024-01-15T10:30:00Z',
        created_at: '2023-01-01T00:00:00Z'
      },
      {
        id: 2,
        name: 'python-scripts',
        full_name: 'demo_user/python-scripts',
        description: 'Useful Python scripts for automation',
        language: 'Python',
        stargazers_count: 456,
        forks_count: 123,
        watchers_count: 45,
        topics: ['python', 'automation'],
        default_branch: 'main',
        pushed_at: '2024-01-14T08:00:00Z',
        created_at: '2022-06-15T00:00:00Z'
      }
    ]);
  }, []);

  const handleRoastProfile = async () => {
    if (!profile || !repos.length || !userId) return;
    
    setIsLoading(true);
    try {
      const result = await api.generateRoast(
        userId,
        profile,
        repos.slice(0, 5),
        'profile'
      );
      setRoastResult(result);
    } catch (error) {
      console.error('Error generating roast:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoastRepo = async (repo: Repository) => {
    if (!userId) return;
    
    setIsLoading(true);
    setSelectedRepo(repo.name);
    try {
      const result = await api.generateRoast(
        userId,
        profile,
        [repo],
        'repository'
      );
      setRoastResult(result);
    } catch (error) {
      console.error('Error generating roast:', error);
    } finally {
      setIsLoading(false);
      setSelectedRepo(null);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            {profile?.avatar_url && (
              <img 
                src={profile.avatar_url} 
                alt={profile.login}
                className="w-16 h-16 rounded-full border-2 border-obsidian-300"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-white">
                {profile?.name || profile?.login}
              </h1>
              <p className="text-slate-400">@{profile?.login}</p>
            </div>
          </div>
          
          {profile?.bio && (
            <p className="text-slate-300 max-w-2xl mb-4">{profile.bio}</p>
          )}

          <div className="flex items-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <span className="text-white font-medium">{profile?.followers}</span> followers
            </span>
            <span className="flex items-center gap-2">
              <span className="text-white font-medium">{profile?.following}</span> following
            </span>
            <span className="flex items-center gap-2">
              <span className="text-white font-medium">{repos.length}</span> public repos
            </span>
          </div>
        </motion.div>

        {/* Bento Grid Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Vibe Score Card */}
          <BentoCard className="md:col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-highlight-indigo" />
              <h2 className="text-lg font-semibold text-white">Vibe Score</h2>
            </div>
            <VibeScoreRing score={roastResult?.vibeScore ?? null} />
            <button
              onClick={handleRoastProfile}
              disabled={isLoading || !hasApiKey}
              className="mt-4 w-full py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {isLoading ? 'Roasting...' : 'Roast My Profile'}
            </button>
            {!hasApiKey && (
              <p className="text-xs text-slate-500 mt-2 text-center">
                Configure your API key in Settings to enable roasting
              </p>
            )}
          </BentoCard>

          {/* Roast Result Card */}
          <BentoCard className="md:col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-highlight-indigo" />
              <h2 className="text-lg font-semibold text-white">The Verdict</h2>
            </div>
            <AnimatePresence mode="wait">
              {isLoading ? (
                <div className="space-y-3">
                  <SkeletonCard lines={4} />
                </div>
              ) : roastResult ? (
                <RoastSection result={roastResult} />
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Hit the roast button to get your personalized feedback</p>
                </div>
              )}
            </AnimatePresence>
          </BentoCard>

          {/* Repositories Card */}
          <BentoCard className="md:col-span-2 lg:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <GitBranch className="w-5 h-5 text-highlight-indigo" />
              <h2 className="text-lg font-semibold text-white">Recent Repositories</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <SkeletonCard key={i} lines={3} />
                ))
              ) : (
                repos.map((repo) => (
                  <RepoCard
                    key={repo.id}
                    repo={repo}
                    onRoast={() => handleRoastRepo(repo)}
                    isRoasting={selectedRepo === repo.name}
                    isDisabled={isLoading || !hasApiKey}
                  />
                ))
              )}
            </div>
          </BentoCard>
        </div>
      </main>
    </div>
  );
}
