import { motion } from 'framer-motion';

interface VibeScoreRingProps {
  score: number | null;
}

export default function VibeScoreRing({ score }: VibeScoreRingProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const percentage = score !== null ? (score / 100) * 100 : 0;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="relative w-44 h-44">
        {/* Background ring */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-obsidian-300"
          />
          {/* Progress ring */}
          {score !== null && (
            <motion.circle
              cx="88"
              cy="88"
              r={radius}
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          )}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
        </svg>

        {/* Score display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {score !== null ? (
            <>
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-5xl font-bold text-white"
              >
                {score}
              </motion.span>
              <span className="text-sm text-slate-400 mt-1">Vibe Score</span>
            </>
          ) : (
            <span className="text-slate-500 text-sm">No score yet</span>
          )}
        </div>
      </div>

      {/* Score interpretation */}
      {score !== null && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-sm text-slate-400 text-center max-w-[200px]"
        >
          {score >= 80
            ? '🔥 Absolute legend! Your GitHub game is strong.'
            : score >= 60
            ? '✨ Solid vibes. You\'re doing okay, but there\'s room to grow.'
            : score >= 40
            ? '😅 Yikes. Time to step up your GitHub game.'
            : '💀 Oof. It\'s gonna take more than a README to fix this.'}
        </motion.p>
      )}
    </div>
  );
}
