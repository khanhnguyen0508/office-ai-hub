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
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 bg-gradient-to-b from-emerald-50/50 via-cyan-50/30 to-white">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-emerald-300/20 via-cyan-300/20 to-teal-300/20 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>{t('badge')}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
          {t('titlePrefix')}{' '}
          <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            {t('titleHighlight')}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm sm:text-lg text-slate-600 leading-relaxed">
          {t('subtitle')}
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto pt-2">
          <div className="relative flex items-center bg-white rounded-2xl p-2 border border-slate-200 shadow-lg shadow-slate-200/50 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
            <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-transparent border-none text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-shrink-0 px-4 sm:px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-95 flex items-center gap-1.5"
            >
              {t('searchButton')} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Hot Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-500">
          <span className="font-medium text-slate-400">{t('quickSuggestions')}</span>
          {hotPills.map((pill) => (
            <button
              key={pill.label}
              onClick={() => router.push(`/solutions?q=${encodeURIComponent(pill.query)}`)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 rounded-lg border border-slate-200 hover:border-emerald-300 transition-colors shadow-2xs font-medium"
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto border-t border-slate-100 text-left">
          <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-slate-100">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">{t('trust.builderTitle')}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('trust.builderDesc')}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-slate-100">
            <div className="p-2 bg-cyan-50 rounded-lg text-cyan-600">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">{t('trust.timeTitle')}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('trust.timeDesc')}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-slate-100">
            <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">{t('trust.focusTitle')}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('trust.focusDesc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
