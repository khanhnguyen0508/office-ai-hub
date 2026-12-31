'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Award, Flame, Sparkles, Zap } from 'lucide-react';
import { getAnalytics } from '@/lib/storage/analyticsStore';

const STREAK_KEY = 'office-ai-hub-streak-v1';

interface StreakState {
  count: number;
  lastDate: string;
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function computeAndPersistStreak(): StreakState {
  if (typeof window === 'undefined') return { count: 0, lastDate: '' };
  const today = getTodayIso();
  const yesterday = getYesterdayIso();

  try {
    const raw = localStorage.getItem(STREAK_KEY);
    const prev: StreakState | null = raw ? JSON.parse(raw) : null;
    if (!prev || !prev.lastDate) {
      const next = { count: 1, lastDate: today };
      localStorage.setItem(STREAK_KEY, JSON.stringify(next));
      return next;
    }
    if (prev.lastDate === today) return prev;
    const next: StreakState = {
      count: prev.lastDate === yesterday ? prev.count + 1 : 1,
      lastDate: today,
    };
    localStorage.setItem(STREAK_KEY, JSON.stringify(next));
    return next;
  } catch {
    return { count: 1, lastDate: today };
  }
}

export function AiStreakCard() {
  const t = useTranslations('Library');
  const [streak, setStreak] = useState(0);
  const [totalActions, setTotalActions] = useState(0);

  useEffect(() => {
    const s = computeAndPersistStreak();
    setStreak(s.count);

    const analytics = getAnalytics();
    const sum = Object.values(analytics).reduce(
      (acc, row) => acc + (row.copies ?? 0) + (row.exports ?? 0),
      0
    );
    setTotalActions(sum);
  }, []);

  const badgeKey =
    totalActions >= 20
      ? 'badgeMaster'
      : totalActions >= 5
        ? 'badgeHunter'
        : 'badgeStarter';

  return (
    <div className="bg-gradient-to-r from-emerald-50/70 via-white to-amber-50/70 dark:from-slate-800/90 dark:via-slate-800/80 dark:to-slate-800/90 rounded-2xl border border-emerald-200/80 dark:border-slate-700/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
          <Flame className="w-6 h-6 fill-amber-500 dark:fill-amber-400" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {t('streakTitle')}
          </p>
          <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {t('streakDays', { count: streak })}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          {t('totalActions', { count: totalActions })}
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 text-xs font-bold text-amber-800 dark:text-amber-300">
          {totalActions >= 20 ? (
            <Award className="w-3.5 h-3.5" />
          ) : (
            <Sparkles className="w-3.5 h-3.5" />
          )}
          {t(badgeKey)}
        </div>
      </div>
    </div>
  );
}
