'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import confetti from 'canvas-confetti';
import { copyToClipboard } from '@/lib/utils';
import { useBookmarks } from '@/lib/storage/bookmarkStore';
import { trackUseCaseEvent } from '@/lib/storage/analyticsStore';
import { estimateTokens } from '@/lib/promptAnalyzer';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  SlidersHorizontal,
} from 'lucide-react';

export interface TrendingPromptItem {
  id: string;
  title: string;
  description: string | null;
  prompt_text: string;
  tags: string[] | null;
  target_tool: string | null;
  source_url: string | null;
  created_at: string;
}

const VARIABLE_REGEX = /\{\{\s*([^{}]+?)\s*\}\}/g;

function extractVariables(text: string): string[] {
  const seen = new Set<string>();
  let match: RegExpExecArray | null;
  const regex = new RegExp(VARIABLE_REGEX.source, 'g');
  while ((match = regex.exec(text)) !== null) {
    const key = match[1].trim();
    if (key) seen.add(key);
  }
  return Array.from(seen);
}

function getToolLaunchUrl(tool: string | null): string {
  const normalized = (tool ?? '').toLowerCase();
  if (normalized.includes('claude')) return 'https://claude.ai/new';
  if (normalized.includes('gemini')) return 'https://gemini.google.com/app';
  if (normalized.includes('perplexity')) return 'https://www.perplexity.ai/';
  if (normalized.includes('copilot')) return 'https://copilot.microsoft.com/';
  return 'https://chatgpt.com/';
}

export function TrendingPromptCard({
  item,
  highlighted = false,
}: {
  item: TrendingPromptItem;
  highlighted?: boolean;
}) {
  const t = useTranslations('Trending');
  const { bookmarks, toggle } = useBookmarks();
  const [copied, setCopied] = useState(false);
  const [showVars, setShowVars] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const bookmarkId = `trend-${item.id}`;
  const isSaved = bookmarks.includes(bookmarkId);

  const variables = useMemo(
    () => extractVariables(item.prompt_text),
    [item.prompt_text]
  );

  const resolvedPrompt = useMemo(() => {
    if (variables.length === 0) return item.prompt_text;
    return item.prompt_text.replace(VARIABLE_REGEX, (full, rawKey: string) => {
      const key = rawKey.trim();
      const val = values[key]?.trim();
      return val ? val : full;
    });
  }, [item.prompt_text, values, variables.length]);

  const handleCopy = async () => {
    const success = await copyToClipboard(resolvedPrompt);
    if (success) {
      setCopied(true);
      trackUseCaseEvent(bookmarkId, 'copies');
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.7 },
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenInAi = async () => {
    await copyToClipboard(resolvedPrompt);
    trackUseCaseEvent(bookmarkId, 'exports');
    window.open(getToolLaunchUrl(item.target_tool), '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      className={`bg-white dark:bg-slate-800/80 rounded-2xl border transition-all p-5 sm:p-6 space-y-3 flex flex-col ${
        highlighted
          ? 'border-rose-400 ring-2 ring-rose-200 dark:ring-rose-800/60 shadow-lg'
          : 'border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-300 dark:hover:border-emerald-500/60 hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {item.target_tool && (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200">
              {item.target_tool}
            </span>
          )}
          {(item.tags ?? []).slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => toggle(bookmarkId)}
          aria-label={isSaved ? t('unsave') : t('save')}
          title={isSaved ? t('unsave') : t('save')}
          className={`p-1.5 rounded-lg border transition-all shrink-0 ${
            isSaved
              ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-700/70 text-amber-600 dark:text-amber-400'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-200 dark:hover:border-amber-700'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500' : ''}`} />
        </button>
      </div>

      <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 leading-snug">{item.title}</h3>

      {item.description && (
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
      )}

      {variables.length > 0 && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowVars((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {showVars
              ? t('hideVars')
              : t('customizeVars', { count: variables.length })}
          </button>
          {showVars && (
            <div className="grid grid-cols-1 gap-2 p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800/60">
              {variables.map((v) => (
                <label key={v} className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                  <input
                    type="text"
                    value={values[v] ?? ''}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [v]: e.target.value }))
                    }
                    placeholder={`{{${v}}}`}
                    className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="relative flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t('promptLabel')}
          </span>
          <span className="text-[10px] font-mono text-slate-400">
            ~{estimateTokens(resolvedPrompt)} tokens
          </span>
        </div>
        <pre className="mt-1.5 whitespace-pre-wrap font-mono text-xs bg-slate-900 text-slate-100 p-3.5 rounded-xl leading-relaxed max-h-40 overflow-y-auto">
          {resolvedPrompt}
        </pre>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t('copied') : t('copy')}
          </button>
          <button
            type="button"
            onClick={handleOpenInAi}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-all"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            {t('openInAi')}
          </button>
        </div>

        {item.source_url && (
          <a
            href={item.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-emerald-600 hover:underline"
          >
            <ExternalLink className="w-3 h-3" /> {t('source')}
          </a>
        )}
      </div>
    </article>
  );
}
