'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  CheckCircle, 
  Zap, 
  ShieldCheck, 
  Clock
} from 'lucide-react';

export function HeroSection() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/solutions?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/solutions');
    }
  };

  const hotPills = [
    { label: 'Hàm Excel', query: 'Excel' },
    { label: 'Nhắc công nợ', query: 'nhắc công nợ' },
    { label: 'Biên bản họp', query: 'biên bản' },
    { label: 'Slide thuyết trình', query: 'slide' },
    { label: 'JD Tuyển dụng', query: 'tuyển dụng' },
    { label: 'Bài viết LinkedIn', query: 'LinkedIn' },
  ];

  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 bg-gradient-to-b from-emerald-50/50 via-cyan-50/30 to-white">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-emerald-300/20 via-cyan-300/20 to-teal-300/20 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>Nền tảng cẩm nang AI thực chiến cho người đi làm</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
          Ứng Dụng AI Vào Công Việc Văn Phòng{' '}
          <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Chuẩn Xác & Dễ Dàng
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm sm:text-lg text-slate-600 leading-relaxed">
          Giải quyết các tác vụ ngốn giờ như xử lý Excel, soạn thảo email đối ngoại, viết báo cáo hay làm slide chỉ trong 30 giây với công cụ tùy biến Prompt động.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto pt-2">
          <div className="relative flex items-center bg-white rounded-2xl p-2 border border-slate-200 shadow-lg shadow-slate-200/50 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
            <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Bạn đang đau đầu vì tác vụ nào? (Ví dụ: Excel, Email nhắc nợ, Slide...)"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-transparent border-none text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-shrink-0 px-4 sm:px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-95 flex items-center gap-1.5"
            >
              Tìm giải pháp <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Hot Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-500">
          <span className="font-medium text-slate-400">Gợi ý tìm nhanh:</span>
          {hotPills.map((pill) => (
            <button
              key={pill.label}
              onClick={() => router.push(`/solutions?q=${encodeURIComponent(pill.query)}`)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 rounded-lg border border-slate-200 hover:border-emerald-300 transition-colors shadow-2xs font-medium"
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto border-t border-slate-100 text-left">
          <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-slate-100">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Dynamic Prompt Builder</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Điền form biến số ráp prompt tức thì</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-slate-100">
            <div className="p-2 bg-cyan-50 rounded-lg text-cyan-600">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Tiết kiệm 80% thời gian</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Áp dụng ngay không cần học lý thuyết</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-slate-100">
            <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">100% Chuyên sâu văn phòng</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Đã được kiểm chứng thực tế tại doanh nghiệp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
