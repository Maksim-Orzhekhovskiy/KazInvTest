import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function askChatGPT(prompt: string): Promise<string> {
  const res = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }]
  });

  const text = res.choices?.[0]?.message?.content ?? '';
  return text;
}
