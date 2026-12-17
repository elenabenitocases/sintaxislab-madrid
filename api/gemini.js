// Vercel Serverless Function · Proxy seguro para Gemini API
// Permite que el alumnado en EducaMadrid Moodle use la IA sin exponer ni pedir ninguna clave API.
// Configura la variable de entorno GEMINI_API_KEY en el panel de Vercel.

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (req.method === 'GET') {
    return res.status(200).json({ configured: Boolean(apiKey) });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  if (!apiKey) {
    return res.status(503).json({
      error: 'Falta configurar GEMINI_API_KEY en las variables de entorno del servidor.'
    });
  }

  try {
    const {
      model = 'gemini-2.5-flash',
      systemPrompt = '',
      userPrompt = '',
      jsonMode = false,
      attachments = []
    } = req.body || {};

    if (!userPrompt || typeof userPrompt !== 'string') {
      return res.status(400).json({ error: 'Falta el parámetro userPrompt.' });
    }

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
      return res.status(geminiRes.status).json({
        error: data?.error?.message || 'Error consultando Gemini API.'
      });
    }

    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    return res.status(200).json({ text });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Error interno en el proxy Gemini.' });
  }
}
