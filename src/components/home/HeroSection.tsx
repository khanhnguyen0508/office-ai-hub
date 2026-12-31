'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import {
  Sparkles,
  Search,
  ArrowRight,
  Zap,
  ShieldCheck,
  Clock,
} from 'lucide-react';

export function HeroSection() {
  const router = useRouter();
  const t = useTranslations('Hero');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/solutions?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/solutions');
    }
  };

  const hotPills = [
    { label: t('pills.excel'), query: 'Excel' },
    { label: t('pills.debtEmail'), query: t('pills.debtEmail') },
    { label: t('pills.meetingNotes'), query: t('pills.meetingNotes') },
    { label: t('pills.slides'), query: 'Slide' },
    { label: t('pills.hrJd'), query: 'JD' },
    { label: t('pills.linkedin'), query: 'LinkedIn' },
  ];

  return (
    <section className="relative overflow-hidden pt-14 pb-16 md:pt-24 md:pb-24 bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 border-b border-slate-200/60 dark:border-slate-800/80">
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      {/* Soft top wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[320px] bg-gradient-to-r from-emerald-300/25 via-teal-300/20 to-cyan-300/25 dark:from-emerald-500/15 dark:via-teal-500/10 dark:to-cyan-500/15 blur-3xl -z-10 rounded-full"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 animate-fade-up">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-emerald-200/80 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold shadow-sm backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{t('badge')}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.12]">
          {t('titlePrefix')}{' '}
          <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
            {t('titleHighlight')}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {t('subtitle')}
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto pt-2">
          <div className="relative flex items-center bg-white dark:bg-slate-800/95 rounded-2xl p-2 border border-slate-200/90 dark:border-slate-700 shadow-lg shadow-slate-900/[0.04] dark:shadow-black/30 focus-within:ring-2 focus-within:ring-emerald-500/25 focus-within:border-emerald-500 dark:focus-within:border-emerald-400 transition-all duration-200">
            <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 ml-3 flex-shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-transparent border-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-shrink-0 px-4 sm:px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm active:scale-[0.98] flex items-center gap-1.5 group"
            >
              <span>{t('searchButton')}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>

        {/* Hot Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-400 dark:text-slate-500">{t('quickSuggestions')}</span>
          {hotPills.map((pill) => (
            <button
              key={pill.label}
              onClick={() => router.push(`/solutions?q=${encodeURIComponent(pill.query)}`)}
              className="px-3 py-1 bg-white dark:bg-slate-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 rounded-full border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-600 transition-all duration-200 active:scale-[0.97] font-medium"
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto border-t border-slate-200/70 dark:border-slate-800 text-left">
          <div className="flex items-start gap-3 p-3.5 bg-white/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/70 backdrop-blur-sm transition-colors hover:border-emerald-300/70 dark:hover:border-emerald-700/70">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/80 rounded-lg text-emerald-600 dark:text-emerald-400 flex-shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{t('trust.builderTitle')}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{t('trust.builderDesc')}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-white/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/70 backdrop-blur-sm transition-colors hover:border-cyan-300/70 dark:hover:border-cyan-700/70">
            <div className="p-2 bg-cyan-50 dark:bg-cyan-950/80 rounded-lg text-cyan-600 dark:text-cyan-400 flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{t('trust.timeTitle')}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{t('trust.timeDesc')}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-white/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/70 backdrop-blur-sm transition-colors hover:border-teal-300/70 dark:hover:border-teal-700/70">
            <div className="p-2 bg-teal-50 dark:bg-teal-950/80 rounded-lg text-teal-600 dark:text-teal-400 flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{t('trust.focusTitle')}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{t('trust.focusDesc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
