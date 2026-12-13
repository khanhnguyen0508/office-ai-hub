<div align="center">

# 🚀 OfficeAI Hub
### Cẩm Nang & Trợ Thủ AI Thực Chiến Cho Dân Văn Phòng

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![CI Status](https://img.shields.io/github/actions/workflow/status/khanhnguyen0508/office-ai-hub/ci.yml?branch=main&style=for-the-badge&label=CI%20Quality%20Gate)](https://github.com/khanhnguyen0508/office-ai-hub/actions)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live_Demo-0070F3?style=for-the-badge&logo=vercel)](https://office-ai-hub-amber.vercel.app/)

<p align="center">
  <strong>Nền tảng cẩm nang và công cụ thực chiến 100% chuyên sâu vào năng suất văn phòng, giúp người đi làm tự động hóa các tác vụ lặp lại và gia tăng x3 hiệu suất mỗi ngày.</strong>
</p>

🌐 **Trải nghiệm trực tuyến ngay tại:** [https://office-ai-hub-amber.vercel.app/](https://office-ai-hub-amber.vercel.app/)

---

</div>

## 📖 Mục Lục
- [Vấn Đề & Giải Pháp](#-vấn-đề--giải-pháp)
- [Tính Năng Nổi Bật](#-tính-năng-nổi-bật)
- [Công Nghệ Sử Dụng](#-công-nghệ-sử-dụng)
- [Cài Đặt & Chạy Cục Bộ (Local Development)](#-cài-đặt--chạy-cục-bộ-local-development)
- [Cấu Trúc Thư Mục Dự Án](#-cấu-trúc-thư-mục-dự-án)
- [Quy Chuẩn Phát Triển Nhóm (CI/CD)](#-quy-chuẩn-phát-triển-nhóm-cicd)
- [Tác Giả & Bản Quyền](#-tác-giả--bản-quyền)

---

## 💡 Vấn Đề & Giải Pháp

* **Nỗi đau phổ biến:** Rất nhiều nhân viên văn phòng, học sinh/sinh viên và freelancer biết đến ChatGPT, Claude, Gemini nhưng không biết cách ra lệnh (prompting) sao cho chuẩn xác, mất hàng giờ tự sửa thủ công hoặc nhận về kết quả sáo rỗng.
* **Giải pháp từ OfficeAI Hub:**
  1. Cung cấp quy trình giải quyết vấn đề theo từng phòng ban nghiệp vụ (Kế toán, Nhân sự, Marketing, Bán hàng, Hành chính).
  2. Trang bị **Dynamic Prompt Builder**: Người dùng chỉ cần điền thông số form (ngành nghề, số liệu, giọng điệu), hệ thống tự động biên dịch thành câu lệnh Prompt chuẩn hóa và copy 1-click.

---

## ✨ Tính Năng Nổi Bật

### 1. 🎯 Dynamic Prompt Builder (Bộ Tùy Biến Prompt Động)
- Tự động sinh form theo cấu trúc biến số (`select`, `textarea`, `text`, `number`).
- **Live Preview thời gian thực:** Văn bản prompt được ráp nối và hiển thị tức thì khi người dùng gõ phím.
- **Tác vụ 1-Click:** Sao chép vào bộ nhớ tạm (kèm hiệu ứng pháo hoa confetti), nút mở nhanh trực tiếp trên **ChatGPT**, **Claude**, **Gemini**, và nút khôi phục mặc định.

### 2. 📋 Interactive Step-by-Step Workflow (Quy Trình Chuẩn)
- Lộ trình 3 bước chuẩn hóa kèm thanh tiến độ hoàn thành % có thể tích chọn.
- **Before & After Tab:** So sánh trực quan sự khác biệt về năng suất trước và sau khi ứng dụng AI.
- Mẹo thực chiến (*Pro Tips*) và lưu ý sai lầm thường gặp (*Common Mistakes*).

### 3. 🔍 Smart Solution Explorer (Bộ Lọc Đa Chiều)
- Lọc theo phòng ban: *Kế toán & Tài chính*, *Nhân sự & Đào tạo*, *Marketing & Nội dung*, *Kinh doanh & Bán hàng*, *Hành chính & Quản trị*.
- Lọc theo công cụ AI mục tiêu: *ChatGPT*, *Claude*, *Gemini*, *Copilot*.
- Lọc theo độ khó: *Cơ bản*, *Trung cấp*, *Nâng cao*.
- Tìm kiếm tức thì, tự động lưu trạng thái vào URL Query Params để dễ dàng chia sẻ liên kết.

### 4. 💖 Hybrid Bookmarks & My Library (Kho Yêu Thích Cá Nhân)
- Lưu trữ qua `localStorage` kết hợp đồng bộ API (`/api/bookmarks`) khi đăng nhập.
- Huy hiệu hiển thị số lượng giải pháp đã lưu theo thời gian thực trên thanh điều hướng.
- Quản lý danh sách, tìm kiếm trong kho cá nhân và tính năng **"Xuất toàn bộ Prompt"** chỉ bằng một chạm.

### 5. 🌐 Đa Ngôn Ngữ (i18n), PWA, Chatbox & Admin
- **Đa ngôn ngữ (`next-intl`):** Hỗ trợ chuyển đổi ngôn ngữ (`vi`, `en`, `zh`) qua `LanguageSwitcher`.
- **Trợ lý & Tìm kiếm nhanh:** Tích hợp `HelperChatbox` và `CommandPalette` (tìm kiếm nhanh giải pháp).
- **Xác thực & Quản trị:** Hỗ trợ đăng nhập (`/[locale]/login`), gửi đóng góp giải pháp (`/api/submissions`) và trang quản trị (`/[locale]/admin`).
- **PWA Ready:** Tích hợp `manifest.ts` và `ServiceWorkerRegister`.

### 6. 🛡️ Security & Performance Ready
- Tích hợp sẵn bộ HTTP Security Headers chuẩn bảo mật: `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, và `Content-Security-Policy`.
- Tích hợp sẵn `@vercel/analytics` và `@vercel/speed-insights` đo lường lưu lượng khách truy cập và hiệu năng thực tế.
- File cấu hình cơ sở dữ liệu Supabase PostgreSQL kèm Row Level Security (RLS) tại `supabase/schema.sql`.

---

## 🛠️ Công Nghệ Sử Dụng

| Lớp công nghệ | Công nghệ | Mục đích |
| :--- | :--- | :--- |
| **Framework** | [Next.js 14 (App Router)](https://nextjs.org/) | Kiến trúc SSR/SSG tối ưu SEO, định tuyến mạnh mẽ |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Đảm bảo an toàn kiểu dữ liệu và chất lượng mã nguồn |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) | Giao diện hiện đại, responsive, bảng màu Emerald/Cyan |
| **Icons** | [Lucide React](https://lucide.dev/) | Bộ biểu tượng vector nhẹ và sắc nét |
| **Analytics** | [Vercel Web Analytics](https://vercel.com/analytics) | Theo dõi số người truy cập, vị trí địa lý, thiết bị |
| **Effects** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) | Hiệu ứng chúc mừng khi copy prompt thành công |
| **CI/CD** | [GitHub Actions](https://github.com/features/actions) | Tự động Typecheck, Lint và Build mỗi khi có PR |
| **Hosting** | [Vercel Edge Network](https://vercel.com/) | Máy chủ phân phối toàn cầu, tự động triển khai liên tục |

---

## 💻 Cài Đặt & Chạy Cục Bộ (Local Development)

### Yêu cầu môi trường:
* **Node.js:** phiên bản `18.17.0` trở lên (Khuyến nghị Node.js 20 LTS).
* **Trình quản lý gói:** `npm` (hoặc `yarn` / `pnpm`).

### Các bước cài đặt:

1. **Clone repository về máy:**
   ```bash
   git clone https://github.com/khanhnguyen0508/office-ai-hub.git
   cd office-ai-hub
   ```

2. **Cài đặt các gói phụ thuộc:**
   ```bash
   npm install
   ```

3. **Khởi chạy máy chủ phát triển:**
   ```bash
   npm run dev
   ```
   Mở trình duyệt tại: [http://localhost:3000](http://localhost:3000)

4. **Kiểm tra chất lượng mã nguồn & Build:**
   ```bash
   # Kiểm tra lỗi TypeScript
   npm run typecheck

   # Kiểm tra chuẩn cú pháp ESLint
   npm run lint

   # Biên dịch bản sản xuất
   npm run build
   ```

---

## 📁 Cấu Trúc Thư Mục Dự Án

```
office-ai-hub/
├── .github/
│   ├── workflows/
│   │   └── ci.yml               # Pipeline tự động kiểm tra code trên GitHub Actions
│   └── pull_request_template.md # Mẫu checklist khi tạo Pull Request
├── src/
│   ├── app/                     # Next.js App Router (Layout, Page, Solutions, Library)
│   ├── components/              # UI Components (Navbar, Footer, PromptBuilder, Workflow...)
│   ├── data/                    # Dữ liệu tình huống văn phòng & phòng ban
│   ├── lib/                     # Utilities & LocalStorage Bookmark Store
│   └── types/                   # TypeScript interfaces & types
├── supabase/
│   └── schema.sql               # Script tạo bảng và Row Level Security cho Supabase
├── CONTRIBUTING.md               # Quy chuẩn làm việc nhóm & phân nhánh Git
├── next.config.mjs              # Cấu hình Next.js & HTTP Security Headers
├── tailwind.config.ts           # Cấu hình bảng màu & typography
└── package.json
```

---

## 👥 Quy Chuẩn Phát Triển Nhóm (CI/CD)

Dự án áp dụng mô hình **GitHub Flow tinh gọn**:
* ❌ **Tuyệt đối không push code trực tiếp lên nhánh `main`.**
* Mọi tính năng mới được tạo nhánh riêng: `feat/ten-tinh-nang`, sửa lỗi: `fix/ten-loi`.
* Tạo **Pull Request (PR)** để hệ thống GitHub Actions tự động kiểm tra TypeCheck & Build trước khi được duyệt merge vào `main`.
* Xem chi tiết hướng dẫn tại: 👉 **[CONTRIBUTING.md](CONTRIBUTING.md)**

---

## 👨‍💻 Tác Giả & Bản Quyền

* **Tác giả:** [Khanh Nguyen](https://github.com/khanhnguyen0508)
* **Bản quyền:** Phát hành theo giấy phép [MIT License](LICENSE). Dự án được xây dựng với mục tiêu nâng cao năng suất làm việc cho cộng đồng người lao động Việt Nam.
