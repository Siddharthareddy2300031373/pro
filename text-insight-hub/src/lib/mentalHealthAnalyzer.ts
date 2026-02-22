// Mental Health Signal Detection Engine

export type SignalCategory =
  | 'depression'
  | 'anxiety'
  | 'self-harm'
  | 'bullying'
  | 'isolation'
  | 'positive';

export type RiskLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export interface SignalMatch {
  category: SignalCategory;
  keyword: string;
  weight: number;
}

export interface CategoryScore {
  category: SignalCategory;
  score: number;
  matchCount: number;
  keywords: string[];
  label: string;
  description: string;
}

export interface SentimentResult {
  positive: number;
  negative: number;
  neutral: number;
  compound: number;
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  riskScore: number;
  overallSentiment: SentimentResult;
  categories: CategoryScore[];
  totalSignals: number;
  wordCount: number;
  recommendations: Recommendation[];
  highlightedText: HighlightSegment[];
}

export interface Recommendation {
  title: string;
  description: string;
  urgency: 'info' | 'warning' | 'urgent';
  resource?: string;
}

export interface HighlightSegment {
  text: string;
  category?: SignalCategory;
  isHighlighted: boolean;
}

// Keyword dictionaries with weights
const SIGNAL_DICTIONARY: Record<SignalCategory, { keywords: string[]; weight: number; label: string; description: string }> = {
  depression: {
    keywords: [
      'depressed', 'depression', 'hopeless', 'worthless', 'empty', 'numb',
      'crying', 'sad', 'miserable', 'tired of life', 'no point', 'give up',
      'nothing matters', 'cant go on', 'darkness', 'broken', 'lost',
      'meaningless', 'exhausted', 'drowning', 'suffering', 'alone',
      'unhappy', 'despair', 'helpless', 'trapped', 'burden', 'failing',
    ],
    weight: 3,
    label: 'Depression Signals',
    description: 'Indicators of depressive thoughts or persistent sadness',
  },
  anxiety: {
    keywords: [
      'anxious', 'anxiety', 'panic', 'worried', 'scared', 'fear',
      'nervous', 'overthinking', 'cant breathe', 'heart racing', 'stress',
      'stressed', 'overwhelmed', 'cant sleep', 'insomnia', 'restless',
      'paranoid', 'dread', 'tense', 'shaking', 'terrified', 'freak out',
      'cant focus', 'uneasy', 'on edge',
    ],
    weight: 2,
    label: 'Anxiety Signals',
    description: 'Indicators of anxiety, panic, or excessive worry',
  },
  'self-harm': {
    keywords: [
      'self harm', 'self-harm', 'cut myself', 'cutting', 'suicide',
      'suicidal', 'kill myself', 'end it', 'dont want to live',
      'want to die', 'hurt myself', 'overdose', 'not worth living',
      'better off dead', 'end my life', 'no reason to live', 'jump off',
      'hang myself', 'pills', 'bleed', 'scars',
    ],
    weight: 5,
    label: 'Self-Harm Risk',
    description: 'Critical indicators of self-harm or suicidal ideation',
  },
  bullying: {
    keywords: [
      'bully', 'bullied', 'bullying', 'harass', 'harassment', 'hate me',
      'everyone hates', 'picked on', 'picking on', 'made fun of', 'laughed at',
      'laugh at', 'called names', 'call me names', 'calling me names',
      'threatened', 'abused', 'abuse', 'humiliated',
      'embarrassed', 'shamed', 'rejected', 'excluded', 'ganged up',
      'cyberbully', 'trolled', 'toxic', 'mean', 'cruel',
      'hate myself', 'hate school', 'dont want to go to school',
    ],
    weight: 3,
    label: 'Bullying Indicators',
    description: 'Signs of being bullied or experiencing harassment',
  },
  isolation: {
    keywords: [
      'alone', 'lonely', 'no friends', 'nobody cares', 'invisible',
      'ignored', 'left out', 'abandoned', 'disconnected', 'isolated',
      'no one understands', 'dont belong', 'outcast', 'misfit',
      'unwanted', 'forgotten', 'by myself', 'all alone', 'solitary',
      'withdrawn', 'antisocial',
    ],
    weight: 2,
    label: 'Social Isolation',
    description: 'Signs of loneliness and social withdrawal',
  },
  positive: {
    keywords: [
      'happy', 'grateful', 'thankful', 'blessed', 'amazing', 'love',
      'wonderful', 'great day', 'proud', 'excited', 'hopeful', 'joy',
      'beautiful', 'kind', 'support', 'friends', 'family', 'smile',
      'laugh', 'fun', 'awesome', 'better', 'improving', 'recovery',
      'healing', 'strong', 'brave', 'resilient', 'peaceful', 'calm',
    ],
    weight: -2,
    label: 'Positive Signals',
    description: 'Positive emotions, resilience, and well-being indicators',
  },
};

