import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function generateMemeCaptions(params: {
  memeFormat: string;
  topic: string;
  tone: string;
  platform: string;
}) {
  const { memeFormat, topic, tone, platform } = params;

  const prompt = `You are a viral content creator specializing in memes. Generate 10 viral meme caption options.

**Meme Format/Template:** ${memeFormat}
**Topic/Niche:** ${topic}
**Tone:** ${tone}
**Target Platform:** ${platform}

For each caption, provide:
1. The full caption text
2. Caption positioning (TOP / BOTTOM / BOTH)
3. Text style suggestion (ALL CAPS, Title Case, lowercase, etc.)
4. Engagement prediction score (1-10)
5. Format-specific sizing advice
6. Why it would perform well on ${platform}

Format your response using markdown tables and headings.`;

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      {
        role: 'system',
        content: 'You are a viral content creator and meme expert with deep knowledge of internet culture and social media trends.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.9,
    max_tokens: 2000,
  });

  return response.choices[0].message.content || 'No response generated.';
}
