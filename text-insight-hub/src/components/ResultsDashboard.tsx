import { motion } from 'framer-motion';
import {
  ShieldCheck, ShieldAlert, AlertTriangle, Shield,
  Heart, Phone, BookOpen,
} from 'lucide-react';
import type {
  AnalysisResult, SignalCategory, CategoryScore, Recommendation,
} from '@/lib/mentalHealthAnalyzer';
import { CATEGORY_ICONS } from '@/lib/mentalHealthAnalyzer';

const riskConfig = {
  Low: { icon: ShieldCheck, color: 'text-success', border: 'border-success/30', bg: 'bg-success/10', glow: 'glow-safe' },
  Moderate: { icon: Shield, color: 'text-warning', border: 'border-warning/30', bg: 'bg-warning/10', glow: 'glow-warning' },
  High: { icon: AlertTriangle, color: 'text-critical', border: 'border-critical/30', bg: 'bg-critical/10', glow: 'glow-danger' },
  Critical: { icon: ShieldAlert, color: 'text-critical', border: 'border-critical/30', bg: 'bg-critical/10', glow: 'glow-danger' },
};

const signalColorClasses: Record<SignalCategory, { text: string; bg: string; border: string }> = {
  depression: { text: 'text-signal-depression', bg: 'bg-signal-depression/10', border: 'border-signal-depression/30' },
  anxiety: { text: 'text-signal-anxiety', bg: 'bg-signal-anxiety/10', border: 'border-signal-anxiety/30' },
  'self-harm': { text: 'text-signal-self-harm', bg: 'bg-signal-self-harm/10', border: 'border-signal-self-harm/30' },
  bullying: { text: 'text-signal-bullying', bg: 'bg-signal-bullying/10', border: 'border-signal-bullying/30' },
  isolation: { text: 'text-signal-isolation', bg: 'bg-signal-isolation/10', border: 'border-signal-isolation/30' },
  positive: { text: 'text-signal-positive', bg: 'bg-signal-positive/10', border: 'border-signal-positive/30' },
};

interface ResultsDashboardProps {
  result: AnalysisResult;
}

