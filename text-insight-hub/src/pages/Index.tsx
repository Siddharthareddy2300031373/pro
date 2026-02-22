import { useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import AnalyzerInput from '@/components/AnalyzerInput';
import ResultsDashboard from '@/components/ResultsDashboard';
import StatsSection from '@/components/StatsSection';
import FeaturesSection from '@/components/FeaturesSection';
import Footer from '@/components/Footer';
import { analyzePost, type AnalysisResult } from '@/lib/mentalHealthAnalyzer';
import { analyzeTextViaBackend } from '@/lib/api';
import { toast } from '@/components/ui/use-toast';

const Index = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const analyzerRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToAnalyzer = () => {
    analyzerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAnalyze = async (text: string) => {
    setIsAnalyzing(true);
    setResult(null);

    try {
      // Try to call backend first
      const backendResponse = await analyzeTextViaBackend(text);
      
      // Convert backend response to AnalysisResult format
      const analysis: AnalysisResult = {
        riskLevel: backendResponse.risk_level.includes('High') ? 'High' : backendResponse.risk_level.includes('Medium') ? 'Moderate' : 'Low',
        riskScore: backendResponse.confidence * 100,
        overallSentiment: { positive: 0, negative: 0, neutral: 1, compound: 0 },
        categories: [],
        totalSignals: 0,
        wordCount: text.split(/\s+/).length,
        recommendations: [{
          title: `Prediction: ${backendResponse.prediction}`,
          description: `Risk Level: ${backendResponse.risk_level} (Confidence: ${backendResponse.confidence.toFixed(2)}%)`,
          urgency: 'info' as const,
        }],
        highlightedText: [{ text, isHighlighted: false }],
      };

      setResult(analysis);
    } catch (error) {
      console.warn('Backend error, using local analyzer', error);
      // Fallback to local analyzer if backend fails
      const analysis = analyzePost(text);
      setResult(analysis);
      toast({
        title: "Running offline",
        description: "Backend unavailable. Using local analyzer.",
        duration: 3000,
      });
    }

    setIsAnalyzing(false);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onGetStarted={scrollToAnalyzer} />

      <StatsSection />

      <div ref={analyzerRef} className="scroll-mt-8">
        <AnalyzerInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
      </div>

      <div ref={resultsRef} className="mt-6 mb-16 scroll-mt-8">
        <AnimatePresence>
          {result && <ResultsDashboard result={result} />}
        </AnimatePresence>
      </div>

      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Index;
