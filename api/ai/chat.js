const { callChat, parseJsonBody } = require('../_hf');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  try {
    const body = await parseJsonBody(req);
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    if (!prompt) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }

    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    const messages = [
      {
        role: 'system',
        content:
          'You are ShapBill AI, a concise assistant for invoices and receipts. Help with billing notes, payment reminders, layout choices, summaries, and product guidance. Keep replies direct and practical for mobile users.',
      },
      ...history.filter((item) => item && typeof item.role === 'string' && typeof item.content === 'string'),
      { role: 'user', content: prompt },
    ];

    const message = await callChat({
      model: process.env.HF_CHAT_MODEL || 'meta-llama/Llama-3.1-8B-Instruct:fastest',
      messages,
      temperature: 0.4,
      maxTokens: 420,
    });

    res.status(200).json({
      mode: 'live',
      provider: 'huggingface',
      message,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Unable to contact Hugging Face right now.' });
  }
};
