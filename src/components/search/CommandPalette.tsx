'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, Locale } from '@/i18n/routing';
import { getLocalizedCategories, getLocalizedUseCases } from '@/data/getLocalizedData';
import { getRecentlyUsed } from '@/lib/storage/analyticsStore';
import { Search, X, ArrowRight, Sparkles, Clock } from 'lucide-react';

export const OPEN_COMMAND_PALETTE_EVENT = 'office-ai-hub:open-command-palette';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations('CommandPalette');

  const categories = useMemo(() => getLocalizedCategories(locale as Locale), [locale]);
  const categoryNameBySlug = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c.slug, c.name));
    return map;
  }, [categories]);

  const useCases = useMemo(() => getLocalizedUseCases(locale as Locale), [locale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      if (recentIds.length > 0) {
        const recentSet = new Set(recentIds);
        const recentItems = recentIds
          .map((id) => useCases.find((uc) => uc.id === id))
          .filter((uc): uc is (typeof useCases)[number] => Boolean(uc));
        const others = useCases.filter((uc) => !recentSet.has(uc.id));
        return [...recentItems, ...others].slice(0, 8);
      }
      return useCases.slice(0, 8);
    }
    return useCases
      .filter(
        (uc) =>
          uc.title.toLowerCase().includes(q) ||
          uc.summary.toLowerCase().includes(q) ||
          uc.targetTool.toLowerCase().includes(q) ||
          uc.categorySlug.toLowerCase().includes(q) ||
          (categoryNameBySlug.get(uc.categorySlug) ?? '').toLowerCase().includes(q) ||
          uc.tags.some((tag) => tag.toLowerCase().includes(q))
      )
      .slice(0, 10);
  }, [query, useCases, categoryNameBySlug, recentIds]);

  useEffect(() => {
    if (open) {
      setRecentIds(getRecentlyUsed());
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    };
  }, []);

  const handleSelect = (slug: string) => {
    setOpen(false);
    setQuery('');
    router.push(`/solutions/${slug}`);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      handleSelect(filtered[selectedIndex].slug);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-5 h-5 text-emerald-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={t('placeholder')}
            className="flex-1 bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none text-sm sm:text-base"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t('noResults')}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const isRecent = !query.trim() && recentIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.slug)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {isRecent ? (
                        <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                      <span className="font-semibold text-sm truncate">{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5 pl-6">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {item.targetTool}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
          <span>{t('hintNavigate')}</span>
          <span>ESC</span>
        </div>
      </div>
    </div>
  );
}
