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

/**
 * Nilai secret untuk header bypass test.
 * Hanya aktif di luar production — di production tidak ada bypass.
 */
const TEST_BYPASS_SECRET =
    process.env.NODE_ENV !== 'production'
        ? (process.env.TEST_BYPASS_SECRET ?? 'playwright-local-dev')
        : null;

/**
 * Cek apakah request membawa header bypass khusus test.
 * @param bypassHeader - Nilai header 'x-test-bypass' dari request
 */
export function isTestBypass(bypassHeader: string | null): boolean {
    if (!TEST_BYPASS_SECRET) return false;
    return bypassHeader === TEST_BYPASS_SECRET;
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
