import React from 'react';
import Link from 'next/link';
import { HeroSection } from '@/components/home/HeroSection';
import { SolutionCard } from '@/components/solutions/SolutionCard';
import { USE_CASES } from '@/data/useCases';
import { CATEGORIES } from '@/data/categories';
import { 
  Sparkles, 
  ArrowRight, 
  Flame, 
  Layers, 
  CheckCircle2, 
  Zap,
  TrendingUp,
  Sliders,
  Copy
} from 'lucide-react';

export default function HomePage() {
  const featuredCases = USE_CASES.filter((c) => c.isFeatured);

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Hot Solutions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 fill-rose-500" />
              Được sử dụng nhiều nhất
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Tình Huống Văn Phòng Tiêu Biểu
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Những bài toán thường gặp nhất được dân văn phòng copy và áp dụng hàng ngày
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            Xem tất cả giải pháp <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCases.map((useCase) => (
            <SolutionCard key={useCase.id} useCase={useCase} />
          ))}
        </div>
      </section>

      {/* 3. Explore by Department / Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
            <Layers className="w-3.5 h-3.5 text-cyan-600" />
            Khám phá theo phòng ban
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Giải Quyết Đúng Nỗi Đau Từng Nghiệp Vụ
          </h2>
          <p className="text-sm text-slate-600">
            Dù bạn làm kế toán, nhân sự, marketing hay kinh doanh, luôn có quy trình AI tối ưu sẵn
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => {
            const count = USE_CASES.filter((u) => u.categorySlug === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/solutions?dept=${cat.slug}`}
                className="group p-6 bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-500/5 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cat.badgeColor}`}>
                    {count} giải pháp
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                </div>

                <h3 className="font-bold text-lg text-slate-900 group-hover:text-emerald-600 transition-colors">
                  {cat.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. How it Works (3 Steps) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-3xl space-y-3 mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Quy trình 30 giây
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Cách Dùng OfficeAI Hub Để Tiết Kiệm Thời Gian
            </h2>
            <p className="text-sm text-slate-300">
              Không cần học lý thuyết phức tạp, bạn chỉ cần 3 bước đơn giản để giải quyết công việc
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-lg">
                1
              </div>
              <h3 className="font-bold text-base text-white">Chọn vấn đề đang gặp</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tìm kiếm bài toán bạn cần xử lý (ví dụ: viết hàm Excel, email đòi nợ, tóm tắt biên bản họp).
              </p>
            </div>

            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-lg">
                2
              </div>
              <h3 className="font-bold text-base text-white">Điền các thông số riêng</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tùy biến tên công ty, số tiền, giọng điệu bằng form tương tác. Prompt tự động ráp hoàn chỉnh.
              </p>
            </div>

            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 font-bold flex items-center justify-center text-lg">
                3
              </div>
              <h3 className="font-bold text-base text-white">Copy 1-Click & Áp dụng</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dán vào ChatGPT/Claude/Gemini hoặc mở trực tiếp để nhận kết quả chuẩn xác 100%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 sm:p-12 bg-emerald-50 rounded-3xl border border-emerald-200/80 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
            Sẵn sàng tăng x3 năng suất làm việc của bạn?
          </h2>
          <p className="text-sm text-emerald-800 max-w-xl mx-auto">
            Khám phá kho cẩm nang giải pháp và bắt đầu tự động hóa các công việc lặp lại ngay hôm nay.
          </p>
          <div className="pt-2">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all active:scale-95"
            >
              <Zap className="w-4 h-4" /> Bắt đầu khám phá tất cả giải pháp
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
