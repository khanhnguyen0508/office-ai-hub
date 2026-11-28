import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// In-Memory Sliding Window Rate Limiter
interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();

// Clean up expired entries every 5 minutes to prevent memory leak
const CLEANUP_INTERVAL = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanupExpiredRecords() {
  const now = Date.now();
  if (now - lastCleanup > CLEANUP_INTERVAL) {
    lastCleanup = now;
    rateLimitMap.forEach((record, ip) => {
      if (now > record.resetTime) {
        rateLimitMap.delete(ip);
      }
    });
  }
}

// Configuration: 60 requests per 60 seconds per IP
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 60; // 60 requests/minute

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return 'unknown-client';
}

function render429Html(): string {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>429 - Thao tác quá nhanh | OfficeAI Hub</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #f8fafc;
      color: #0f172a;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 1.5rem;
    }
    .card {
      background: #ffffff;
      max-width: 480px;
      width: 100%;
      border-radius: 1.5rem;
      padding: 2.5rem 2rem;
      text-align: center;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01);
      border: 1px solid #e2e8f0;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.35rem 0.85rem;
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 1.25rem;
    }
    .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    h1 {
      font-size: 1.5rem;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 0.75rem;
    }
    p {
      font-size: 0.875rem;
      color: #64748b;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }
    .timer-box {
      background: #f1f5f9;
      border-radius: 1rem;
      padding: 1rem;
      margin-bottom: 1.5rem;
      border: 1px dashed #cbd5e1;
    }
    .timer-text {
      font-size: 0.75rem;
      color: #64748b;
      margin-bottom: 0.25rem;
    }
    .timer-count {
      font-size: 1.75rem;
      font-weight: 800;
      color: #059669;
      font-family: monospace;
    }
    .btn {
      display: inline-block;
      width: 100%;
      padding: 0.875rem 1.5rem;
      background: #10b981;
      color: #ffffff;
      font-weight: 600;
      font-size: 0.875rem;
      border-radius: 0.75rem;
      text-decoration: none;
      cursor: pointer;
      border: none;
      transition: background 0.2s;
    }
    .btn:hover {
      background: #059669;
    }
    .footer {
      margin-top: 1.5rem;
      font-size: 0.75rem;
      color: #94a3b8;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">Lớp Bảo Vệ Chống Spam</div>
    <div class="icon">🛡️</div>
    <h1>Thao tác quá nhanh!</h1>
    <p>
      Hệ thống phát hiện thiết bị của bạn đang gửi yêu cầu liên tục vượt ngưỡng an toàn. Để bảo vệ máy chủ khỏi nguy cơ quá tải và spam bot, trang tạm dừng yêu cầu của bạn trong giây lát.
    </p>

    <div class="timer-box">
      <div class="timer-text">Tự động mở khóa sau:</div>
      <div id="countdown" class="timer-count">60s</div>
    </div>

    <button id="retryBtn" class="btn" onclick="location.reload()" disabled style="opacity: 0.6; cursor: not-allowed;">
      Đang đếm ngược...
    </button>

    <div class="footer">
      Mã lỗi bảo mật: HTTP 429 Too Many Requests &bull; OfficeAI Hub
    </div>
  </div>

  <script>
    let secondsLeft = 60;
    const countdownEl = document.getElementById('countdown');
    const retryBtn = document.getElementById('retryBtn');

    const timer = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0) {
        countdownEl.textContent = secondsLeft + 's';
      } else {
        clearInterval(timer);
        countdownEl.textContent = 'Sẵn sàng!';
        retryBtn.disabled = false;
        retryBtn.style.opacity = '1';
        retryBtn.style.cursor = 'pointer';
        retryBtn.textContent = 'Tải lại trang ngay';
      }
    }, 1000);
  </script>
</body>
</html>`;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets and internal Next.js requests to save resources
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  cleanupExpiredRecords();

  const ip = getClientIp(request);
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    // New window for this IP
    rateLimitMap.set(ip, {
      count: 1,
      resetTime: now + WINDOW_MS,
    });

    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Limit', String(MAX_REQUESTS));
    response.headers.set('X-RateLimit-Remaining', String(MAX_REQUESTS - 1));
    return response;
  }

  // Increment request count within the current window
  record.count += 1;

  if (record.count > MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((record.resetTime - now) / 1000));

    return new NextResponse(render429Html(), {
      status: 429,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Retry-After': String(retryAfterSeconds),
        'X-RateLimit-Limit': String(MAX_REQUESTS),
        'X-RateLimit-Remaining': '0',
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', String(MAX_REQUESTS));
  response.headers.set('X-RateLimit-Remaining', String(MAX_REQUESTS - record.count));
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