export default function ResultsDashboard({ result }: ResultsDashboardProps) {
  const config = riskConfig[result.riskLevel];
  const RiskIcon = config.icon;
  const activeCategories = result.categories.filter(c => c.matchCount > 0);

  return (
    <section className="max-w-4xl mx-auto px-4 space-y-4">
      {/* Risk Level Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-strong rounded-2xl p-6 border ${config.border} ${config.glow}`}
      >
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-3 rounded-xl ${config.bg}`}>
            <RiskIcon className={`w-8 h-8 ${config.color}`} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Overall Risk Assessment</p>
            <p className={`text-3xl font-bold font-display ${config.color}`}>{result.riskLevel} Risk</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-mono text-muted-foreground">SCORE</p>
            <p className={`text-4xl font-bold font-mono ${config.color}`}>{result.riskScore}</p>
          </div>
        </div>
        {/* Score bar */}
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${result.riskScore}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className={`h-full rounded-full ${
              result.riskScore >= 70 ? 'bg-critical' :
              result.riskScore >= 45 ? 'bg-warning' :
              result.riskScore >= 20 ? 'bg-info' : 'bg-success'
            }`}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-mono text-muted-foreground">
          <span>LOW</span><span>MODERATE</span><span>HIGH</span><span>CRITICAL</span>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        <MiniStat label="Signals Found" value={result.totalSignals.toString()} />
        <MiniStat label="Word Count" value={result.wordCount.toString()} />
        <MiniStat label="Sentiment" value={result.overallSentiment.compound >= 0 ? `+${result.overallSentiment.compound.toFixed(2)}` : result.overallSentiment.compound.toFixed(2)} />
        <MiniStat label="Categories" value={activeCategories.length.toString()} />
      </motion.div>

      {/* Sentiment breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-strong rounded-2xl p-6"
      >
        <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-4">Sentiment Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <SentimentBar label="Positive" value={result.overallSentiment.positive} color="bg-success" />
          <SentimentBar label="Negative" value={result.overallSentiment.negative} color="bg-critical" />
          <SentimentBar label="Neutral" value={result.overallSentiment.neutral} color="bg-muted-foreground/40" />
        </div>
      </motion.div>

      {/* Signal categories */}
      {activeCategories.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-strong rounded-2xl p-6"
        >
          <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-4">Detected Signal Categories</h3>
          <div className="space-y-3">
            {activeCategories.map((cat, i) => (
              <CategoryCard key={cat.category} category={cat} index={i} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Highlighted text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-strong rounded-2xl p-6"
      >
        <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-4">Signal Highlights</h3>
        <div className="text-sm leading-relaxed p-4 bg-muted/30 rounded-xl">
          {result.highlightedText.map((seg, i) =>
            seg.isHighlighted && seg.category ? (
              <span
                key={i}
                className={`px-1 py-0.5 rounded ${signalColorClasses[seg.category].bg} ${signalColorClasses[seg.category].text} font-medium`}
                title={seg.category}
              >
                {seg.text}
              </span>
            ) : (
              <span key={i} className="text-muted-foreground">{seg.text}</span>
            )
          )}
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-4">
          {activeCategories.filter(c => c.category !== 'positive').map(c => (
            <div key={c.category} className="flex items-center gap-1.5 text-xs">
              <span className={`w-2.5 h-2.5 rounded-full ${signalColorClasses[c.category].bg} border ${signalColorClasses[c.category].border}`} />
              <span className="text-muted-foreground capitalize">{c.category}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-strong rounded-2xl p-6"
      >
        <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
          <Heart className="w-4 h-4 text-primary" />
          Recommendations & Resources
        </h3>
        <div className="space-y-3">
          {result.recommendations.map((rec, i) => (
            <RecommendationCard key={i} rec={rec} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-4 text-center">
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-bold font-mono text-foreground">{value}</p>
    </div>
  );
}

function SentimentBar({ label, value, color }: { label: string; value: number; color: string }) {
  const pct = (value * 100).toFixed(1);
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-mono text-foreground">{pct}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}

function CategoryCard({ category, index }: { category: CategoryScore; index: number }) {
  const colors = signalColorClasses[category.category];
  const emoji = CATEGORY_ICONS[category.category];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 * index }}
      className={`flex items-center gap-4 p-4 rounded-xl border ${colors.border} ${colors.bg}`}
    >
      <span className="text-2xl">{emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className={`font-semibold text-sm ${colors.text}`}>{category.label}</p>
          <span className={`text-xs font-mono ${colors.text}`}>{category.matchCount} signals</span>
        </div>
        <p className="text-xs text-muted-foreground mb-2">{category.description}</p>
        <div className="flex flex-wrap gap-1">
          {category.keywords.map(kw => (
            <span key={kw} className={`text-[10px] px-2 py-0.5 rounded-full ${colors.bg} border ${colors.border} ${colors.text} font-mono`}>
              {kw}
            </span>
          ))}
        </div>
      </div>
      {/* Score bar */}
      <div className="w-16 flex flex-col items-center">
        <span className={`text-lg font-bold font-mono ${colors.text}`}>{category.score}</span>
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mt-1">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${category.score}%` }}
            transition={{ duration: 0.8 }}
            className={`h-full rounded-full`}
            style={{ backgroundColor: `hsl(var(--signal-${category.category}))` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function RecommendationCard({ rec }: { rec: Recommendation }) {
  const urgencyConfig = {
    info: { icon: BookOpen, bg: 'bg-info/10', border: 'border-info/30', text: 'text-info' },
    warning: { icon: AlertTriangle, bg: 'bg-warning/10', border: 'border-warning/30', text: 'text-warning' },
    urgent: { icon: Phone, bg: 'bg-critical/10', border: 'border-critical/30', text: 'text-critical' },
  };
  const conf = urgencyConfig[rec.urgency];
  const Icon = conf.icon;

  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${conf.border} ${conf.bg}`}>
      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${conf.text}`} />
      <div>
        <p className={`font-semibold text-sm ${conf.text}`}>{rec.title}</p>
        <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
        {rec.resource && (
          <p className={`text-xs font-mono mt-2 ${conf.text}`}>📞 {rec.resource}</p>
        )}
      </div>
    </div>
  );
}
