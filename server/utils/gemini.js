import { GoogleGenAI } from '@google/genai';

let client = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    client = new GoogleGenAI({ apiKey });
    console.log('Gemini client initialized.');
  } else {
    console.warn('GEMINI_API_KEY not set; Gemini client not initialized.');
  }
} catch (err) {
  console.warn('Failed to initialize Gemini client:', err.message || err);
}

export default async function askGemini(prompt, model = 'gemini-2.5-flash') {
  if (!client) {
    throw new Error('Gemini client not configured (GEMINI_API_KEY missing or failed to init)');
  }

  const response = await client.models.generateContent({
    model,
    contents: [ { type: 'text', text: String(prompt) } ],
  });

  const extractTextFromCandidate = (candidate) => {
    if (!candidate) return '';
    if (typeof candidate === 'string') return candidate;

    if (typeof candidate.text === 'string' && candidate.text.trim()) {
      return candidate.text;
    }

    const parts = candidate?.content?.parts;
    if (Array.isArray(parts)) {
      return parts
        .map((part) => part?.text || '')
        .join('')
        .trim();
    }

    const content = candidate?.content;
    if (Array.isArray(content)) {
      return content
        .map((part) => part?.text || '')
        .join('')
        .trim();
    }

    return '';
  };

  const candidateText = extractTextFromCandidate(response?.candidates?.[0]);
  if (candidateText) return candidateText;

  if (typeof response?.text === 'string' && response.text.trim()) {
    return response.text;
  }

  if (response?.output?.length) {
    const outputText = extractTextFromCandidate(response.output[0]);
    if (outputText) return outputText;
  }

  return JSON.stringify(response);
}
