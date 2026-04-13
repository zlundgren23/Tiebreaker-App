import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import DecisionInput from './components/DecisionInput';
import AnalysisView from './components/AnalysisView';
import { analyzeDecision, AnalysisResult, AnalysisType } from './lib/gemini';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (decision: string, type: AnalysisType) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeDecision(decision, type);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze decision. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-6 px-8 border-b border-gray-100 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
              <span className="font-bold text-lg">T</span>
            </div>
            <span className="font-bold text-xl tracking-tight">The Tiebreaker</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-secondary">
            <a href="#" className="hover:text-primary transition-colors">How it works</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-black transition-all">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center py-12">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full"
            >
              <DecisionInput onAnalyze={handleAnalyze} isLoading={isLoading} />
              
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger flex items-center gap-3 max-w-md mx-auto"
                >
                  <AlertCircle size={20} />
                  <p className="text-sm font-medium">{error}</p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full"
            >
              <AnalysisView result={result} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 px-8 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white">
                <span className="font-bold text-sm">T</span>
              </div>
              <span className="font-bold text-lg">The Tiebreaker</span>
            </div>
            <p className="text-secondary text-sm leading-relaxed">
              Empowering better choices through AI-driven analytical frameworks. 
              Built for clarity, speed, and confidence.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest">Product</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><a href="#" className="hover:text-primary">Features</a></li>
                <li><a href="#" className="hover:text-primary">API</a></li>
                <li><a href="#" className="hover:text-primary">Pricing</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest">Stay Updated</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-grow px-4 py-2 rounded-lg border border-gray-200 focus:border-accent outline-none text-sm"
              />
              <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-secondary">
          <p>© 2026 The Tiebreaker. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