const POSITIVE_WORDS = new Set([
  'happy', 'love', 'great', 'good', 'wonderful', 'amazing', 'excellent',
  'fantastic', 'beautiful', 'kind', 'joy', 'peace', 'hope', 'inspire',
  'grateful', 'awesome', 'brilliant', 'positive', 'support', 'care',
  'proud', 'excited', 'fun', 'smile', 'laugh', 'best', 'perfect',
]);

const NEGATIVE_WORDS = new Set([
  'bad', 'terrible', 'awful', 'horrible', 'disgusting', 'angry', 'sad',
  'depressed', 'miserable', 'pathetic', 'worst', 'ugly', 'stupid',
  'worthless', 'useless', 'failure', 'loser', 'sick', 'pain', 'suffer',
  'hate', 'die', 'kill', 'hurt', 'cry', 'fear', 'scared', 'alone',
]);

function computeSentiment(text: string): SentimentResult {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const total = words.length || 1;
  let pos = 0, neg = 0;

  for (const word of words) {
    const clean = word.replace(/[^a-z]/g, '');
    if (POSITIVE_WORDS.has(clean)) pos++;
    if (NEGATIVE_WORDS.has(clean)) neg++;
  }

  const neu = Math.max(0, total - pos - neg);
  const posRatio = pos / total;
  const negRatio = neg / total;
  const neuRatio = neu / total;
  const compound = parseFloat(((posRatio - negRatio) * (1 - neuRatio * 0.3)).toFixed(4));

  return { positive: posRatio, negative: negRatio, neutral: neuRatio, compound };
}

function findSignals(text: string): SignalMatch[] {
  const lower = text.toLowerCase();
  const matches: SignalMatch[] = [];

  for (const [cat, config] of Object.entries(SIGNAL_DICTIONARY)) {
    for (const keyword of config.keywords) {
      if (lower.includes(keyword)) {
        matches.push({ category: cat as SignalCategory, keyword, weight: config.weight });
      }
    }
  }

  return matches;
}

function buildHighlights(text: string, matches: SignalMatch[]): HighlightSegment[] {
  if (matches.length === 0) return [{ text, isHighlighted: false }];

  const lower = text.toLowerCase();
  const regions: { start: number; end: number; category: SignalCategory }[] = [];

  for (const m of matches) {
    let idx = 0;
    while ((idx = lower.indexOf(m.keyword, idx)) !== -1) {
      regions.push({ start: idx, end: idx + m.keyword.length, category: m.category });
      idx += m.keyword.length;
    }
  }

  regions.sort((a, b) => a.start - b.start);

  // Merge overlaps
  const merged: typeof regions = [];
  for (const r of regions) {
    const last = merged[merged.length - 1];
    if (last && r.start <= last.end) {
      last.end = Math.max(last.end, r.end);
    } else {
      merged.push({ ...r });
    }
  }

  const segments: HighlightSegment[] = [];
  let cursor = 0;
  for (const r of merged) {
    if (cursor < r.start) {
      segments.push({ text: text.slice(cursor, r.start), isHighlighted: false });
    }
    segments.push({ text: text.slice(r.start, r.end), isHighlighted: true, category: r.category });
    cursor = r.end;
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), isHighlighted: false });
  }

  return segments;
}

