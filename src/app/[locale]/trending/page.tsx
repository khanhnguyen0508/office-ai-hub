import React from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Flame, Sparkles } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import {
  TrendingPromptCard,
  TrendingPromptItem,
} from '@/components/trending/TrendingPromptCard';
import { Locale } from '@/i18n/routing';

export const revalidate = 300; // ISR: refresh tu Supabase moi 5 phut

interface Props {
  params: { locale: Locale };
}

export default async function TrendingPage({ params }: Props) {
  setRequestLocale(params.locale);
  const t = await getTranslations('Trending');

  let items: TrendingPromptItem[] = [];
  const supabase = await createClient();

  if (supabase) {
    const { data, error } = await supabase
      .from('trending_prompts')
      .select('id, title, description, prompt_text, tags, target_tool, source_url, created_at')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(60);

    if (!error && data) {
      items = data as TrendingPromptItem[];
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
          <Flame className="w-4 h-4 fill-rose-500" />
          {t('eyebrow')}
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">{t('subtitle')}</p>
      </div>

      {items.length === 0 ? (
        <div className="p-12 sm:p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-4 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-xl text-slate-900">{t('emptyTitle')}</h3>
          <p className="text-xs sm:text-sm text-slate-600">{t('emptyDesc')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <TrendingPromptCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
