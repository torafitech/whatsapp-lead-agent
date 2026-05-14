import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT } from '../prompts/systemPrompt';
import { Message } from '../types/session';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function getAIResponse(history: Message[]): Promise<string> {
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 500,
    system: SYSTEM_PROMPT,
    messages: history.map(m => ({
      role: m.role,
      content: m.content,
    })),
  });

  const block = response.content[0];
  if (block.type !== 'text') throw new Error('Unexpected response type');
  return block.text;
}
