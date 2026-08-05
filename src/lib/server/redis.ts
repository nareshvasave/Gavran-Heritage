// Redis Caching Manager & Rate Limiting Engine

interface CacheMemoryStore {
  [key: string]: { value: any; expiresAt: number };
}

const memoryStore: CacheMemoryStore = {};

export class RedisCacheManager {
  private static instance: RedisCacheManager;

  public static getInstance(): RedisCacheManager {
    if (!RedisCacheManager.instance) {
      RedisCacheManager.instance = new RedisCacheManager();
    }
    return RedisCacheManager.instance;
  }

  async get<T>(key: string): Promise<T | null> {
    const item = memoryStore[key];
    if (!item) return null;
    if (Date.now() > item.expiresAt) {
      delete memoryStore[key];
      return null;
    }
    return item.value as T;
  }

  async set(key: string, value: any, ttlSeconds: number = 300): Promise<void> {
    memoryStore[key] = {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    };
  }

  async del(key: string): Promise<void> {
    delete memoryStore[key];
  }

  // Rate Limiter: max requests per window
  async checkRateLimit(ip: string, limit: number = 100, windowMs: number = 60000): Promise<{ allowed: boolean; remaining: number }> {
    const key = `ratelimit:${ip}`;
    const record = memoryStore[key];
    const now = Date.now();

    if (!record || now > record.expiresAt) {
      memoryStore[key] = { value: 1, expiresAt: now + windowMs };
      return { allowed: true, remaining: limit - 1 };
    }

    if (record.value >= limit) {
      return { allowed: false, remaining: 0 };
    }

    record.value += 1;
    return { allowed: true, remaining: limit - record.value };
  }
}

export const redisCache = RedisCacheManager.getInstance();
