'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, Locale } from '@/i18n/routing';
import { getLocalizedUseCases } from '@/data/getLocalizedData';
import {
  AnalyticsMap,
  CommunitySubmission,
  getAnalytics,
  getSubmissions,
  updateSubmissionStatus,
} from '@/lib/storage/analyticsStore';
import {
  BarChart3,
  CheckCircle2,
  XCircle,
  Copy,
  Download,
  FileCheck2,
  Layers,
  Search,
  ExternalLink,
} from 'lucide-react';

import { notFound } from 'next/navigation';

export default function AdminDashboardPage() {
  notFound();
  const locale = useLocale();
  const t = useTranslations('Admin');
  const useCases = useMemo(() => getLocalizedUseCases(locale as Locale), [locale]);

  const [analytics, setAnalytics] = useState<AnalyticsMap>({});
  const [submissions, setSubmissions] = useState<CommunitySubmission[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setAnalytics(getAnalytics());
    setSubmissions(getSubmissions());
  }, []);

  const totals = useMemo(() => {
    return Object.values(analytics).reduce(
      (acc, item) => ({
        copies: acc.copies + item.copies,
        exports: acc.exports + item.exports,
      }),
      { copies: 0, exports: 0 }
    );
  }, [analytics]);

  const pendingCount = useMemo(
    () => submissions.filter((s) => s.status === 'pending').length,
    [submissions]
  );

  const rankedUseCases = useMemo(() => {
    return [...useCases]
      .map((uc) => {
        const stats = analytics[uc.id] ?? { views: 0, copies: 0, exports: 0 };
        return { ...uc, stats, score: stats.copies + stats.exports };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [useCases, analytics]);

  const filteredUseCases = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return useCases;
    return useCases.filter(
      (uc) =>
        uc.title.toLowerCase().includes(q) ||
        uc.categoryId.toLowerCase().includes(q) ||
        uc.targetTool.toLowerCase().includes(q)
    );
  }, [useCases, search]);

  const handleModeration = (id: string, status: 'approved' | 'rejected') => {
    updateSubmissionStatus(id, status);
    setSubmissions(getSubmissions());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <BarChart3 className="w-7 h-7 text-emerald-500" />
          {t('title')}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('subtitle')}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">
            <span>{t('totalUseCases')}</span>
            <Layers className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {useCases.length}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">
            <span>{t('totalCopies')}</span>
            <Copy className="w-4 h-4 text-cyan-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {totals.copies}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">
            <span>{t('totalExports')}</span>
            <Download className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {totals.exports}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">
            <span>{t('pendingSubmissions')}</span>
            <FileCheck2 className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {pendingCount}
          </p>
        </div>
      </div>

      {/* Community Submissions */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {t('submissionsTitle')}
        </h2>
        <div className="space-y-3">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-slate-900 dark:text-white">
                    {sub.title}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-medium">
                    {sub.aiTool}
                  </span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                      sub.status === 'approved'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : sub.status === 'rejected'
                          ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {sub.author} • {sub.promptTemplate}
                </p>
              </div>

              {sub.status === 'pending' && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleModeration(sub.id, 'approved')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('approve')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeration(sub.id, 'rejected')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500 hover:bg-rose-600 text-white transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" /> {t('reject')}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Top Used + Use Case Manager */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t('topUseCases')}</h2>
          <div className="space-y-2.5">
            {rankedUseCases.map((uc, idx) => (
              <div
                key={uc.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                    #{idx + 1} {uc.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {uc.stats.copies} copies • {uc.stats.exports} exports
                  </p>
                </div>
                <Link
                  href={`/solutions/${uc.slug}`}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-500"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t('manageUseCases')}
            </h2>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="pl-9 pr-3 py-1.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {filteredUseCases.map((uc) => (
              <div key={uc.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                    {uc.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {uc.categoryId} • {uc.targetTool}
                  </p>
                </div>
                <Link
                  href={`/solutions/${uc.slug}`}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
                >
                  {t('view')}
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
