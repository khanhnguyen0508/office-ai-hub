import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { USE_CASES } from '@/data/useCases';
import { CATEGORIES } from '@/data/categories';
import { DynamicPromptBuilder } from '@/components/prompt-builder/DynamicPromptBuilder';
import { StepByStepGuide } from '@/components/workflow/StepByStepGuide';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import { 
  ArrowLeft, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Bookmark, 
  Share2, 
  Layers,
  Bot
} from 'lucide-react';

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return USE_CASES.map((item) => ({
    slug: item.slug,
  }));
}

export default function SolutionDetailPage({ params }: Props) {
  const useCase = USE_CASES.find((item) => item.slug === params.slug);

  if (!useCase) {
    notFound();
  }

  const category = CATEGORIES.find((c) => c.slug === useCase.categorySlug);
  const relatedCases = USE_CASES.filter(
    (item) => item.id !== useCase.id && item.categorySlug === useCase.categorySlug
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Back Button & Breadcrumbs */}
      <div className="flex items-center justify-between text-xs sm:text-sm">
        <Link
          href="/solutions"
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-emerald-600 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách giải pháp
        </Link>
        <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
          <Link href="/" className="hover:text-slate-600">Trang chủ</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-slate-600">Giải pháp</Link>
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
            Công cụ: {useCase.targetTool}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Độ khó: {useCase.difficulty}
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" /> Thời gian: {useCase.estimatedTime}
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
            Lợi ích đạt được khi áp dụng:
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

      {/* SECTION 1: DYNAMIC PROMPT BUILDER (STAR FEATURE) */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Bước 1: Tùy Biến Prompt Hoàn Chỉnh Của Riêng Bạn
          </h2>
        </div>
        <DynamicPromptBuilder
          templateText={useCase.promptTemplate.templateText}
          variables={useCase.promptTemplate.variables}
          targetTool={useCase.targetTool}
          useCaseTitle={useCase.title}
        />
      </section>

      {/* SECTION 2: WORKFLOW & GUIDE */}
      <section className="space-y-3 pt-6 border-t border-slate-200/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-cyan-100 text-cyan-700 rounded-lg">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Bước 2: Hướng Dẫn Quy Trình Thực Hiện & Kiểm Chứng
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
            Các giải pháp liên quan trong ngành {category?.name}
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
