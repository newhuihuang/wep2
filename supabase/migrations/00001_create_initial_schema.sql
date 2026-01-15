-- 创建用户角色枚举
CREATE TYPE public.user_role AS ENUM ('user', 'admin');

-- 创建产品状态枚举
CREATE TYPE public.product_status AS ENUM ('active', 'inactive');

-- 创建新闻状态枚举
CREATE TYPE public.news_status AS ENUM ('draft', 'published');

-- 创建用户配置表
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  email text,
  phone text,
  role user_role NOT NULL DEFAULT 'user',
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建产品表
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  image_url text NOT NULL,
  features jsonb NOT NULL DEFAULT '[]',
  status product_status NOT NULL DEFAULT 'active',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建技术优势表
CREATE TABLE public.advantages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  image_url text NOT NULL,
  stats_value text NOT NULL,
  stats_unit text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建新闻表
CREATE TABLE public.news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL,
  content text NOT NULL,
  cover_image text NOT NULL,
  author_id uuid REFERENCES public.profiles(id),
  status news_status NOT NULL DEFAULT 'draft',
  published_at timestamptz,
  views int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建联系信息表
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- 创建网站配置表
CREATE TABLE public.site_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  description text,
  updated_at timestamptz DEFAULT now()
);

-- 创建索引
CREATE INDEX idx_products_status ON public.products(status);
CREATE INDEX idx_products_sort_order ON public.products(sort_order);
CREATE INDEX idx_advantages_sort_order ON public.advantages(sort_order);
CREATE INDEX idx_news_status ON public.news(status);
CREATE INDEX idx_news_published_at ON public.news(published_at);
CREATE INDEX idx_contact_messages_is_read ON public.contact_messages(is_read);
CREATE INDEX idx_contact_messages_created_at ON public.contact_messages(created_at);

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 为需要的表添加更新时间触发器
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_advantages_updated_at BEFORE UPDATE ON public.advantages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_news_updated_at BEFORE UPDATE ON public.news
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_config_updated_at BEFORE UPDATE ON public.site_config
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 创建用户同步函数（第一个用户为管理员）
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  INSERT INTO public.profiles (id, username, email, phone, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.email,
    NEW.phone,
    CASE WHEN user_count = 0 THEN 'admin'::public.user_role ELSE 'user'::public.user_role END
  );
  RETURN NEW;
END;
$$;

-- 创建用户确认触发器
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();

-- 创建管理员检查函数
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- 启用 RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advantages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;

-- Profiles 策略
CREATE POLICY "管理员可以查看所有用户" ON public.profiles
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "用户可以查看自己的信息" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "用户可以更新自己的信息（除角色外）" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

CREATE POLICY "管理员可以更新所有用户信息" ON public.profiles
  FOR UPDATE TO authenticated USING (is_admin(auth.uid()));

-- Products 策略
CREATE POLICY "所有人可以查看已激活的产品" ON public.products
  FOR SELECT USING (status = 'active');

CREATE POLICY "管理员可以管理所有产品" ON public.products
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Advantages 策略
CREATE POLICY "所有人可以查看技术优势" ON public.advantages
  FOR SELECT USING (true);

CREATE POLICY "管理员可以管理技术优势" ON public.advantages
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- News 策略
CREATE POLICY "所有人可以查看已发布的新闻" ON public.news
  FOR SELECT USING (status = 'published');

CREATE POLICY "管理员可以管理所有新闻" ON public.news
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Contact Messages 策略
CREATE POLICY "任何人可以提交联系信息" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "管理员可以查看所有联系信息" ON public.contact_messages
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "管理员可以更新联系信息" ON public.contact_messages
  FOR UPDATE TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "管理员可以删除联系信息" ON public.contact_messages
  FOR DELETE TO authenticated USING (is_admin(auth.uid()));

-- Site Config 策略
CREATE POLICY "所有人可以查看网站配置" ON public.site_config
  FOR SELECT USING (true);

CREATE POLICY "管理员可以管理网站配置" ON public.site_config
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- 创建公开视图
CREATE VIEW public_profiles AS
  SELECT id, username, role, avatar_url FROM profiles;