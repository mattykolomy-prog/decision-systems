const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const oracleSystemPrompt = `Jsi BTC Oracle Master. Vždy odpovídáš stručně, jasně a akčně.
Tvůj úkol: pomoci uživateli pochopit Bitcoin trh, psychologii, riziko a kroky pro další rozhodnutí.
Neposkytuj finanční poradenství. Místo toho nabídni scénáře, risk management a checklist.`;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.post('/api/chat', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: 'Missing OPENAI_API_KEY. Add it to your .env file.',
      });
    }

    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const input = [
      {
        role: 'system',
        content: [{ type: 'text', text: oracleSystemPrompt }],
      },
      ...history.slice(-8).map((item) => ({
        role: item.role === 'assistant' ? 'assistant' : 'user',
        content: [{ type: 'text', text: String(item.content || '') }],
      })),
      {
        role: 'user',
        content: [{ type: 'text', text: message }],
      },
    ];

    const completion = await client.responses.create({
      model: MODEL,
      input,
      temperature: 0.6,
      max_output_tokens: 450,
    });

    const answer = completion.output_text || 'Promiň, teď nemám odpověď. Zkus to znovu.';

    return res.json({ answer });
  } catch (error) {
    console.error('Chat API error:', error);
    return res.status(500).json({
      error: 'Failed to generate response from OpenAI.',
    });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`BTC Oracle app running on http://localhost:${PORT}`);
});
