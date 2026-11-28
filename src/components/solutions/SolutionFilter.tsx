'use client';

import React from 'react';
import { CATEGORIES } from '@/data/categories';
import { Search, X, Filter } from 'lucide-react';

interface SolutionFilterProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (catSlug: string) => void;
  selectedTool: string;
  onToolChange: (tool: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (diff: string) => void;
  onReset: () => void;
}

const TOOLS = ['Tất cả', 'ChatGPT', 'Claude', 'Gemini'];
const DIFFICULTIES = ['Tất cả', 'Cơ bản', 'Trung cấp', 'Nâng cao'];

export function SolutionFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedTool,
  onToolChange,
  selectedDifficulty,
  onDifficultyChange,
  onReset,
}: SolutionFilterProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedTool !== 'Tất cả' ||
    selectedDifficulty !== 'Tất cả';

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
      {/* Top Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm theo vấn đề (Ví dụ: Hàm Excel, Soạn email nhắc nợ, Tóm tắt họp, Viết JD...)"
          className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Chips */}
      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          Theo phòng ban / Nghiệp vụ
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onCategoryChange('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            Tất cả phòng ban
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => onCategoryChange(cat.slug)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.slug
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tool & Difficulty Dropdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Công cụ AI
          </label>
          <div className="flex flex-wrap gap-1.5">
            {TOOLS.map((tool) => (
              <button
                key={tool}
                onClick={() => onToolChange(tool)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedTool === tool
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {tool}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Độ khó
          </label>
          <div className="flex flex-wrap gap-1.5">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                onClick={() => onDifficultyChange(diff)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedDifficulty === diff
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reset button if filter is active */}
      {hasActiveFilters && (
        <div className="pt-2 flex justify-end">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-semibold"
          >
            <X className="w-3.5 h-3.5" /> Xóa tất cả bộ lọc
          </button>
        </div>
      )}
    </div>
  );
}
