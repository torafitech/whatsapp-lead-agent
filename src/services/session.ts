import { Redis } from '@upstash/redis';
import { SessionData } from '../types/session';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const TTL_SECONDS = 60 * 60 * 24; // 24 hours

export async function getSession(phone: string): Promise<SessionData | null> {
  return await redis.get<SessionData>(`session:${phone}`);
}

export async function saveSession(phone: string, data: SessionData): Promise<void> {
  await redis.set(`session:${phone}`, data, { ex: TTL_SECONDS });
}

export async function clearSession(phone: string): Promise<void> {
  await redis.del(`session:${phone}`);
}
