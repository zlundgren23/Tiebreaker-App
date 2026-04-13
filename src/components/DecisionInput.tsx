import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AnalysisType } from '../lib/gemini';
import { Search, Sparkles, ArrowRight, ListChecks, LayoutGrid, Table as TableIcon, Layers } from 'lucide-react';

interface DecisionInputProps {
  onAnalyze: (decision: string, type: AnalysisType) => void;
  isLoading: boolean;
}

export default function DecisionInput({ onAnalyze, isLoading }: DecisionInputProps) {
  const [input, setInput] = useState('');
  const [selectedType, setSelectedType] = useState<AnalysisType>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onAnalyze(input, selectedType);
    }
  };

  const analysisOptions: { id: AnalysisType; label: string; icon: any }[] = [
    { id: 'all', label: 'Full Analysis', icon: Layers },
    { id: 'pros-cons', label: 'Pros & Cons', icon: ListChecks },
    { id: 'swot', label: 'SWOT', icon: LayoutGrid },
    { id: 'comparison', label: 'Comparison', icon: TableIcon },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto px-4"
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white mb-6 shadow-lg"
        >
          <Sparkles size={32} />
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">The Tiebreaker</h1>
        <p className="text-secondary text-lg">
          Stuck on a choice? Let AI help you weigh the options with precision.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-secondary group-focus-within:text-accent transition-colors">
            <Search size={20} />
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Should I move to a new city? / Buy a laptop vs tablet..."
            className="w-full pl-12 pr-32 py-5 bg-card rounded-2xl border border-gray-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all text-lg shadow-sm"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-white rounded-xl font-medium hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Analyze
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {analysisOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedType(option.id)}
                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${
                  isSelected 
                    ? 'bg-accent/5 border-accent text-accent shadow-sm' 
                    : 'bg-white border-gray-100 text-secondary hover:border-gray-200'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs font-semibold uppercase tracking-wider">{option.label}</span>
              </button>
            );
          })}
        </div>
      </form>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {['Career change', 'New car vs Used', 'Starting a side project', 'Vacation in Japan'].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => setInput(suggestion)}
            className="px-4 py-2 rounded-full bg-white border border-gray-100 text-sm text-secondary hover:border-accent hover:text-accent transition-all cursor-pointer"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
