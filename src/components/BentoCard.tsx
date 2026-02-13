import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
}

export default function BentoCard({ children, className = '' }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={`glass-card rounded-bento p-6 border-beam shadow-inner-glow ${className}`}
    >
      {children}
    </motion.div>
  );
}
