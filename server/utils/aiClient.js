import OpenAI from 'openai';
import askGemini from './gemini.js';

let openaiClient = null;
if (process.env.OPENAI_API_KEY) {
  openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

/**
 * askAI - unified AI caller. Prefers Gemini (if GEMINI_API_KEY set), falls back to OpenAI.
 * Returns a single text string (raw AI output).
 */
export default async function askAI(prompt, options = {}) {
  const model = options.model || null;

  if (process.env.GEMINI_API_KEY) {
    // Use Gemini helper; pass model if provided
    return await askGemini(prompt, model || 'gemini-2.5-flash');
  }

  if (openaiClient) {
    // Use OpenAI SDK fallback (chat completion)
    const resp = await openaiClient.chat.completions.create({
      model: model || 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: options.temperature ?? 0.7,
    });
    return resp.choices?.[0]?.message?.content ?? JSON.stringify(resp);
  }

  throw new Error('No AI provider configured. Set GEMINI_API_KEY or OPENAI_API_KEY.');
}
