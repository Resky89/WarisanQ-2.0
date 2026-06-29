/**
 * In-memory rate limiter sederhana.
 * Catatan: Karena Vercel menggunakan arsitektur serverless, memori ini 
 * dapat di-reset kapan saja saat instance fungsi mati atau scale up.
 * Untuk rate limiter yang lebih tangguh di production, disarankan menggunakan
 * Redis (misalnya @upstash/ratelimit) atau Vercel Edge Middleware.
 */

const rateLimitMap = new Map<string, number[]>();

export interface RateLimitConfig {
    limit: number;
    windowMs: number;
}

export function checkRateLimit(ip: string, config: RateLimitConfig = { limit: 10, windowMs: 60000 }): boolean {
    const now = Date.now();
    const windowStart = now - config.windowMs;

    let timestamps = rateLimitMap.get(ip) || [];
    // Bersihkan request yang sudah diluar window
    timestamps = timestamps.filter((ts) => ts > windowStart);

    if (timestamps.length >= config.limit) {
        // Rate limit tercapai
        return false;
    }

    timestamps.push(now);
    rateLimitMap.set(ip, timestamps);
    return true;
}
