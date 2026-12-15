import React from 'react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link, routing, Locale } from '@/i18n/routing';
import { USE_CASES } from '@/data/useCases';
import { createClient } from '@/lib/supabase/server';
import { mapDbUseCase, DbUseCaseRow } from '@/lib/useCaseDb';
import { UseCase } from '@/types';
import {
  getLocalizedCategories,
  getLocalizedUseCaseBySlug,
  getLocalizedUseCases,
} from '@/data/getLocalizedData';
import { DynamicPromptBuilder } from '@/components/prompt-builder/DynamicPromptBuilder';
import { StepByStepGuide } from '@/components/workflow/StepByStepGuide';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import {
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  Layers,
} from 'lucide-react';

interface Props {
  params: {
    locale: Locale;
    slug: string;
  };
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    USE_CASES.map((item) => ({
      locale,
      slug: item.slug,
    }))
  );
}

// Slug khong nam trong generateStaticParams (use case tao tu admin trong
// Supabase) van render on-demand nho dynamicParams = true (mac dinh).

async function getDbUseCaseBySlug(slug: string): Promise<UseCase | undefined> {
  const supabase = await createClient();
  if (!supabase) return undefined;

  const { data, error } = await supabase
    .from('use_cases')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error || !data) return undefined;
  return mapDbUseCase(data as DbUseCaseRow);
}

export default async function SolutionDetailPage({ params }: Props) {
  setRequestLocale(params.locale);
  const t = await getTranslations('SolutionDetail');
  let useCase = getLocalizedUseCaseBySlug(params.slug, params.locale);

  // Fallback: use case do admin tao trong Supabase (content tieng Viet,
  // chua co ban dich en/zh).
  if (!useCase) {
    useCase = await getDbUseCaseBySlug(params.slug);
  }

  if (!useCase) {
    notFound();
  }

  const categories = getLocalizedCategories(params.locale);
  const category = categories.find((c) => c.slug === useCase.categorySlug);
  const relatedCases = getLocalizedUseCases(params.locale)
    .filter((item) => item.id !== useCase.id && item.categorySlug === useCase.categorySlug)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Back Button & Breadcrumbs */}
      <div className="flex items-center justify-between text-xs sm:text-sm">
        <Link
          href="/solutions"
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-emerald-600 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> {t('backToList')}
        </Link>
        <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
          <Link href="/" className="hover:text-slate-600">{t('breadcrumbHome')}</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-slate-600">{t('breadcrumbSolutions')}</Link>
          <span>/</span>
          <span className="text-slate-700 font-medium truncate max-w-[200px]">{useCase.title}</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        {/* Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${category.badgeColor}`}>
              {category.name}
            </span>
          )}
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {t('toolPrefix', { tool: useCase.targetTool })}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            {t('difficultyPrefix', { difficulty: useCase.difficulty })}
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" /> {t('timePrefix', { time: useCase.estimatedTime })}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {useCase.title}
        </h1>

        {/* Summary */}
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
          {useCase.summary}
        </p>

        {/* Benefits Grid */}
        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            {t('benefitsTitle')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {useCase.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-emerald-950 font-medium leading-snug">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 1: DYNAMIC PROMPT BUILDER */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {t('step1Heading')}
          </h2>
        </div>
        <DynamicPromptBuilder
          templateText={useCase.promptTemplate.templateText}
          variables={useCase.promptTemplate.variables}
          targetTool={useCase.targetTool}
          useCaseTitle={useCase.title}
          useCaseId={useCase.id}
          category={useCase.categorySlug}
        />
      </section>

      {/* SECTION 2: WORKFLOW & GUIDE */}
      <section className="space-y-3 pt-6 border-t border-slate-200/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-cyan-100 text-cyan-700 rounded-lg">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {t('step2Heading')}
          </h2>
        </div>
        <StepByStepGuide
          steps={useCase.workflow}
          beforeAfter={useCase.beforeAfter}
          commonMistakes={useCase.commonMistakes}
        />
      </section>

      {/* RELATED SOLUTIONS */}
      {relatedCases.length > 0 && (
        <section className="space-y-4 pt-8 border-t border-slate-200/80">
          <h2 className="text-xl font-bold text-slate-900">
            {t('relatedHeading', { category: category?.name ?? '' })}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCases.map((rel) => (
              <SolutionCard key={rel.id} useCase={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
