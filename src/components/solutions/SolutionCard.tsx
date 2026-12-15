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
    <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <div className="p-5 sm:p-6 space-y-3.5">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {useCase.targetTool}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {useCase.difficulty}
            </span>
          </div>

          <button
            onClick={handleBookmarkToggle}
            className={`p-1.5 rounded-lg transition-colors ${
              isSaved
                ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
            title={isSaved ? t('bookmarkRemove') : t('bookmarkAdd')}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-500' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <Link href={`/solutions/${useCase.slug}`} className="block group-hover:text-emerald-600 transition-colors">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug line-clamp-2">
            {useCase.title}
          </h3>
        </Link>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {useCase.summary}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {useCase.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="text-[11px] px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>{useCase.estimatedTime}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickCopy}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300'
            }`}
            title={t('copyTitle')}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" /> {t('copied')}
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-slate-400" /> {t('copySample')}
              </>
            )}
          </button>

          <Link
            href={`/solutions/${useCase.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:text-emerald-700 px-2 py-1"
          >
            {t('details')} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
