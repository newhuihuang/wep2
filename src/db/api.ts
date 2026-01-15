import { supabase } from './supabase';
import type { Product, Advantage, News, ContactMessage, SiteConfig, Profile } from '@/types';

// ==================== 产品相关 ====================

// 获取所有激活的产品
export const getActiveProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 获取所有产品（管理员）
export const getAllProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 创建产品
export const createProduct = async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> => {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('创建产品失败');
  return data;
};

// 更新产品
export const updateProduct = async (id: string, updates: Partial<Product>): Promise<Product> => {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('更新产品失败');
  return data;
};

// 删除产品
export const deleteProduct = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// ==================== 技术优势相关 ====================

// 获取所有技术优势
export const getAllAdvantages = async (): Promise<Advantage[]> => {
  const { data, error } = await supabase
    .from('advantages')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 创建技术优势
export const createAdvantage = async (advantage: Omit<Advantage, 'id' | 'created_at' | 'updated_at'>): Promise<Advantage> => {
  const { data, error } = await supabase
    .from('advantages')
    .insert(advantage)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('创建技术优势失败');
  return data;
};

// 更新技术优势
export const updateAdvantage = async (id: string, updates: Partial<Advantage>): Promise<Advantage> => {
  const { data, error } = await supabase
    .from('advantages')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('更新技术优势失败');
  return data;
};

// 删除技术优势
export const deleteAdvantage = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('advantages')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// ==================== 新闻相关 ====================

// 获取已发布的新闻列表
export const getPublishedNews = async (limit = 10, offset = 0): Promise<News[]> => {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 获取新闻详情
export const getNewsById = async (id: string): Promise<News | null> => {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
};

// 增加新闻浏览量
export const incrementNewsViews = async (id: string): Promise<void> => {
  const { error } = await supabase.rpc('increment_news_views', { news_id: id });
  if (error) console.error('增加浏览量失败:', error);
};

// 获取所有新闻（管理员）
export const getAllNews = async (): Promise<News[]> => {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 创建新闻
export const createNews = async (news: Omit<News, 'id' | 'created_at' | 'updated_at' | 'views'>): Promise<News> => {
  const { data, error } = await supabase
    .from('news')
    .insert(news)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('创建新闻失败');
  return data;
};

// 更新新闻
export const updateNews = async (id: string, updates: Partial<News>): Promise<News> => {
  const { data, error } = await supabase
    .from('news')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('更新新闻失败');
  return data;
};

// 删除新闻
export const deleteNews = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('news')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// ==================== 联系信息相关 ====================

// 提交联系信息
export const submitContactMessage = async (message: Omit<ContactMessage, 'id' | 'created_at' | 'is_read'>): Promise<ContactMessage> => {
  const { data, error } = await supabase
    .from('contact_messages')
    .insert(message)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('提交联系信息失败');
  return data;
};

// 获取所有联系信息（管理员）
export const getAllContactMessages = async (): Promise<ContactMessage[]> => {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 标记为已读
export const markMessageAsRead = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', id);

  if (error) throw error;
};

// 删除联系信息
export const deleteContactMessage = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('contact_messages')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// ==================== 网站配置相关 ====================

// 获取所有配置
export const getAllSiteConfig = async (): Promise<SiteConfig[]> => {
  const { data, error } = await supabase
    .from('site_config')
    .select('*')
    .order('key', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 获取单个配置
export const getSiteConfigByKey = async (key: string): Promise<string | null> => {
  const { data, error } = await supabase
    .from('site_config')
    .select('value')
    .eq('key', key)
    .maybeSingle();

  if (error) throw error;
  return data?.value || null;
};

// 更新配置
export const updateSiteConfig = async (key: string, value: string): Promise<void> => {
  const { error } = await supabase
    .from('site_config')
    .update({ value })
    .eq('key', key);

  if (error) throw error;
};

// ==================== 用户相关 ====================

// 获取所有用户（管理员）
export const getAllProfiles = async (): Promise<Profile[]> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// 更新用户角色
export const updateUserRole = async (id: string, role: 'user' | 'admin'): Promise<void> => {
  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', id);

  if (error) throw error;
};

// 获取当前用户信息
export const getCurrentProfile = async (): Promise<Profile | null> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (error) throw error;
  return data;
};