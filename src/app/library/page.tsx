'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useBookmarks } from '@/lib/storage/bookmarkStore';
import { USE_CASES } from '@/data/useCases';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import { copyToClipboard } from '@/lib/utils';
import { 
  Bookmark, 
  Search, 
  Trash2, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowRight,
  BookOpen
} from 'lucide-react';

export default function LibraryPage() {
  const { bookmarks, isLoaded, toggle } = useBookmarks();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);

  // Filter bookmarked use cases
  const savedCases = useMemo(() => {
    return USE_CASES.filter((item) => bookmarks.includes(item.id));
  }, [bookmarks]);

  // Search within saved cases
  const filteredSavedCases = useMemo(() => {
    if (!searchQuery.trim()) return savedCases;
    const q = searchQuery.toLowerCase();
    return savedCases.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [savedCases, searchQuery]);

  const handleCopyAllPrompts = async () => {
    if (savedCases.length === 0) return;
    const allPromptsText = savedCases
      .map(
        (c, idx) =>
          `=== [${idx + 1}] ${c.title} (${c.targetTool}) ===\n\n${c.promptTemplate.templateText}\n\n`
      )
      .join('-------------------------------------------\n\n');

    const success = await copyToClipboard(allPromptsText);
    if (success) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2500);
    }
  };

  const handleClearAll = () => {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ danh sách giải pháp đã lưu?')) {
      savedCases.forEach((c) => toggle(c.id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
            <Bookmark className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            Không gian lưu trữ cá nhân
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kho Giải Pháp & Prompt Đã Lưu
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Nơi tập hợp các công thức và quy trình làm việc thường dùng của bạn
          </p>
        </div>

        {savedCases.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyAllPrompts}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                copiedAll
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {copiedAll ? (
                <>
                  <Check className="w-4 h-4" /> Đã sao chép tất cả prompt!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" /> Xuất toàn bộ Prompt
                </>
              )}
            </button>

            <button
              onClick={handleClearAll}
              className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
              title="Xóa tất cả"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      {!isLoaded ? (
        <div className="py-16 text-center text-sm text-slate-400">
          Đang tải kho lưu trữ...
        </div>
      ) : savedCases.length === 0 ? (
        /* Empty State */
        <div className="p-12 sm:p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-4 max-w-2xl mx-auto shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-xl text-slate-900">
            Bạn chưa lưu giải pháp nào
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
            Khi duyệt các tình huống văn phòng, hãy bấm vào biểu tượng Bookmark để lưu lại những prompt tâm đắc và truy cập nhanh bất cứ lúc nào.
          </p>
          <div className="pt-2">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4" /> Khám phá thư viện giải pháp
            </Link>
          </div>
        </div>
      ) : (
        /* Has Saved Items */
        <div className="space-y-6">
          {/* Search in Saved */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm trong danh sách đã lưu..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSavedCases.map((useCase) => (
              <SolutionCard key={useCase.id} useCase={useCase} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
