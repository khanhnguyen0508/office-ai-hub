'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { WorkflowStep, BeforeAfterComparison } from '@/types';
import {
  CheckCircle2,
  Circle,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  Layers,
} from 'lucide-react';

interface StepByStepGuideProps {
  steps: WorkflowStep[];
  beforeAfter?: BeforeAfterComparison;
  commonMistakes?: string[];
}

export function StepByStepGuide({
  steps,
  beforeAfter,
  commonMistakes,
}: StepByStepGuideProps) {
  const t = useTranslations('StepByStep');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((s) => s !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const progressPercent = Math.round((completedSteps.length / steps.length) * 100);

  return (
    <div className="space-y-8">
      {/* Stepper Progress Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-base">{t('heading')}</h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
            {t('progress', {
              percent: progressPercent,
              done: completedSteps.length,
              total: steps.length,
            })}
          </span>
        </div>

        {/* Progress Line */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-6">
          <div
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Steps List */}
        <div className="space-y-4">
          {steps.map((step) => {
            const isDone = completedSteps.includes(step.stepNumber);
            return (
              <div
                key={step.stepNumber}
                onClick={() => toggleStep(step.stepNumber)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isDone
                    ? 'bg-emerald-50/40 border-emerald-200 text-slate-800'
                    : 'bg-white hover:bg-slate-50/80 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    className="mt-0.5 text-emerald-600 flex-shrink-0 transition-transform active:scale-90"
                    aria-label={isDone ? t('unmark') : t('markDone')}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 fill-emerald-500 text-white" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 hover:text-emerald-500" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {t('stepLabel', { number: step.stepNumber })}
                      </span>
                      <h4
                        className={`text-sm font-bold ${
                          isDone ? 'line-through text-slate-500' : 'text-slate-900'
                        }`}
                      >
                        {step.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {step.description}
                    </p>

                    {step.details && step.details.length > 0 && (
                      <ul className="mt-2.5 space-y-1">
                        {step.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-slate-500 flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}

                    {step.proTip && (
                      <div className="mt-3 flex items-start gap-2 bg-amber-50/80 border border-amber-200/80 px-3 py-2 rounded-lg text-xs text-amber-900">
                        <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-semibold text-amber-950">{t('proTip')}</strong>
                          {step.proTip}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Before / After Comparison */}
      {beforeAfter && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-600" />
            <h3 className="font-bold text-slate-900 text-base">
              {t('beforeAfterHeading')}
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            {t('contextLabel', { context: beforeAfter.context })}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/80 text-rose-950 space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 bg-rose-200 text-rose-800 rounded">
                {t('beforeBadge')}
              </span>
              <p className="text-xs sm:text-sm text-rose-900 leading-relaxed">
                {beforeAfter.before}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-emerald-950 space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-200 text-emerald-800 rounded">
                {t('afterBadge')}
              </span>
              <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed font-medium">
                {beforeAfter.after}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Common Mistakes */}
      {commonMistakes && commonMistakes.length > 0 && (
        <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 text-amber-950 space-y-3">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            {t('mistakesHeading')}
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-amber-900">
            {commonMistakes.map((mistake, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
