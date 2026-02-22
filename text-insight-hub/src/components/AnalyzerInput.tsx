import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Zap, MessageSquare, RotateCcw } from 'lucide-react';

interface AnalyzerInputProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
}

const SAMPLE_POSTS = [
  "I feel so alone at school. Nobody ever talks to me and I just sit by myself at lunch every day. I'm tired of being invisible.",
  "Had the best day ever with my friends! We went hiking and laughing the whole time. So grateful for these people 💛",
  "Everyone keeps picking on me online. They call me names and laugh at me. I don't want to go to school anymore. I hate myself.",
  "I can't stop worrying about everything. My heart races and I can't breathe sometimes. I haven't slept in days.",
  "Feeling pretty good today! Started journaling and it's really helping me process things. Getting stronger every day 💪",
];

export default function AnalyzerInput({ onAnalyze, isAnalyzing }: AnalyzerInputProps) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleAnalyze = () => {
    if (text.trim()) onAnalyze(text.trim());
  };

  const loadSample = (sample: string) => {
    setText(sample);
    textareaRef.current?.focus();
  };

  return (
    <section className="max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-strong rounded-2xl p-6 sm:p-8"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 rounded-lg bg-primary/10">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-display font-semibold text-foreground">Analyze Social Media Post</h2>
            <p className="text-sm text-muted-foreground">Paste or type a social media post to detect mental health signals</p>
          </div>
        </div>

        {/* Textarea */}
        <div className="relative mb-4">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Enter a social media post to analyze for mental health signals..."
            rows={6}
            className="w-full bg-input/60 border border-border/50 rounded-xl p-4 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 resize-none transition-all text-sm leading-relaxed"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">{text.split(/\s+/).filter(Boolean).length} words</span>
            {text && (
              <button
                onClick={() => setText('')}
                className="p-1.5 rounded-md hover:bg-muted/50 text-muted-foreground transition-colors"
                title="Clear"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Analyze button */}
        <button
          onClick={handleAnalyze}
          disabled={!text.trim() || isAnalyzing}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3.5 px-6 rounded-xl hover:opacity-90 disabled:opacity-40 transition-all glow-primary text-sm"
        >
          {isAnalyzing ? (
            <>
              <Zap className="w-4 h-4 animate-spin" />
              Detecting Signals...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Detect Mental Health Signals
            </>
          )}
        </button>

        {/* Sample posts */}
        <div className="mt-5 pt-5 border-t border-border/30">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">Try a sample post</p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_POSTS.map((sample, i) => (
              <button
                key={i}
                onClick={() => loadSample(sample)}
                className="text-xs px-3 py-1.5 rounded-lg bg-muted/40 border border-border/30 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all truncate max-w-[200px]"
              >
                {sample.slice(0, 40)}...
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
