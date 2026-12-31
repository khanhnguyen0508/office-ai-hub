const ANALYTICS_KEY = 'office-ai-hub-analytics-v1';
const SUBMISSIONS_KEY = 'office-ai-hub-submissions-v1';
const RECENTLY_USED_KEY = 'office-ai-hub-recent-v1';
const MAX_RECENT = 10;

export interface UseCaseStats {
  views: number;
  copies: number;
  exports: number;
}

export type AnalyticsMap = Record<string, UseCaseStats>;

export interface CommunitySubmission {
  id: string;
  title: string;
  category: string;
  aiTool: string;
  promptTemplate: string;
  author: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

const DEFAULT_SUBMISSIONS: CommunitySubmission[] = [
  {
    id: 'sub-1',
    title: 'Tóm tắt biên bản họp Zoom thành Action Items',
    category: 'admin',
    aiTool: 'ChatGPT',
    promptTemplate: 'Hãy tóm tắt nội dung cuộc họp sau thành các đầu việc (Action Items) kèm người phụ trách và deadline:\n{{noi_dung_hop}}',
    author: 'Minh Anh (HR)',
    status: 'pending',
    createdAt: '2026-12-08T09:30:00Z',
  },
  {
    id: 'sub-2',
    title: 'Viết email nhắc thanh toán công nợ lịch sự',
    category: 'finance',
    aiTool: 'Claude',
    promptTemplate: 'Viết email nhắc thanh toán hóa đơn {{so_hoa_don}} đã quá hạn {{so_ngay}} ngày với giọng điệu chuyên nghiệp, giữ quan hệ tốt.',
    author: 'Tuấn Kiệt (Kế toán)',
    status: 'pending',
    createdAt: '2026-12-09T14:15:00Z',
  },
];

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getAnalytics(): AnalyticsMap {
  return readJson<AnalyticsMap>(ANALYTICS_KEY, {});
}

const EVENT_TYPE_MAP = {
  views: 'view',
  copies: 'copy',
  exports: 'export',
} as const;

// Fire-and-forget: gui event len server (API tu gan user_id neu da login).
// That bai im lang — khong anh huong UX.
function trackRemoteEvent(useCaseId: string, event: keyof typeof EVENT_TYPE_MAP) {
  if (typeof window === 'undefined') return;
  try {
    void fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event_type: EVENT_TYPE_MAP[event],
        use_case_id: useCaseId,
        metadata: { source: 'web' },
      }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // ignore
  }
}

export function getRecentlyUsed(): string[] {
  const list = readJson<string[]>(RECENTLY_USED_KEY, []);
  return Array.isArray(list) ? list.filter((id) => typeof id === 'string') : [];
}

function recordRecentlyUsed(useCaseId: string) {
  if (typeof window === 'undefined' || !useCaseId) return;
  const current = getRecentlyUsed().filter((id) => id !== useCaseId);
  const next = [useCaseId, ...current].slice(0, MAX_RECENT);
  localStorage.setItem(RECENTLY_USED_KEY, JSON.stringify(next));
}

export function trackUseCaseEvent(useCaseId: string, event: 'views' | 'copies' | 'exports') {
  if (typeof window === 'undefined' || !useCaseId) return;
  const map = getAnalytics();
  const current = map[useCaseId] ?? { views: 0, copies: 0, exports: 0 };
  map[useCaseId] = {
    ...current,
    [event]: current[event] + 1,
  };
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(map));
  recordRecentlyUsed(useCaseId);
  trackRemoteEvent(useCaseId, event);
}

export function getSubmissions(): CommunitySubmission[] {
  const existing = readJson<CommunitySubmission[] | null>(SUBMISSIONS_KEY, null);
  if (!existing) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(DEFAULT_SUBMISSIONS));
    }
    return DEFAULT_SUBMISSIONS;
  }
  return existing;
}

export function updateSubmissionStatus(id: string, status: 'approved' | 'rejected') {
  if (typeof window === 'undefined') return;
  const list = getSubmissions().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list));
}
