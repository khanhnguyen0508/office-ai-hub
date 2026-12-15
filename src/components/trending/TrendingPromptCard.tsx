'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { copyToClipboard } from '@/lib/utils';
import { Check, Copy, ExternalLink, Sparkles } from 'lucide-react';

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

export function TrendingPromptCard({ item }: { item: TrendingPromptItem }) {
  const t = useTranslations('Trending');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(item.prompt_text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all p-5 sm:p-6 space-y-3 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {item.target_tool && (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {item.target_tool}
            </span>
          )}
          {(item.tags ?? []).slice(0, 3).map((tag) => (
            <span key={tag} className="text-[11px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md">
              #{tag}
            </span>
          ))}
        </div>
        <button
          onClick={handleCopy}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
            copied
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? t('copied') : t('copy')}
        </button>
      </div>

      <h3 className="font-bold text-base text-slate-900 leading-snug">{item.title}</h3>

      {item.description && (
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
      )}

      <div className="relative flex-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {t('promptLabel')}
        </span>
        <pre className="mt-1.5 whitespace-pre-wrap font-mono text-xs bg-slate-900 text-slate-100 p-3.5 rounded-xl leading-relaxed max-h-40 overflow-y-auto">
          {item.prompt_text}
        </pre>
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
    </article>
  );
}
