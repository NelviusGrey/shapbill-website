const { callStructured, parseJsonBody } = require('../_hf');
const { documentDraftSchema } = require('../_schema');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  try {
    const body = await parseJsonBody(req);
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const type = body.type === 'receipt' ? 'receipt' : 'invoice';

    if (!prompt) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }

    const defaults = {
      currencyCode: body.defaults?.currencyCode || 'NGN',
      defaultTaxRate: typeof body.defaults?.defaultTaxRate === 'number' ? body.defaults.defaultTaxRate : 0,
      paymentMethod: body.defaults?.paymentMethod || 'Bank Transfer',
      bankDetails: body.defaults?.bankDetails || '',
    };

    const isoToday = new Date().toISOString().slice(0, 10);
    const draft = await callStructured({
      model: process.env.HF_STRUCTURED_MODEL || 'Qwen/Qwen3-32B',
      messages: [
        {
          role: 'system',
          content:
            `You are ShapBill AI. Convert the user prompt into a clean ${type} draft. Use the provided defaults when the user does not specify a value. Return only schema-compliant JSON. Use ISO dates. Leave unknown strings empty. For missing amounts use 0. For missing quantities use 1.`,
        },
        {
          role: 'user',
          content:
            `Document type: ${type}\nDefaults: ${JSON.stringify(defaults)}\nToday: ${isoToday}\nPrompt: ${prompt}`,
        },
      ],
      schemaName: 'ShapBillDocumentDraft',
      schema: documentDraftSchema,
      temperature: 0.2,
      maxTokens: 900,
    });

    res.status(200).json({
      draft: {
        ...draft,
        type,
        currencyCode: draft.currencyCode || defaults.currencyCode,
        paymentMethod: draft.paymentMethod || defaults.paymentMethod,
        bankDetails: draft.bankDetails || defaults.bankDetails,
        issueDate: draft.issueDate || isoToday,
        dueDate: draft.dueDate || isoToday,
      },
      missingFields: Array.isArray(draft.missingFields) ? draft.missingFields : [],
      provider: 'huggingface',
      mode: 'live',
    });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Unable to parse the document prompt right now.' });
  }
};
