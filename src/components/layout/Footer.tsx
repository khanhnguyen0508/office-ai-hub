'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, Locale } from '@/i18n/routing';
import { getLocalizedCategories } from '@/data/getLocalizedData';
import { Sparkles, Heart } from 'lucide-react';

export function Footer() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Footer');
  const categories = getLocalizedCategories(locale);

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-400 to-cyan-400 flex items-center justify-center text-slate-950">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white">OfficeAI Hub</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {t('popularDepts')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/solutions?dept=${cat.slug}`}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {t('supportedTools')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/solutions?tool=ChatGPT" className="hover:text-emerald-400 transition-colors">
                  OpenAI ChatGPT
                </Link>
              </li>
              <li>
                <Link href="/solutions?tool=Claude" className="hover:text-emerald-400 transition-colors">
                  Anthropic Claude
                </Link>
              </li>
              <li>
                <Link href="/solutions?tool=Gemini" className="hover:text-emerald-400 transition-colors">
                  Google Gemini
                </Link>
              </li>
              <li>
                <Link href="/trending" className="hover:text-emerald-400 transition-colors">
                  {t('trendingPrompts')}
                </Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-emerald-400 transition-colors">
                  {t('submitSolution')}
                </Link>
              </li>
              <li>
                <Link href="/library" className="hover:text-emerald-400 transition-colors">
                  {t('personalLibrary')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>{t('copyright')}</p>
          <p className="flex items-center gap-1 text-slate-400">
            {t('madeWithPrefix')} <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {t('madeWithSuffix')}
          </p>
        </div>
      </div>
    </footer>
  );
}
