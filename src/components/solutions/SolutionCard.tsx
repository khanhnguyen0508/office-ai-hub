'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { UseCase } from '@/types';
import { useBookmarks } from '@/lib/storage/bookmarkStore';
import { copyToClipboard } from '@/lib/utils';
import { trackUseCaseEvent } from '@/lib/storage/analyticsStore';
import {
  Bookmark,
  Copy,
  Check,
  Clock,
  ArrowUpRight,
} from 'lucide-react';

interface SolutionCardProps {
  useCase: UseCase;
}

export function SolutionCard({ useCase }: SolutionCardProps) {
  const t = useTranslations('Card');
  const { bookmarks, toggle } = useBookmarks();
  const [copied, setCopied] = useState(false);
  const isSaved = bookmarks.includes(useCase.id);

  const handleQuickCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultPrompt = useCase.promptTemplate.templateText;
    const success = await copyToClipboard(defaultPrompt);
    if (success) {
      trackUseCaseEvent(useCase.id, 'copies');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(useCase.id);
  };

  return (
    <div className="group bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-300 dark:hover:border-emerald-500/60 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/[0.06] dark:hover:shadow-black/30 transition-all duration-200 ease-out flex flex-col justify-between overflow-hidden">
      <div className="p-5 sm:p-6 space-y-3.5">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200">
              {useCase.targetTool}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-700/60">
              {useCase.difficulty}
            </span>
          </div>

          <button
            onClick={handleBookmarkToggle}
            className={`p-1.5 rounded-lg transition-all duration-200 active:scale-95 ${
              isSaved
                ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70'
            }`}
            title={isSaved ? t('bookmarkRemove') : t('bookmarkAdd')}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-500 dark:fill-emerald-400' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <Link href={`/solutions/${useCase.slug}`} className="block">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
            {useCase.title}
          </h3>
        </Link>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
          {useCase.summary}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {useCase.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="text-[11px] px-2 py-0.5 bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 rounded-md border border-slate-100 dark:border-slate-700/50">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 py-3.5 bg-slate-50/80 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
          <span>{useCase.estimatedTime}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickCopy}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 active:scale-95 ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-600'
            }`}
            title={t('copyTitle')}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" /> {t('copied')}
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-slate-400 dark:text-slate-500" /> {t('copySample')}
              </>
            )}
          </button>

          <Link
            href={`/solutions/${useCase.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 px-2 py-1"
          >
            <span>{t('details')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
