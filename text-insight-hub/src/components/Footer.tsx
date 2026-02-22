import { Heart, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/30 py-8 mt-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Shield className="w-4 h-4 text-primary" />
          <span className="font-display font-semibold text-sm text-foreground">MindGuard</span>
        </div>
        <p className="text-xs text-muted-foreground max-w-md mx-auto mb-4">
          This tool is designed for awareness and educational purposes. If you or someone you know is in crisis,
          please contact a professional mental health service immediately.
        </p>
        <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
          <span>Built with</span>
          <Heart className="w-3 h-3 text-critical" />
          <span>for youth mental health awareness</span>
        </div>
      </div>
    </footer>
  );
}
