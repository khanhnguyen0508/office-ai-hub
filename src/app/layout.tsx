import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HelperChatbox } from '@/components/chatbox/HelperChatbox';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: 'OfficeAI Hub - Cẩm Nang & Trợ Thủ AI Cho Dân Văn Phòng',
  description: 'Nền tảng cẩm nang và công cụ thực chiến 100% chuyên sâu vào năng suất văn phòng: Hàm Excel, email nhắc nợ, biên bản họp, slide thuyết trình chuẩn hóa.',
  keywords: ['AI văn phòng', 'Prompt văn phòng', 'Hàm Excel AI', 'Tự động hóa văn phòng', 'Office AI', 'Dynamic Prompt Builder'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-500 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <HelperChatbox />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
