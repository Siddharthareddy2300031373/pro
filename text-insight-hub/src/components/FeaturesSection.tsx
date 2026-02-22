import { motion } from 'framer-motion';
import { Brain, Shield, Activity, Eye, Lightbulb, FileText } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Multi-Signal Detection',
    description: 'Analyzes text across 6 categories: depression, anxiety, self-harm, bullying, isolation, and positive indicators.',
  },
  {
    icon: Activity,
    title: 'Sentiment Analysis',
    description: 'Breaks down emotional tone into positive, negative, and neutral components with compound scoring.',
  },
  {
    icon: Shield,
    title: 'Risk Assessment',
    description: 'Calculates overall risk level from Low to Critical based on weighted signal detection.',
  },
  {
    icon: Eye,
    title: 'Keyword Highlighting',
    description: 'Color-coded highlighting of detected signals directly within the analyzed text.',
  },
  {
    icon: Lightbulb,
    title: 'Smart Recommendations',
    description: 'Provides context-aware resources and support recommendations based on detected signals.',
  },
  {
    icon: FileText,
    title: 'Detailed Reports',
    description: 'Comprehensive breakdown of each signal category with confidence scores and matched keywords.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-foreground mb-3">How It Works</h2>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm">
          Our analysis engine uses multi-layered signal detection to identify potential mental health concerns.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-5 hover:bg-card/70 transition-all group"
          >
            <div className="p-2 w-fit rounded-lg bg-primary/10 mb-3 group-hover:bg-primary/20 transition-colors">
              <f.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-sm text-foreground mb-1.5 font-display">{f.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
