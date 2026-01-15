import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllProducts, getAllNews, getAllContactMessages } from '@/db/api';
import PageMeta from '@/components/common/PageMeta';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    news: 0,
    messages: 0,
    unreadMessages: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [products, news, messages] = await Promise.all([
        getAllProducts(),
        getAllNews(),
        getAllContactMessages()
      ]);

      setStats({
        products: products.length,
        news: news.length,
        messages: messages.length,
        unreadMessages: messages.filter(m => !m.is_read).length
      });
    } catch (error) {
      console.error('加载统计数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: '产品总数',
      value: stats.products,
      icon: '🔋',
      color: 'text-primary'
    },
    {
      title: '新闻文章',
      value: stats.news,
      icon: '📰',
      color: 'text-accent'
    },
    {
      title: '联系信息',
      value: stats.messages,
      icon: '💬',
      color: 'text-chart-3'
    },
    {
      title: '未读消息',
      value: stats.unreadMessages,
      icon: '🔔',
      color: 'text-destructive'
    }
  ];

  return (
    <>
      <PageMeta title="管理后台 - XX新能源科技" description="XX新能源科技管理后台仪表盘" />
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl xl:text-3xl font-bold gradient-text">仪表盘</h1>
            <p className="text-muted-foreground mt-2">欢迎回到管理后台</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="pb-2">
                    <div className="h-4 bg-muted rounded w-20" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-8 bg-muted rounded w-16" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
              {statCards.map((card) => (
                <Card key={card.title} className="hover:shadow-hover transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className={`text-3xl font-bold ${card.color}`}>
                        {card.value}
                      </div>
                      <div className="text-4xl">{card.icon}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>快速操作</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <a
                  href="/admin/products"
                  className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="text-2xl mb-2">🔋</div>
                  <div className="font-medium">管理产品</div>
                  <div className="text-sm text-muted-foreground">添加或编辑产品信息</div>
                </a>
                <a
                  href="/admin/news"
                  className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="text-2xl mb-2">📰</div>
                  <div className="font-medium">发布新闻</div>
                  <div className="text-sm text-muted-foreground">创建新的新闻文章</div>
                </a>
                <a
                  href="/admin/messages"
                  className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="text-2xl mb-2">💬</div>
                  <div className="font-medium">查看留言</div>
                  <div className="text-sm text-muted-foreground">
                    {stats.unreadMessages > 0 ? `${stats.unreadMessages} 条未读` : '暂无未读'}
                  </div>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </>
  );
}
