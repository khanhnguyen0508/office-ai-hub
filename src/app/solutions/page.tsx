'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { USE_CASES } from '@/data/useCases';
import { CATEGORIES } from '@/data/categories';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import { SolutionFilter } from '@/components/solutions/SolutionFilter';
import { LayoutGrid, Sparkles, AlertCircle } from 'lucide-react';

function SolutionsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('dept') || 'all');
  const [selectedTool, setSelectedTool] = useState(searchParams.get('tool') || 'Tất cả');
  const [selectedDifficulty, setSelectedDifficulty] = useState(searchParams.get('difficulty') || 'Tất cả');

  // Sync state with URL params
  useEffect(() => {
    const q = searchParams.get('q');
    const dept = searchParams.get('dept');
    const tool = searchParams.get('tool');
    const diff = searchParams.get('difficulty');

    if (q !== null) setSearchQuery(q);
    if (dept !== null) setSelectedCategory(dept);
    if (tool !== null) setSelectedTool(tool);
    if (diff !== null) setSelectedDifficulty(diff);
  }, [searchParams]);

  // Update URL on filter change
  const updateUrlParams = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value && value !== 'all' && value !== 'Tất cả') {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    router.replace(`/solutions?${params.toString()}`, { scroll: false });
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
    setSelectedTool('Tất cả');
    setSelectedDifficulty('Tất cả');
    router.replace('/solutions', { scroll: false });
  };

  // Filter use cases
  const filteredCases = useMemo(() => {
    return USE_CASES.filter((item) => {
      // 1. Text search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesSummary = item.summary.toLowerCase().includes(query);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesTitle && !matchesSummary && !matchesTags) return false;
      }

      // 2. Category filter
      if (selectedCategory !== 'all' && item.categorySlug !== selectedCategory) {
        return false;
      }

      // 3. Tool filter
      if (selectedTool !== 'Tất cả' && item.targetTool !== selectedTool) {
        return false;
      }

      // 4. Difficulty filter
      if (selectedDifficulty !== 'Tất cả' && item.difficulty !== selectedDifficulty) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedTool, selectedDifficulty]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
          <LayoutGrid className="w-4 h-4" />
          Thư viện giải pháp toàn diện
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Cẩm Nang Ứng Dụng AI Cho Văn Phòng
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Tìm kiếm và chọn tình huống bạn cần xử lý. Tùy biến prompt chuẩn hóa trong 30 giây để gia tăng hiệu suất.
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
          Tìm thấy <strong className="font-bold text-slate-900">{filteredCases.length}</strong> giải pháp phù hợp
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
        /* Empty State */
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-base text-slate-900">
            Không tìm thấy giải pháp nào phù hợp
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Hãy thử tìm bằng từ khóa khác (ví dụ: &quot;Excel&quot;, &quot;Nhắc nợ&quot;, &quot;Biên bản&quot;) hoặc xóa bớt các điều kiện lọc.
          </p>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-white text-xs font-semibold rounded-xl hover:bg-emerald-600 transition-colors shadow-xs"
          >
            Xóa bộ lọc & Xem tất cả
          </button>
        </div>
      )}
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-slate-400">
          Đang tải thư viện giải pháp...
        </div>
      }
    >
      <SolutionsContent />
    </Suspense>
  );
}
