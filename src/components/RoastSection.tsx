import { motion } from 'framer-motion';
import { Flame, Lightbulb, Sparkles } from 'lucide-react';
import type { RoastResult } from '../types';

interface RoastSectionProps {
  result: RoastResult;
}

export default function RoastSection({ result }: RoastSectionProps) {
  return (
    <div className="space-y-6">
      {/* Roast */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-5 h-5 text-orange-500" />
          <h3 className="text-lg font-semibold text-white">The Roast</h3>
        </div>
        <div className="p-4 rounded-lg bg-obsidian-200/50 border-l-4 border-orange-500">
          <p className="text-slate-300 leading-relaxed">{result.roast}</p>
        </div>
      </motion.div>

      {/* Pro Tips */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <h3 className="text-lg font-semibold text-white">Pro Tips</h3>
        </div>
        <ul className="space-y-2">
          {result.proTips.map((tip, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-obsidian-200/30"
            >
              <Sparkles className="w-4 h-4 text-highlight-indigo mt-0.5 flex-shrink-0" />
              <span className="text-slate-300 text-sm">{tip}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
