import { motion } from 'framer-motion';
import { GitBranch, Star, Flame, Loader2 } from 'lucide-react';
import type { Repository } from '../types';

interface RepoCardProps {
  repo: Repository;
  onRoast: () => void;
  isRoasting: boolean;
  isDisabled: boolean;
}

export default function RepoCard({ repo, onRoast, isRoasting, isDisabled }: RepoCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="p-4 rounded-lg bg-obsidian-200/30 border border-obsidian-300 hover:border-highlight-indigo/50 transition-colors"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <GitBranch className="w-4 h-4 text-slate-500 flex-shrink-0" />
          <h4 className="text-white font-medium truncate">{repo.name}</h4>
        </div>
        <div className="flex items-center gap-1 text-slate-400 text-sm flex-shrink-0">
          <Star className="w-3.5 h-3.5" />
          <span>{repo.stargazers_count}</span>
        </div>
      </div>

      {repo.description && (
        <p className="text-sm text-slate-400 mb-3 line-clamp-2">{repo.description}</p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          {repo.language && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-highlight-indigo" />
              {repo.language}
            </span>
          )}
        </div>

        <motion.button
          whileHover={!isDisabled ? { scale: 1.05 } : {}}
          whileTap={!isDisabled ? { scale: 0.95 } : {}}
          onClick={onRoast}
          disabled={isDisabled || isRoasting}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            isDisabled
              ? 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
              : 'bg-indigo-500/10 hover:bg-indigo-500/20 text-highlight-indigo'
          }`}
        >
          {isRoasting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Roasting...
            </>
          ) : (
            <>
              <Flame className="w-3.5 h-3.5" />
              Roast
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
