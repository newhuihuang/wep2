export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

// 用户角色
export type UserRole = 'user' | 'admin';

// 产品状态
export type ProductStatus = 'active' | 'inactive';

// 新闻状态
export type NewsStatus = 'draft' | 'published';

// 用户配置
export interface Profile {
  id: string;
  username: string;
  email: string | null;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

// 产品
export interface Product {
  id: string;
  title: string;
  description: string;
  icon: string;
  image_url: string;
  features: string[];
  status: ProductStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

// 技术优势
export interface Advantage {
  id: string;
  title: string;
  description: string;
  icon: string;
  image_url: string;
  stats_value: string;
  stats_unit: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

// 新闻
export interface News {
  id: string;
  title: string;
  summary: string;
  content: string;
  cover_image: string;
  author_id: string | null;
  status: NewsStatus;
  published_at: string | null;
  views: number;
  created_at: string;
  updated_at: string;
}

// 联系信息
export interface ContactMessage {
  id: string;
  name: string;
  company: string | null;
  phone: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

// 网站配置
export interface SiteConfig {
  id: string;
  key: string;
  value: string;
  description: string | null;
  updated_at: string;
}
