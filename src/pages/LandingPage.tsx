import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Zap, Shield, Flame } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  
  // Demo mode - just navigate to dashboard
  const handleStart = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-obsidian relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-obsidian-200/5 via-transparent to-indigo-500/5" />
      
      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <Flame className="w-8 h-8 text-highlight-indigo" />
          <span className="text-2xl font-bold text-white tracking-tight">GitVibe</span>
        </div>
        <button
          onClick={handleStart}
          className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-6xl mx-auto px-8 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight mb-6">
            Get Roasted. <span className="text-gradient">Level Up.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            AI-powered humorous roasts and professional insights for your GitHub profile. 
            Because sometimes you need a reality check before you can level up.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStart}
            className="inline-flex items-center gap-3 px-8 py-4 bg-highlight-indigo hover:bg-indigo-hover text-white font-semibold rounded-bento transition-all shadow-beam hover:shadow-card-hover"
          >
            <Github className="w-5 h-5" />
            Try Demo Mode
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mt-24"
        >
          <FeatureCard
            icon={<Zap className="w-6 h-6" />}
            title="Instant Analysis"
            description="Our AI scans your entire profile in seconds. No waiting, just roasting."
          />
          <FeatureCard
            icon={<Flame className="w-6 h-6" />}
            title="Brutally Honest"
            description="We don't hold back. Get the truth about your coding habits."
          />
          <FeatureCard
            icon={<Shield className="w-6 h-6" />}
            title="Your Keys, Your Data"
            description="BYOK security. Your API keys never leave your control."
          />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-obsidian-200 py-8">
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between text-sm text-slate-500">
          <p>© 2024 GitVibe. Built with 🍕 and ⚡</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card rounded-bento p-6 border-beam"
    >
      <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-highlight-indigo mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}
