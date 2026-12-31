'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Dices, Search, X } from 'lucide-react';
import {
  TrendingPromptCard,
  TrendingPromptItem,
} from '@/components/trending/TrendingPromptCard';

export function TrendingFeed({ items }: { items: TrendingPromptItem[] }) {
  const t = useTranslations('Trending');
  const [query, setQuery] = useState('');
  const [selectedTool, setSelectedTool] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [randomId, setRandomId] = useState<string | null>(null);

  const tools = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.target_tool) set.add(item.target_tool);
    });
    return Array.from(set).sort();
  }, [items]);

  const popularTags = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => {
      (item.tags ?? []).forEach((tag) => {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedTool !== 'all' && item.target_tool !== selectedTool) return false;
      if (selectedTag && !(item.tags ?? []).includes(selectedTag)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q) ||
        item.prompt_text.toLowerCase().includes(q) ||
        (item.tags ?? []).some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [items, query, selectedTool, selectedTag]);

  const handleRandomPick = () => {
    if (filtered.length === 0) return;
    const pool =
      filtered.length > 1 ? filtered.filter((i) => i.id !== randomId) : filtered;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setRandomId(picked.id);
    const el = document.getElementById(`trend-card-${picked.id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 dark:bg-slate-900/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={selectedTool}
            onChange={(e) => setSelectedTool(e.target.value)}
            className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900/70 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          >
            <option value="all">{t('allTools')}</option>
            {tools.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleRandomPick}
            disabled={filtered.length === 0}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 disabled:opacity-50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-medium transition-all shrink-0"
          >
            <Dices className="w-4 h-4" />
            {t('randomPick')}
          </button>
        </div>

        {popularTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {popularTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    active
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-500'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 text-sm text-slate-600 dark:text-slate-300">
          {t('noMatch')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div key={item.id} id={`trend-card-${item.id}`}>
              <TrendingPromptCard item={item} highlighted={randomId === item.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
