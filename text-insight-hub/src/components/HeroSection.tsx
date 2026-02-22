import { motion } from 'framer-motion';
import { Brain, Shield, Activity, ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-radial-fade" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-[15%] w-64 h-64 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, hsl(174 58% 45%), transparent)' }}
        animate={{ y: [-10, 10, -10], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-[10%] w-48 h-48 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, hsl(260 40% 55%), transparent)' }}
        animate={{ y: [10, -10, 10], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-primary">Youth Safety · AI-Powered Analysis</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight mb-6 leading-tight"
        >
          <span className="text-gradient-hero">Mental Health</span>
          <br />
          <span className="text-foreground">Signal Detection</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Detect early warning signs of depression, anxiety, self-harm, bullying, and
          isolation in youth social media posts using advanced signal analysis.
        </motion.p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {[
            { icon: Brain, label: 'Signal Detection' },
            { icon: Activity, label: 'Sentiment Analysis' },
            { icon: Shield, label: 'Risk Assessment' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 border border-border/30 text-sm text-muted-foreground">
              <Icon className="w-4 h-4 text-primary" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onGetStarted}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold py-4 px-10 rounded-xl text-lg glow-primary transition-all"
        >
          Start Analysis
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
}
