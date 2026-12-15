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
-- use_case_id la TEXT (khong FK) vi id use case hien duoc quan ly trong code
-- (uc-1, uc-2...) chu khong phai UUID trong DB. Neu sau nay chuyen content
-- sang Supabase, can migration lai sang UUID + FK.
CREATE TABLE IF NOT EXISTS public.user_bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL, -- Liên kết auth.users(id) của Supabase
  use_case_id TEXT NOT NULL,
  custom_variables JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, use_case_id)
);

-- Migration cho DB da ton tai (cot cu la UUID + FK toi use_cases):
--   ALTER TABLE public.user_bookmarks
--     DROP CONSTRAINT IF EXISTS user_bookmarks_use_case_id_fkey;
--   ALTER TABLE public.user_bookmarks
--     ALTER COLUMN use_case_id TYPE TEXT;
--   ALTER TABLE public.user_bookmarks
--     ALTER COLUMN use_case_id SET NOT NULL;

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


-- ==========================================
-- 4. Bảng Profiles & Phân quyền (RBAC)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Helper function kiểm tra quyền admin (SECURITY DEFINER để tránh đệ quy RLS)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger tự động tạo profile khi user đăng ký qua Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    'user'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Policies cho profiles
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can manage all profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin());

-- Column-level hardening: chan user tu doi `role` (hoac `id`) qua anon key.
-- Quyen UPDATE chi con tren cac cot khong nhay cam; thay doi role chi thuc
-- hien qua service_role (admin API) hoac Supabase dashboard.
REVOKE UPDATE ON public.profiles FROM authenticated;
REVOKE UPDATE ON public.profiles FROM anon;
GRANT UPDATE (email, full_name, avatar_url, updated_at)
  ON public.profiles TO authenticated;

-- ==========================================
-- 5. Policies bổ sung cho Categories & Use Cases (Admin CRUD)
-- ==========================================
CREATE POLICY "Admins can manage categories"
  ON public.categories FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can manage use_cases"
  ON public.use_cases FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==========================================
-- 6. Bảng Submissions (Đóng góp Use Case từ người dùng)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  category_slug TEXT NOT NULL,
  description TEXT NOT NULL,
  prompt_template TEXT,
  ai_tools TEXT[] DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create submissions"
  ON public.submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view their own submissions"
  ON public.submissions FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admins can manage all submissions"
  ON public.submissions FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==========================================
-- 7. Bảng Analytics Events
-- ==========================================
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL,
  use_case_id TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert analytics events"
  ON public.analytics_events FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view analytics events"
  ON public.analytics_events FOR SELECT
  USING (public.is_admin());

-- ==========================================
-- 8. Bảng Trending Prompts (Prompt vui vẻ / hot)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.trending_prompts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  prompt_text TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  target_tool VARCHAR(50) DEFAULT 'ChatGPT',
  source_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected')),
  likes_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.trending_prompts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published trending prompts are viewable by everyone"
  ON public.trending_prompts FOR SELECT
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Admins can manage all trending prompts"
  ON public.trending_prompts FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==========================================
-- 9. Grants (BAT BUOC chay kem schema)
-- ==========================================
-- RLS chi la lop phan quyen hang; thieu GRANT thi PostgREST
-- tra loi "42501 permission denied for table ..." va moi API
-- doc/ghi Supabase deu that bai. Chay block nay tren DB da ton tai.
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- categories & use_cases: public doc, admin ghi (RLS da chan write)
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT SELECT ON public.use_cases TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.use_cases TO authenticated;

-- bookmarks: chi user da login
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_bookmarks TO authenticated;

-- profiles: user doc profile cua minh; UPDATE cot da grant rieng o muc 4
GRANT SELECT ON public.profiles TO authenticated;

-- submissions: public submit (ke ca chua login), admin quan ly
GRANT INSERT ON public.submissions TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.submissions TO authenticated;

-- analytics_events: public insert (tracking), admin doc
GRANT INSERT ON public.analytics_events TO anon, authenticated;
GRANT SELECT ON public.analytics_events TO authenticated;

-- trending_prompts: public doc ban published (RLS loc status), admin ghi
GRANT SELECT ON public.trending_prompts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.trending_prompts TO authenticated;

-- service_role bypass RLS nhung van can table privileges
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
