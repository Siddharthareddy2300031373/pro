const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { analyzePost } = require('./mentalHealthAnalyzer');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '200kb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// POST /analyze { text: string }
app.post('/analyze', (req, res) => {
  const { text } = req.body || {};
  if (typeof text !== 'string') return res.status(400).json({ error: 'Missing text string in request body' });

  try {
    const result = analyzePost(text);
    return res.json({ ok: true, result });
  } catch (err) {
    console.error('analyze error', err);
    return res.status(500).json({ error: 'Analysis failed' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend server listening on http://localhost:${PORT}`));
