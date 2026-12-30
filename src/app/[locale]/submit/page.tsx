'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Locale } from '@/i18n/routing';
import { getLocalizedCategories } from '@/data/getLocalizedData';
import { analyzePrompt } from '@/lib/promptAnalyzer';
import { Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

const AI_TOOLS = ['ChatGPT', 'Claude', 'Gemini', 'Copilot'] as const;

export default function SubmitPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Submit');
  const categories = useMemo(() => getLocalizedCategories(locale), [locale]);

  const [title, setTitle] = useState('');
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug ?? '');
  const [description, setDescription] = useState('');
  const [promptTemplate, setPromptTemplate] = useState('');
  const [aiTools, setAiTools] = useState<string[]>(['ChatGPT']);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const promptAnalysis = useMemo(
    () => analyzePrompt(promptTemplate),
    [promptTemplate]
  );

  const toggleTool = (tool: string) => {
    setAiTools((prev) =>
      prev.includes(tool) ? prev.filter((x) => x !== tool) : [...prev, tool]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          category_slug: categorySlug,
          description: description.trim(),
          prompt_template: promptTemplate.trim() || null,
          ai_tools: aiTools,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? `HTTP ${res.status}`);
      }

      setSuccess(true);
      setTitle('');
      setDescription('');
      setPromptTemplate('');
      setAiTools(['ChatGPT']);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('errorGeneric'));
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="p-10 text-center bg-white rounded-3xl border border-emerald-200 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t('successTitle')}</h1>
          <p className="text-sm text-slate-600">{t('successDesc')}</p>
          <button
            onClick={() => setSuccess(false)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors"
          >
            {t('submitAnother')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
          <Send className="w-4 h-4" />
          {t('eyebrow')}
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('subtitle')}</p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-600">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">{t('fieldTitle')}</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={255}
            placeholder={t('fieldTitlePlaceholder')}
            className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">{t('fieldCategory')}</label>
          <select
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
            required
            className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          >
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">{t('fieldDescription')}</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
            placeholder={t('fieldDescriptionPlaceholder')}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 resize-y"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">{t('fieldPrompt')}</label>
          <textarea
            value={promptTemplate}
            onChange={(e) => setPromptTemplate(e.target.value)}
            rows={5}
            placeholder={t('fieldPromptPlaceholder')}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono bg-slate-900 text-slate-100 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-y"
          />
          {promptTemplate.trim().length > 0 && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  Prompt Score: {promptAnalysis.score}/100
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  ~{promptAnalysis.tokens} tokens
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    promptAnalysis.score >= 75
                      ? 'bg-emerald-500'
                      : promptAnalysis.score >= 50
                        ? 'bg-amber-500'
                        : 'bg-rose-400'
                  }`}
                  style={{ width: `${promptAnalysis.score}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className={promptAnalysis.checks.hasRole ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                  {promptAnalysis.checks.hasRole ? '✓' : '○'} Role/Persona
                </span>
                <span className={promptAnalysis.checks.hasStructure ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                  {promptAnalysis.checks.hasStructure ? '✓' : '○'} Output format
                </span>
                <span className={promptAnalysis.checks.hasVariables ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                  {promptAnalysis.checks.hasVariables ? '✓' : '○'} {'{{variables}}'}
                </span>
                <span className={promptAnalysis.checks.hasGoodLength ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                  {promptAnalysis.checks.hasGoodLength ? '✓' : '○'} 60+ chars
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">{t('fieldTools')}</label>
          <div className="flex flex-wrap gap-2">
            {AI_TOOLS.map((tool) => {
              const active = aiTools.includes(tool);
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => toggleTool(tool)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
                  }`}
                >
                  {tool}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white text-sm font-bold transition-all shadow-sm"
        >
          <Send className="w-4 h-4" />
          {submitting ? t('submitting') : t('submit')}
        </button>
      </form>
    </div>
  );
}
