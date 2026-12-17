// Netlify Function · Proxy seguro para Gemini API (redirigido desde /api/gemini en netlify.toml)

export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (event.httpMethod === 'GET') {
    return { statusCode: 200, headers, body: JSON.stringify({ configured: Boolean(apiKey) }) };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Método no permitido' }) };
  }

  if (!apiKey) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({ error: 'Falta configurar GEMINI_API_KEY en Netlify.' })
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const {
      model = 'gemini-2.5-flash',
      systemPrompt = '',
      userPrompt = '',
      jsonMode = false,
      attachments = []
    } = body;

    const allowedModels = new Set(['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash']);
    const safeModel = allowedModels.has(model) ? model : 'gemini-2.5-flash';

    const parts = [];
    if (Array.isArray(attachments)) {
      attachments.slice(0, 2).forEach((att) => {
        if (att && att.mimeType && att.data) {
          parts.push({ text: `[Documento de teoría NGLE adjunto por el docente: ${att.title || 'Apuntes'}]` });
          parts.push({ inline_data: { mime_type: att.mimeType, data: att.data } });
        }
      });
    }
    parts.push({ text: userPrompt });

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      safeModel
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: jsonMode ? 0.15 : 0.4,
        ...(jsonMode ? { responseMimeType: 'application/json' } : {})
      }
    };

    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await geminiRes.json();
    if (!geminiRes.ok) {
      return {
        statusCode: geminiRes.status,
        headers,
        body: JSON.stringify({ error: data?.error?.message || 'Error consultando Gemini API.' })
      };
    }

    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    return { statusCode: 200, headers, body: JSON.stringify({ text }) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message || 'Error interno.' }) };
  }
}
