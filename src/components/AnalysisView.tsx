import { motion } from 'motion/react';
import { AnalysisResult } from '../lib/gemini';
import { 
  CheckCircle2, 
  XCircle, 
  Target, 
  AlertTriangle, 
  TrendingUp, 
  ShieldAlert,
  LayoutGrid,
  ListChecks,
  Table as TableIcon,
  RefreshCcw
} from 'lucide-react';

interface AnalysisViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

export default function AnalysisView({ result, onReset }: AnalysisViewProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
      >
        <div>
          <h2 className="text-3xl font-bold mb-2">{result.title}</h2>
          <p className="text-secondary max-w-2xl">{result.summary}</p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-sm font-medium self-start md:self-center"
        >
          <RefreshCcw size={16} />
          New Decision
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Pros & Cons */}
        {result.pros && result.pros.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`bg-card rounded-3xl p-8 border border-gray-100 shadow-sm ${(!result.swot || !result.swot.strengths.length) ? 'lg:col-span-2' : ''}`}
          >
            <div className="flex items-center gap-2 mb-6">
              <ListChecks className="text-accent" />
              <h3 className="text-xl font-semibold">Pros & Cons</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="flex items-center gap-2 text-success font-medium mb-4">
                  <CheckCircle2 size={18} />
                  Pros
                </h4>
                <ul className="space-y-3">
                  {result.pros?.map((pro, i) => (
                    <li key={i} className="text-secondary text-sm leading-relaxed flex gap-2">
                      <span className="text-success mt-1">•</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-danger font-medium mb-4">
                  <XCircle size={18} />
                  Cons
                </h4>
                <ul className="space-y-3">
                  {result.cons?.map((con, i) => (
                    <li key={i} className="text-secondary text-sm leading-relaxed flex gap-2">
                      <span className="text-danger mt-1">•</span>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* SWOT Analysis */}
        {result.swot && result.swot.strengths.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={`bg-card rounded-3xl p-8 border border-gray-100 shadow-sm ${(!result.pros || !result.pros.length) ? 'lg:col-span-2' : ''}`}
          >
            <div className="flex items-center gap-2 mb-6">
              <LayoutGrid className="text-accent" />
              <h3 className="text-xl font-semibold">SWOT Analysis</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-success/5 border border-success/10">
                <h4 className="flex items-center gap-2 text-success text-xs font-bold uppercase tracking-wider mb-2">
                  <TrendingUp size={14} />
                  Strengths
                </h4>
                <ul className="space-y-1">
                  {result.swot.strengths.map((s, i) => (
                    <li key={i} className="text-xs text-secondary leading-tight">{s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-danger/5 border border-danger/10">
                <h4 className="flex items-center gap-2 text-danger text-xs font-bold uppercase tracking-wider mb-2">
                  <ShieldAlert size={14} />
                  Weaknesses
                </h4>
                <ul className="space-y-1">
                  {result.swot.weaknesses.map((w, i) => (
                    <li key={i} className="text-xs text-secondary leading-tight">{w}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-accent/5 border border-accent/10">
                <h4 className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider mb-2">
                  <Target size={14} />
                  Opportunities
                </h4>
                <ul className="space-y-1">
                  {result.swot.opportunities.map((o, i) => (
                    <li key={i} className="text-xs text-secondary leading-tight">{o}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-warning/5 border border-warning/10">
                <h4 className="flex items-center gap-2 text-warning text-xs font-bold uppercase tracking-wider mb-2">
                  <AlertTriangle size={14} />
                  Threats
                </h4>
                <ul className="space-y-1">
                  {result.swot.threats.map((t, i) => (
                    <li key={i} className="text-xs text-secondary leading-tight">{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Comparison Table */}
      {result.comparison && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-3xl p-8 border border-gray-100 shadow-sm overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-6">
            <TableIcon className="text-accent" />
            <h3 className="text-xl font-semibold">Comparison Matrix</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-4 px-6 bg-gray-50/50 font-medium text-xs uppercase tracking-widest text-secondary border-b border-gray-100">
                    Factor
                  </th>
                  {result.comparison.headers.map((header, i) => (
                    <th key={i} className="py-4 px-6 bg-gray-50/50 font-semibold text-sm border-b border-gray-100">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.comparison.rows.map((row, i) => (
                  <tr key={i} className="group hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 px-6 text-sm font-medium border-b border-gray-50">
                      {row.label}
                    </td>
                    {row.values.map((val, j) => (
                      <td key={j} className="py-4 px-6 text-sm text-secondary border-b border-gray-50">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