function getRecommendations(riskLevel: RiskLevel, categories: CategoryScore[]): Recommendation[] {
  const recs: Recommendation[] = [];
  const activeCategories = categories.filter(c => c.matchCount > 0 && c.category !== 'positive');

  if (riskLevel === 'Critical') {
    recs.push({
      title: 'Immediate Support Needed',
      description: 'This post contains critical warning signs. If you or someone you know is in crisis, please reach out to a crisis helpline immediately.',
      urgency: 'urgent',
      resource: 'Crisis Text Line: Text HOME to 741741',
    });
  }

  for (const cat of activeCategories) {
    switch (cat.category) {
      case 'self-harm':
        recs.push({
          title: 'Self-Harm Prevention Resources',
          description: 'Detected potential self-harm signals. Professional support is available 24/7.',
          urgency: 'urgent',
          resource: 'National Suicide Prevention Lifeline: 988',
        });
        break;
      case 'depression':
        recs.push({
          title: 'Depression Support',
          description: 'Signs of depressive thoughts detected. Consider speaking with a mental health professional.',
          urgency: cat.score > 30 ? 'warning' : 'info',
          resource: 'SAMHSA Helpline: 1-800-662-4357',
        });
        break;
      case 'anxiety':
        recs.push({
          title: 'Anxiety Management',
          description: 'Anxiety indicators found. Breathing exercises and grounding techniques may help.',
          urgency: cat.score > 30 ? 'warning' : 'info',
        });
        break;
      case 'bullying':
        recs.push({
          title: 'Anti-Bullying Support',
          description: 'Bullying indicators detected. No one deserves to be bullied — help is available.',
          urgency: 'warning',
          resource: 'StopBullying.gov',
        });
        break;
      case 'isolation':
        recs.push({
          title: 'Social Connection Resources',
          description: 'Signs of social isolation detected. Building connections is important for well-being.',
          urgency: 'info',
        });
        break;
    }
  }

  if (recs.length === 0) {
    recs.push({
      title: 'No Concerning Signals Detected',
      description: 'This text appears to be within normal emotional range. Continue to be aware and supportive.',
      urgency: 'info',
    });
  }

  return recs;
}

export function analyzePost(text: string): AnalysisResult {
  const sentiment = computeSentiment(text);
  const signals = findSignals(text);
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  // Category scores
  const categoryMap = new Map<SignalCategory, { keywords: Set<string>; totalWeight: number }>();
  for (const s of signals) {
    if (!categoryMap.has(s.category)) {
      categoryMap.set(s.category, { keywords: new Set(), totalWeight: 0 });
    }
    const entry = categoryMap.get(s.category)!;
    entry.keywords.add(s.keyword);
    entry.totalWeight += Math.abs(s.weight);
  }

  const categories: CategoryScore[] = (Object.keys(SIGNAL_DICTIONARY) as SignalCategory[]).map(cat => {
    const config = SIGNAL_DICTIONARY[cat];
    const entry = categoryMap.get(cat);
    const matchCount = entry ? entry.keywords.size : 0;
    const rawScore = entry ? entry.totalWeight * matchCount * 5 : 0;
    return {
      category: cat,
      score: Math.min(100, rawScore),
      matchCount,
      keywords: entry ? Array.from(entry.keywords) : [],
      label: config.label,
      description: config.description,
    };
  });

  // Risk score
  let riskScore = 0;
  for (const c of categories) {
    if (c.category === 'positive') {
      riskScore -= c.score * 0.3;
    } else {
      riskScore += c.score;
    }
  }
  riskScore += sentiment.negative * 30;
  riskScore -= sentiment.positive * 15;
  riskScore = Math.max(0, Math.min(100, riskScore));

  let riskLevel: RiskLevel = 'Low';
  if (riskScore >= 70) riskLevel = 'Critical';
  else if (riskScore >= 45) riskLevel = 'High';
  else if (riskScore >= 20) riskLevel = 'Moderate';

  const highlights = buildHighlights(text, signals.filter(s => s.category !== 'positive'));
  const recommendations = getRecommendations(riskLevel, categories);

  return {
    riskLevel,
    riskScore: Math.round(riskScore),
    overallSentiment: sentiment,
    categories,
    totalSignals: signals.filter(s => s.category !== 'positive').length,
    wordCount,
    recommendations,
    highlightedText: highlights,
  };
}

export const CATEGORY_COLORS: Record<SignalCategory, string> = {
  depression: 'signal-depression',
  anxiety: 'signal-anxiety',
  'self-harm': 'signal-self-harm',
  bullying: 'signal-bullying',
  isolation: 'signal-isolation',
  positive: 'signal-positive',
};

export const CATEGORY_ICONS: Record<SignalCategory, string> = {
  depression: '🌧️',
  anxiety: '⚡',
  'self-harm': '🚨',
  bullying: '🛡️',
  isolation: '🏝️',
  positive: '☀️',
};
