'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Locale } from '@/i18n/routing';
import { PromptVariable } from '@/types';
import { copyToClipboard } from '@/lib/utils';
import { downloadPromptFile, buildNotionMarkdown, ExportFormat } from '@/lib/exportPrompt';
import { trackUseCaseEvent } from '@/lib/storage/analyticsStore';
import confetti from 'canvas-confetti';
import {
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  Sparkles,
  SlidersHorizontal,
  Bot,
  Share2,
  Languages,
  Download,
  FileText,
} from 'lucide-react';

interface DynamicPromptBuilderProps {
  templateText: string;
  variables: PromptVariable[];
  targetTool?: string;
  useCaseTitle: string;
  useCaseId?: string;
  category?: string;
}

const OUTPUT_LANGUAGE_DIRECTIVES: Record<Locale, string> = {
  vi: '\n\nYêu cầu ngôn ngữ phản hồi: Vui lòng trả lời hoàn toàn bằng Tiếng Việt.',
  en: '\n\nResponse language requirement: Please respond completely in English.',
  zh: '\n\n回复语言要求：请完全使用简体中文回复。',
};

export function DynamicPromptBuilder({
  templateText,
  variables,
  targetTool,
  useCaseTitle,
  useCaseId,
  category,
}: DynamicPromptBuilderProps) {
  const pageLocale = useLocale() as Locale;
  const t = useTranslations('PromptBuilder');

  const initialValues = useMemo(() => {
    const values: Record<string, string | number> = {};
    variables.forEach((v) => {
      values[v.id] = v.defaultValue;
    });
    return values;
  }, [variables]);

  const [formValues, setFormValues] = useState<Record<string, string | number>>(initialValues);
  const [outputLanguage, setOutputLanguage] = useState<Locale>(pageLocale);
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const viewTrackedRef = useRef(false);

  // Track 1 lan view moi khi mo trang chi tiet
  useEffect(() => {
    if (useCaseId && !viewTrackedRef.current) {
      viewTrackedRef.current = true;
      trackUseCaseEvent(useCaseId, 'views');
    }
  }, [useCaseId]);

  // Hydrate form values from URL ?p= preset if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const preset = params.get('p');
    if (!preset) return;

    try {
      const json = decodeURIComponent(escape(atob(preset)));
      const parsed = JSON.parse(json) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object') {
        const validKeys = new Set(variables.map((v) => v.id));
        const nextValues: Record<string, string | number> = { ...initialValues };
        Object.entries(parsed).forEach(([k, v]) => {
          if (validKeys.has(k) && (typeof v === 'string' || typeof v === 'number')) {
            nextValues[k] = v;
          }
        });
        setFormValues(nextValues);
      }
    } catch {
      // Ignore malformed preset param
    }
  }, [variables, initialValues]);

  const handleInputChange = (id: string, value: string | number) => {
    setFormValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleReset = () => {
    setFormValues(initialValues);
    setOutputLanguage(pageLocale);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('p')) {
        url.searchParams.delete('p');
        window.history.replaceState({}, '', url.toString());
      }
    }
  };

  const handleSharePreset = async () => {
    if (typeof window === 'undefined') return;
    try {
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(formValues))));
      const url = new URL(window.location.href);
      url.searchParams.set('p', encoded);
      const shareUrl = url.toString();
      window.history.replaceState({}, '', shareUrl);
      const success = await copyToClipboard(shareUrl);
      if (success) {
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2500);
      }
    } catch {
      // Ignore encoding errors
    }
  };

  // Compile final prompt text + append AI response language instruction
  const compiledPrompt = useMemo(() => {
    let result = templateText;
    variables.forEach((v) => {
      const val = formValues[v.id] !== undefined ? String(formValues[v.id]) : '';
      result = result.split(`{${v.id}}`).join(val);
    });
    return `${result}${OUTPUT_LANGUAGE_DIRECTIVES[outputLanguage]}`;
  }, [templateText, variables, formValues, outputLanguage]);

  const handleCopy = async () => {
    const success = await copyToClipboard(compiledPrompt);
    if (success) {
      if (useCaseId) trackUseCaseEvent(useCaseId, 'copies');
      setCopied(true);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#10b981', '#06b6d4', '#34d399'],
        });
      } catch {
        // ignore in non-browser env
      }
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const buildExportPayload = () => ({
    id: useCaseId || 'custom-prompt',
    title: useCaseTitle,
    category: category || 'office',
    aiTools: targetTool ? [targetTool] : ['ChatGPT', 'Claude', 'Gemini'],
    variables: Object.fromEntries(
      Object.entries(formValues).map(([k, v]) => [k, String(v)])
    ),
    compiledPrompt,
  });

  const handleExportFile = (format: ExportFormat) => {
    downloadPromptFile(buildExportPayload(), format);
    if (useCaseId) trackUseCaseEvent(useCaseId, 'exports');
  };

  const handleCopyNotion = async () => {
    const md = buildNotionMarkdown(buildExportPayload());
    const ok = await copyToClipboard(md);
    if (ok) {
      if (useCaseId) trackUseCaseEvent(useCaseId, 'exports');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const chatGptUrl = `https://chatgpt.com/?q=${encodeURIComponent(compiledPrompt)}`;
  const claudeUrl = `https://claude.ai/new`;
  const geminiUrl = `https://gemini.google.com/app`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 px-6 py-4 text-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/15 backdrop-blur-sm rounded-xl">
            <Sparkles className="w-5 h-5 text-emerald-200" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">{t('title')}</h3>
            <p className="text-xs text-emerald-100/90 mt-0.5">
              {t('subtitle')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSharePreset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/15 hover:bg-white/25 text-white rounded-lg transition-colors border border-white/20"
            title={t('shareTitle')}
          >
            {shareCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-200" />
                {t('shareCopied')}
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                {t('shareButton')}
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/15"
            title={t('resetTitle')}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t('reset')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        {/* Left Side: Form Variables */}
        <div className="lg:col-span-5 p-6 bg-slate-50/50 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            {t('customParams')}
          </div>

          {/* Output Language Selector */}
          <div className="p-3 bg-white rounded-xl border border-emerald-200/80 space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <Languages className="w-3.5 h-3.5 text-emerald-600" />
              {t('outputLangLabel')}
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { code: 'vi', label: t('outputLangVi') },
                  { code: 'en', label: t('outputLangEn') },
                  { code: 'zh', label: t('outputLangZh') },
                ] as const
              ).map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setOutputLanguage(lang.code)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    outputLanguage === lang.code
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {variables.map((variable) => (
            <div key={variable.id} className="space-y-1.5">
              <label htmlFor={variable.id} className="block text-xs font-semibold text-slate-700">
                {variable.label}
              </label>

              {variable.type === 'select' && variable.options ? (
                <div className="relative">
                  <select
                    id={variable.id}
                    value={formValues[variable.id]}
                    onChange={(e) => handleInputChange(variable.id, e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer shadow-xs"
                  >
                    {variable.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              ) : variable.type === 'textarea' ? (
                <textarea
                  id={variable.id}
                  rows={3}
                  value={formValues[variable.id]}
                  onChange={(e) => handleInputChange(variable.id, e.target.value)}
                  placeholder={variable.placeholder}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-y shadow-xs"
                />
              ) : (
                <input
                  id={variable.id}
                  type={variable.type === 'number' ? 'number' : 'text'}
                  value={formValues[variable.id]}
                  onChange={(e) => handleInputChange(variable.id, e.target.value)}
                  placeholder={variable.placeholder}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-xs"
                />
              )}

              {variable.helpText && (
                <p className="text-[11px] text-slate-400">{variable.helpText}</p>
              )}
            </div>
          ))}
        </div>

        {/* Right Side: Live Compiled Prompt Preview */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {t('livePreview')}
              </span>
              <span className="text-xs text-slate-400">
                {t('charCount', { count: compiledPrompt.length })}
              </span>
            </div>

            <div className="relative group">
              <pre className="w-full max-h-[380px] overflow-y-auto whitespace-pre-wrap font-mono text-xs sm:text-sm bg-slate-900 text-slate-100 p-4 rounded-xl border border-slate-800 leading-relaxed shadow-inner">
                {compiledPrompt}
              </pre>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleCopy}
              className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-md ${
                copied
                  ? 'bg-emerald-600 text-white shadow-emerald-500/30'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20 hover:shadow-emerald-500/30 active:scale-[0.99]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" />
                  {t('copied')}
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  {t('copyButton')}
                </>
              )}
            </button>

            {/* Export Multi-format */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Download className="w-3.5 h-3.5 text-slate-400" /> {t('exportLabel')}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['md', 'txt', 'json'] as ExportFormat[]).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => handleExportFile(fmt)}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 rounded-lg transition-colors font-medium uppercase"
                  >
                    .{fmt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleCopyNotion}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 rounded-lg transition-colors font-medium"
                >
                  <FileText className="w-3 h-3 text-emerald-500" /> Notion / Docs
                </button>
              </div>
            </div>

            {/* Quick Open in External AI */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                <Bot className="w-3.5 h-3.5 text-slate-400" /> {t('quickOpen')}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={chatGptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-medium"
                >
                  ChatGPT <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <a
                  href={claudeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-medium"
                >
                  Claude <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <a
                  href={geminiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-medium"
                >
                  Gemini <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
