import { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    slug: 'ke-toan-tai-chinh',
    name: 'Kế toán & Tài chính',
    iconName: 'Calculator',
    description: 'Xử lý hàm Excel phức tạp, dọn dẹp số liệu, phân tích dòng tiền và đối soát hóa đơn.',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'cat-2',
    slug: 'nhan-su-tuyen-dung',
    name: 'Nhân sự & Đào tạo',
    iconName: 'Users',
    description: 'Soạn thảo JD chuẩn SEO, sàng lọc CV ứng viên, xây dựng kịch bản phỏng vấn và email chào mừng.',
    badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200'
  },
  {
    id: 'cat-3',
    slug: 'marketing-truyen-thong',
    name: 'Marketing & Nội dung',
    iconName: 'Megaphone',
    description: 'Lên ý tưởng chiến dịch, viết bài Facebook/LinkedIn, email newsletter và kịch bản video ngắn.',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200'
  },
  {
    id: 'cat-4',
    slug: 'kinh-doanh-ban-hang',
    name: 'Kinh doanh & Bán hàng',
    iconName: 'Briefcase',
    description: 'Soạn email chào hàng B2B, xử lý từ chối của khách, kịch bản chốt deal và thư nhắc công nợ khéo léo.',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'cat-5',
    slug: 'hanh-chinh-van-phong',
    name: 'Hành chính & Quản trị',
    iconName: 'FileText',
    description: 'Tóm tắt biên bản họp thành Action Plan, trích xuất điểm chính hợp đồng và lập dàn ý slide thuyết trình.',
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-200'
  }
];
