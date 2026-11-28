-- ==========================================
-- OfficeAI Hub - Supabase PostgreSQL Schema
-- ==========================================

-- 1. Bảng categories (Phòng ban / Lĩnh vực)
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  icon_name VARCHAR(100) NOT NULL,
  description TEXT,
  badge_color VARCHAR(100),
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Bảng use_cases (Tình huống giải pháp)
CREATE TABLE IF NOT EXISTS public.use_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(150) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  category_slug VARCHAR(100) NOT NULL,
  summary TEXT NOT NULL,
  target_tool VARCHAR(50) NOT NULL, -- ChatGPT, Claude, Gemini, Copilot
  difficulty VARCHAR(50) DEFAULT 'Cơ bản',
  estimated_time VARCHAR(50) DEFAULT '3 phút',
  tags TEXT[] DEFAULT '{}',
  benefits TEXT[] DEFAULT '{}',
  workflow JSONB NOT NULL DEFAULT '[]',
  prompt_template JSONB NOT NULL,
  before_after JSONB,
  common_mistakes TEXT[] DEFAULT '{}',
  copy_count INT DEFAULT 0,
  likes_count INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Bảng user_bookmarks (Kho yêu thích cá nhân)
CREATE TABLE IF NOT EXISTS public.user_bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL, -- Liên kết auth.users(id) của Supabase
  use_case_id UUID REFERENCES public.use_cases(id) ON DELETE CASCADE,
  custom_variables JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, use_case_id)
);

-- Row Level Security (RLS)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.use_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_bookmarks ENABLE ROW LEVEL SECURITY;

-- Cho phép mọi người đọc categories & use_cases công khai
CREATE POLICY "Public categories are viewable by everyone." 
  ON public.categories FOR SELECT USING (true);

CREATE POLICY "Public use_cases are viewable by everyone." 
  ON public.use_cases FOR SELECT USING (true);

-- User chỉ đọc & ghi bookmark của chính mình
CREATE POLICY "Users can manage their own bookmarks." 
  ON public.user_bookmarks FOR ALL 
  USING (auth.uid() = user_id) 
  WITH CHECK (auth.uid() = user_id);
