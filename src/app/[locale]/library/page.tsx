'use client';

import React, { useState, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, Locale } from '@/i18n/routing';
import { useBookmarks } from '@/lib/storage/bookmarkStore';
import { getLocalizedUseCases } from '@/data/getLocalizedData';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import { AiStreakCard } from '@/components/library/AiStreakCard';
import { copyToClipboard } from '@/lib/utils';
import {
  Bookmark,
  Search,
  Trash2,
  Copy,
  Check,
  Sparkles,
  Download,
} from 'lucide-react';

export default function LibraryPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Library');
  const { bookmarks, isLoaded, toggle } = useBookmarks();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);

  const localizedUseCases = useMemo(() => getLocalizedUseCases(locale), [locale]);

  const savedCases = useMemo(() => {
    return localizedUseCases.filter((item) => bookmarks.includes(item.id));
  }, [localizedUseCases, bookmarks]);

  const filteredSavedCases = useMemo(() => {
    if (!searchQuery.trim()) return savedCases;
    const q = searchQuery.toLowerCase();
    return savedCases.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [savedCases, searchQuery]);

  const handleCopyAllPrompts = async () => {
    if (savedCases.length === 0) return;
    const allPromptsText = savedCases
      .map(
        (c, idx) =>
          `=== [${idx + 1}] ${c.title} (${c.targetTool}) ===\n\n${c.promptTemplate.templateText}\n\n`
      )
      .join('-------------------------------------------\n\n');

    const success = await copyToClipboard(allPromptsText);
    if (success) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2500);
    }
  };

  const handleDownloadFile = (format: 'md' | 'json') => {
    if (savedCases.length === 0) return;
    const content =
      format === 'json'
        ? JSON.stringify(
            savedCases.map((c) => ({
              id: c.id,
              title: c.title,
              tool: c.targetTool,
              category: c.categorySlug,
              tags: c.tags,
              prompt: c.promptTemplate.templateText,
            })),
            null,
            2
          )
        : savedCases
            .map(
              (c, idx) =>
                `## ${idx + 1}. ${c.title}\n\n- **Tool:** ${c.targetTool}\n- **Tags:** ${c.tags.join(', ')}\n\n\`\`\`text\n${c.promptTemplate.templateText}\n\`\`\`\n`
            )
            .join('\n---\n\n');

    const mime =
      format === 'json'
        ? 'application/json;charset=utf-8'
        : 'text/markdown;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `office-ai-hub-prompts.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAll = () => {
    if (confirm(t('clearConfirm'))) {
      savedCases.forEach((c) => toggle(c.id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
            <Bookmark className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            {t('eyebrow')}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {t('title')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t('subtitle')}
          </p>
        </div>

        {savedCases.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyAllPrompts}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                copiedAll
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {copiedAll ? (
                <>
                  <Check className="w-4 h-4" /> {t('copiedAll')}
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" /> {t('exportAll')}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleDownloadFile('md')}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all"
              title="Download Markdown"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" /> .MD
            </button>

            <button
              type="button"
              onClick={() => handleDownloadFile('json')}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all"
              title="Download JSON"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" /> .JSON
            </button>

            <button
              onClick={handleClearAll}
              className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors"
              title={t('clearAllTitle')}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <AiStreakCard />

      {/* Main Content */}
      {!isLoaded ? (
        <div className="py-16 text-center text-sm text-slate-400">
          {t('loading')}
        </div>
      ) : savedCases.length === 0 ? (
        <div className="p-12 sm:p-16 text-center bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 space-y-4 max-w-2xl mx-auto shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-slate-100">
            {t('emptyTitle')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
            {t('emptyDesc')}
          </p>
          <div className="pt-2">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4" /> {t('emptyCta')}
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSavedCases.map((useCase) => (
              <SolutionCard key={useCase.id} useCase={useCase} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
