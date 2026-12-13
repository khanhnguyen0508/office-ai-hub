'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter, Link } from '@/i18n/routing';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import {
  BarChart3,
  CheckCircle2,
  XCircle,
  Trash2,
  Plus,
  Users,
  FileCheck2,
  Layers,
  Shield,
  ShieldAlert,
  RefreshCw,
} from 'lucide-react';

type TabKey = 'analytics' | 'submissions' | 'use-cases' | 'users';

interface AnalyticsEventRow {
  id: string;
  event_type: string;
  use_case_id: string | null;
  created_at: string;
}

interface SubmissionRow {
  id: string;
  title: string;
  category_slug: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

interface UseCaseRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: string;
  created_at: string;
}

interface UserProfileRow {
  id: string;
  email: string;
  full_name: string | null;
  role: 'user' | 'admin';
  created_at: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authStatus, setAuthStatus] = useState<'checking' | 'authorized' | 'forbidden'>('checking');
  const [activeTab, setActiveTab] = useState<TabKey>('analytics');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [events, setEvents] = useState<AnalyticsEventRow[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRow[]>([]);
  const [useCases, setUseCases] = useState<UseCaseRow[]>([]);
  const [users, setUsers] = useState<UserProfileRow[]>([]);

  // Form state for creating a new Use Case
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDifficulty, setNewDifficulty] = useState('beginner');

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [evRes, subRes, ucRes, usrRes] = await Promise.all([
        fetch('/api/analytics'),
        fetch('/api/submissions'),
        fetch('/api/use-cases'),
        fetch('/api/admin/users'),
      ]);

      if (evRes.ok) setEvents((await evRes.json()).data ?? []);
      if (subRes.ok) setSubmissions((await subRes.json()).data ?? []);
      if (ucRes.ok) setUseCases((await ucRes.json()).data ?? []);
      if (usrRes.ok) setUsers((await usrRes.json()).data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải dữ liệu');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const checkAccessAndLoad = async () => {
      if (!isSupabaseConfigured()) {
        setAuthStatus('forbidden');
        return;
      }

      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace('/login?next=/admin');
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (profile?.role !== 'admin') {
        setAuthStatus('forbidden');
        return;
      }

      setAuthStatus('authorized');
      fetchAllData();
    };

    checkAccessAndLoad();
  }, [fetchAllData, router]);

  const handleSubmissionStatus = async (
    id: string,
    status: 'approved' | 'rejected'
  ) => {
    const res = await fetch(`/api/submissions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setSubmissions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status } : s))
      );
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    const res = await fetch(`/api/submissions/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setSubmissions((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleCreateUseCase = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/use-cases', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle,
        slug: newSlug,
        description: newDesc,
        difficulty: newDifficulty,
      }),
    });
    if (res.ok) {
      const { data } = await res.json();
      setUseCases((prev) => [data, ...prev]);
      setNewTitle('');
      setNewSlug('');
      setNewDesc('');
    }
  };

  const handleDeleteUseCase = async (id: string) => {
    const res = await fetch(`/api/use-cases/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setUseCases((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleToggleUserRole = async (
    userId: string,
    currentRole: 'user' | 'admin'
  ) => {
    const nextRole = currentRole === 'admin' ? 'user' : 'admin';
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, role: nextRole }),
    });
    if (res.ok) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: nextRole } : u))
      );
    }
  };

  const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: 'analytics', label: 'Tổng quan Analytics', icon: BarChart3 },
    { key: 'submissions', label: `Submissions (${submissions.length})`, icon: FileCheck2 },
    { key: 'use-cases', label: `Use Cases (${useCases.length})`, icon: Layers },
    { key: 'users', label: `Users (${users.length})`, icon: Users },
  ];

  if (authStatus === 'checking') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-slate-500 dark:text-slate-400">
        Đang kiểm tra quyền truy cập...
      </div>
    );
  }

  if (authStatus === 'forbidden') {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 mb-4">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          Không có quyền truy cập (403)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          Trang này chỉ dành cho tài khoản quản trị viên (Admin).
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
        >
          Quay về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-7 h-7 text-emerald-500" />
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Quản trị hệ thống OfficeAI Hub kết nối trực tiếp Supabase
          </p>
        </div>
        <button
          type="button"
          onClick={fetchAllData}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Làm mới
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Tổng sự kiện Analytics</p>
              <p className="text-2xl font-bold mt-1">{events.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Use Cases trong DB</p>
              <p className="text-2xl font-bold mt-1">{useCases.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Submissions chờ duyệt</p>
              <p className="text-2xl font-bold mt-1 text-amber-500">
                {submissions.filter((s) => s.status === 'pending').length}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Tổng người dùng</p>
              <p className="text-2xl font-bold mt-1 text-emerald-500">{users.length}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <h2 className="font-semibold mb-4">Sự kiện gần đây</h2>
            {events.length === 0 ? (
              <p className="text-sm text-slate-500">Chưa có sự kiện nào được ghi nhận.</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {events.slice(0, 30).map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between text-sm py-2 border-b border-slate-100 dark:border-slate-800 last:border-0"
                  >
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                      {ev.event_type}
                    </span>
                    <span className="text-slate-500 truncate max-w-xs">
                      {ev.use_case_id || '-'}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(ev.created_at).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Submissions */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          {submissions.length === 0 ? (
            <p className="text-sm text-slate-500">Chưa có submission nào.</p>
          ) : (
            submissions.map((sub) => (
              <div
                key={sub.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {sub.title}
                    </h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        sub.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-700'
                          : sub.status === 'rejected'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">{sub.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSubmissionStatus(sub.id, 'approved')}
                    className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                    title="Duyệt"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSubmissionStatus(sub.id, 'rejected')}
                    className="p-2 rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100"
                    title="Từ chối"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSubmission(sub.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                    title="Xóa"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Use Cases CRUD */}
      {activeTab === 'use-cases' && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateUseCase}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
          >
            <h2 className="font-semibold flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-500" />
              Thêm Use Case mới
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Tiêu đề"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Slug (vd: viet-email-nhanh)"
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                required
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
              />
              <select
                value={newDifficulty}
                onChange={(e) => setNewDifficulty(e.target.value)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <textarea
              placeholder="Mô tả ngắn..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              required
              rows={2}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium"
            >
              Tạo Use Case
            </button>
          </form>

          <div className="space-y-3">
            {useCases.map((uc) => (
              <div
                key={uc.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold">{uc.title}</h3>
                  <p className="text-xs text-slate-400 font-mono">{uc.slug}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteUseCase(uc.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                  title="Xóa"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Users Management */}
      {activeTab === 'users' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Họ tên</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3 text-slate-500">{u.full_name || '-'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        u.role === 'admin'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleToggleUserRole(u.id, u.role)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium"
                    >
                      {u.role === 'admin' ? 'Hạ xuống User' : 'Nâng lên Admin'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
