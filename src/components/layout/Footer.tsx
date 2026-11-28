import React from 'react';
import Link from 'next/link';
import { Sparkles, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-400 to-cyan-400 flex items-center justify-center text-slate-950">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white">OfficeAI Hub</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              Nền tảng cẩm nang và công cụ thực chiến 100% chuyên sâu vào năng suất văn phòng, giúp người đi làm tự động hóa các tác vụ lặp lại và gia tăng x3 hiệu suất mỗi ngày.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Phòng ban phổ biến
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/solutions?dept=ke-toan-tai-chinh" className="hover:text-emerald-400 transition-colors">
                  Kế toán & Tài chính
                </Link>
              </li>
              <li>
                <Link href="/solutions?dept=nhan-su-tuyen-dung" className="hover:text-emerald-400 transition-colors">
                  Nhân sự & Tuyển dụng
                </Link>
              </li>
              <li>
                <Link href="/solutions?dept=marketing-truyen-thong" className="hover:text-emerald-400 transition-colors">
                  Marketing & Nội dung
                </Link>
              </li>
              <li>
                <Link href="/solutions?dept=kinh-doanh-ban-hang" className="hover:text-emerald-400 transition-colors">
                  Kinh doanh & Bán hàng
                </Link>
              </li>
              <li>
                <Link href="/solutions?dept=hanh-chinh-van-phong" className="hover:text-emerald-400 transition-colors">
                  Hành chính & Quản trị
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Công cụ AI hỗ trợ
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/solutions?tool=ChatGPT" className="hover:text-emerald-400 transition-colors">
                  OpenAI ChatGPT
                </Link>
              </li>
              <li>
                <Link href="/solutions?tool=Claude" className="hover:text-emerald-400 transition-colors">
                  Anthropic Claude
                </Link>
              </li>
              <li>
                <Link href="/solutions?tool=Gemini" className="hover:text-emerald-400 transition-colors">
                  Google Gemini
                </Link>
              </li>
              <li>
                <Link href="/library" className="hover:text-emerald-400 transition-colors">
                  Kho yêu thích cá nhân
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 OfficeAI Hub. Phát triển nhằm tối ưu hóa năng suất người lao động Việt Nam.</p>
          <p className="flex items-center gap-1 text-slate-400">
            Dành tặng dân văn phòng với <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> và AI
          </p>
        </div>
      </div>
    </footer>
  );
}
