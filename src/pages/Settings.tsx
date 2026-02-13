import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Key, Shield, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import api from '../lib/api';
import Navbar from '../components/Navbar';
import BentoCard from '../components/BentoCard';

interface SettingsProps {
  userId: string | null;
}

export default function Settings({ userId }: SettingsProps) {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [hasApiKey, setHasApiKey] = useState(false);

  // Get current API key status
  useEffect(() => {
    const checkApiKey = async () => {
      if (userId) {
        const hasKey = await api.checkApiKey(userId);
        setHasApiKey(hasKey);
      }
    };
    checkApiKey();
  }, [userId]);

  const handleSaveKey = async () => {
    if (!apiKey.trim() || !userId) return;
    
    setIsSaving(true);
    setSaveStatus('idle');
    
    try {
      await api.saveApiKey(userId, apiKey.trim());
      setSaveStatus('success');
      setApiKey('');
      setHasApiKey(true);
    } catch (error) {
      console.error('Error saving API key:', error);
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteKey = async () => {
    if (!userId) return;
    if (!confirm('Are you sure you want to delete your API key?')) return;
    
    try {
      await api.deleteApiKey(userId);
      setSaveStatus('idle');
      setHasApiKey(false);
    } catch (error) {
      console.error('Error deleting API key:', error);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-slate-400 mb-8">Manage your API keys and preferences</p>

          {/* API Key Management */}
          <BentoCard className="mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Key className="w-5 h-5 text-highlight-indigo" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Gemini API Key</h2>
                <p className="text-sm text-slate-400">Bring Your Own Key (BYOK)</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Status Indicator */}
              <div className="flex items-center gap-3 p-4 rounded-lg bg-obsidian-200/50">
                {hasApiKey ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-slate-300">API key is configured</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-yellow-500" />
                    <span className="text-slate-300">No API key configured</span>
                  </>
                )}
              </div>

              {/* Input Field */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400">
                  {hasApiKey ? 'Add a new API key (replaces existing)' : 'Enter your Gemini API key'}
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="AIza..."
                    className="w-full px-4 py-3 bg-obsidian-200 border border-obsidian-300 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-highlight-indigo transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  >
                    {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleSaveKey}
                  disabled={isSaving || !apiKey.trim()}
                  className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  {isSaving ? 'Saving...' : 'Save API Key'}
                </button>
                {hasApiKey && (
                  <button
                    onClick={handleDeleteKey}
                    className="px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-medium rounded-lg transition-all"
                  >
                    Delete
                  </button>
                )}
              </div>

              {/* Status Messages */}
              {saveStatus === 'success' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-400 text-sm flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  API key saved successfully
                </motion.p>
              )}
              {saveStatus === 'error' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4" />
                  Failed to save API key. Please try again.
                </motion.p>
              )}
            </div>
          </BentoCard>

          {/* Security Info */}
          <BentoCard>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-highlight-indigo" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Security</h2>
                <p className="text-sm text-slate-400">How we protect your data</p>
              </div>
            </div>

            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>Your API key is encrypted and stored securely</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>Keys are only accessible within server-side functions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>We never share your data with third parties</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>You can delete your API key at any time</span>
              </li>
            </ul>

            <div className="mt-6 p-4 rounded-lg bg-obsidian-200/50 border border-obsidian-300">
              <p className="text-sm text-slate-400">
                <strong className="text-slate-300">Note:</strong> Your API key is used solely to power the AI roasting feature. 
                GitVibe does not store or access any data beyond what's necessary for generating roasts.
              </p>
            </div>
          </BentoCard>

          {/* Get API Key Link */}
          <div className="mt-6 text-center">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-highlight-indigo hover:text-indigo-hover transition-colors"
            >
              Don't have a Gemini API key? Get one from Google AI Studio →
            </a>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
