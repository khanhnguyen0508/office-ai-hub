'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, Locale } from '@/i18n/routing';
import { getLocalizedUseCases } from '@/data/getLocalizedData';
import { mapDbUseCase, DbUseCaseRow } from '@/lib/useCaseDb';
import { USE_CASES } from '@/data/useCases';
import { UseCase } from '@/types';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import { SolutionFilter } from '@/components/solutions/SolutionFilter';
import { LayoutGrid, AlertCircle } from 'lucide-react';

function normalizeDifficultyParam(raw: string | null): string {
  if (!raw || raw === 'Tất cả' || raw === 'all') return 'all';
  if (raw === 'Cơ bản' || raw === 'beginner') return 'beginner';
  if (raw === 'Trung cấp' || raw === 'intermediate') return 'intermediate';
  if (raw === 'Nâng cao' || raw === 'advanced') return 'advanced';
  return 'all';
}

function normalizeToolParam(raw: string | null): string {
  if (!raw || raw === 'Tất cả' || raw === 'all') return 'all';
  return raw;
}

function SolutionsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const locale = useLocale() as Locale;
  const t = useTranslations('Solutions');

  const localizedUseCases = useMemo(() => getLocalizedUseCases(locale), [locale]);
  const [dbCases, setDbCases] = useState<UseCase[]>([]);

  // Use case tao tu admin (Supabase) — merge vao danh sach, bo qua slug trung
  // voi content tinh trong code.
  useEffect(() => {
    let cancelled = false;
    fetch('/api/use-cases')
      .then((res) => (res.ok ? res.json() : { data: [] }))
      .then((body) => {
        if (cancelled) return;
        const rows = (body?.data ?? []) as DbUseCaseRow[];
        const staticSlugs = new Set(USE_CASES.map((uc) => uc.slug));
        setDbCases(
          rows
            .filter((row) => row.slug && !staticSlugs.has(row.slug))
            .map(mapDbUseCase)
        );
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const allCases = useMemo(
    () => [...localizedUseCases, ...dbCases],
    [localizedUseCases, dbCases]
  );

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('dept') || 'all');
  const [selectedTool, setSelectedTool] = useState(normalizeToolParam(searchParams.get('tool')));
  const [selectedDifficulty, setSelectedDifficulty] = useState(
    normalizeDifficultyParam(searchParams.get('difficulty'))
  );

  // Sync state with URL params
  useEffect(() => {
    const q = searchParams.get('q');
    const dept = searchParams.get('dept');
    const tool = searchParams.get('tool');
    const diff = searchParams.get('difficulty');

    if (q !== null) setSearchQuery(q);
    if (dept !== null) setSelectedCategory(dept);
    if (tool !== null) setSelectedTool(normalizeToolParam(tool));
    if (diff !== null) setSelectedDifficulty(normalizeDifficultyParam(diff));
  }, [searchParams]);

  // Update URL on filter change
  const updateUrlParams = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value && value !== 'all') {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    const queryStr = params.toString();
    router.replace(queryStr ? `/solutions?${queryStr}` : '/solutions', { scroll: false });
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    updateUrlParams({ q });
  };

  const handleCategoryChange = (dept: string) => {
    setSelectedCategory(dept);
    updateUrlParams({ dept });
  };

  const handleToolChange = (tool: string) => {
    setSelectedTool(tool);
    updateUrlParams({ tool });
  };

  const handleDifficultyChange = (difficulty: string) => {
    setSelectedDifficulty(difficulty);
    updateUrlParams({ difficulty });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTool('all');
    setSelectedDifficulty('all');
    router.replace('/solutions', { scroll: false });
  };

  // Filter use cases
  const filteredCases = useMemo(() => {
    return allCases.filter((item) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesSummary = item.summary.toLowerCase().includes(query);
        const matchesTags = item.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesTitle && !matchesSummary && !matchesTags) return false;
      }

      if (selectedCategory !== 'all' && item.categorySlug !== selectedCategory) {
        return false;
      }

      if (selectedTool !== 'all' && item.targetTool !== selectedTool) {
        return false;
      }

      if (selectedDifficulty !== 'all' && item.difficultyKey !== selectedDifficulty) {
        return false;
      }

      return true;
    });
  }, [allCases, searchQuery, selectedCategory, selectedTool, selectedDifficulty]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
          <LayoutGrid className="w-4 h-4" />
          {t('eyebrow')}
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          {t('subtitle')}
        </p>
      </div>

      {/* Filter Component */}
      <SolutionFilter
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedTool={selectedTool}
        onToolChange={handleToolChange}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={handleDifficultyChange}
        onReset={handleResetFilters}
      />

      {/* Result Count Bar */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 pt-2">
        <p>
          {t.rich('resultCount', {
            count: filteredCases.length,
            bold: (chunks) => <strong className="font-bold text-slate-900">{chunks}</strong>,
          })}
        </p>
      </div>

      {/* Grid of Results */}
      {filteredCases.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((useCase) => (
            <SolutionCard key={useCase.id} useCase={useCase} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-base text-slate-900">
            {t('emptyTitle')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            {t('emptyDesc')}
          </p>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-white text-xs font-semibold rounded-xl hover:bg-emerald-600 transition-colors shadow-xs"
          >
            {t('emptyReset')}
          </button>
        </div>
      )}
    </div>
  );
}

function SolutionsFallback() {
  const t = useTranslations('Solutions');
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-slate-400">
      {t('loading')}
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <Suspense fallback={<SolutionsFallback />}>
      <SolutionsContent />
    </Suspense>
  );
}
