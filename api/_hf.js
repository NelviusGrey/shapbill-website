const HF_URL = 'https://router.huggingface.co/v1/chat/completions';

function getToken() {
  const token = process.env.HF_TOKEN;
  if (!token) {
    throw new Error('HF_TOKEN is missing. Add it in Vercel before enabling live AI.');
  }
  return token;
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

async function callChat({ model, messages, temperature = 0.4, maxTokens = 500 }) {
  const response = await fetch(HF_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
    }),
  });

  if (!response.ok) {
    throw new Error(await describeFailure(response));
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content?.trim() || 'No response message was returned.';
}

async function callStructured({ model, messages, schemaName, schema, temperature = 0.2, maxTokens = 900 }) {
  const response = await fetch(HF_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: schemaName,
          schema,
          strict: true,
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(await describeFailure(response));
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error('Hugging Face returned an empty structured response.');
  }
  return JSON.parse(content);
}

async function describeFailure(response) {
  try {
    const data = await response.json();
    return data?.error?.message || data?.error || `Hugging Face request failed with status ${response.status}.`;
  } catch (_) {
    return `Hugging Face request failed with status ${response.status}.`;
  }
}

module.exports = {
  parseJsonBody,
  callChat,
  callStructured,
};
