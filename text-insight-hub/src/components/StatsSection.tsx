import { motion } from 'framer-motion';
import { BarChart3, Users, Brain, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Youth at Risk', value: '1 in 5', desc: 'teens experience mental health issues' },
  { icon: Brain, label: 'Early Detection', value: '70%', desc: 'of crises show warning signs online' },
  { icon: BarChart3, label: 'Signal Accuracy', value: '85%+', desc: 'detection rate with multi-signal analysis' },
  { icon: TrendingUp, label: 'Growing Need', value: '44%', desc: 'increase in youth depression since 2020' },
];

export default function StatsSection() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-foreground mb-3">Why Early Detection Matters</h2>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm">
          Social media posts contain vital signals that can indicate mental health struggles before they escalate into crises.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5 text-center"
          >
            <stat.icon className="w-6 h-6 text-primary mx-auto mb-3" />
            <p className="text-2xl sm:text-3xl font-bold font-display text-gradient-primary mb-1">{stat.value}</p>
            <p className="text-xs font-semibold text-foreground mb-1">{stat.label}</p>
            <p className="text-[10px] text-muted-foreground leading-tight">{stat.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
