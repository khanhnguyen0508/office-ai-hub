import { NextRequest, NextResponse } from 'next/server';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

// Luu y: day la in-memory limiter — hieu qua tren 1 instance. Tren serverless
// (nhieu lambda instances) no van chan duoc spam don gian nhung khong chinh
// xac tuyet doi; neu can chinh xac hay dung Upstash Redis/Vercel KV.
const store = new Map<string, RateLimitRecord>();

const CLEANUP_INTERVAL = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;
  store.forEach((record, key) => {
    if (now > record.resetTime) store.delete(key);
  });
}

export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) return forwardedFor.split(',')[0].trim();
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown-client';
}

/**
 * Rate limit don gian theo IP + bucket.
 * Tra ve NextResponse 429 neu vuot nguong, nguoc lai tra ve null.
 */
export function rateLimit(
  request: NextRequest,
  bucket: string,
  maxRequests: number,
  windowMs: number
): NextResponse | null {
  cleanup();

  const key = `${bucket}:${getClientIp(request)}`;
  const now = Date.now();
  const record = store.get(key);

  if (!record || now > record.resetTime) {
    store.set(key, { count: 1, resetTime: now + windowMs });
    return null;
  }

  record.count += 1;
  if (record.count > maxRequests) {
    const retryAfter = Math.max(1, Math.ceil((record.resetTime - now) / 1000));
    return NextResponse.json(
      { error: 'Too many requests' },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfter) },
      }
    );
  }

  return null;
}
