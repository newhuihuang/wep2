import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getAllContactMessages, markMessageAsRead, deleteContactMessage } from '@/db/api';
import type { ContactMessage } from '@/types';
import { useToast } from '@/hooks/use-toast';
import PageMeta from '@/components/common/PageMeta';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const data = await getAllContactMessages();
      setMessages(data);
    } catch (error) {
      toast({
        title: '加载失败',
        description: '无法加载联系信息',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await markMessageAsRead(id);
      toast({ title: '标记成功', description: '已标记为已读' });
      loadMessages();
    } catch (error) {
      toast({
        title: '操作失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive'
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这条消息吗？')) return;

    try {
      await deleteContactMessage(id);
      toast({ title: '删除成功', description: '消息已删除' });
      loadMessages();
    } catch (error) {
      toast({
        title: '删除失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive'
      });
    }
  };

  const handleViewMessage = async (message: ContactMessage) => {
    setSelectedMessage(message);
    if (!message.is_read) {
      await handleMarkAsRead(message.id);
    }
  };

  return (
    <>
      <PageMeta title="联系信息 - 管理后台" description="查看和管理客户留言" />
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl xl:text-3xl font-bold gradient-text">联系信息</h1>
            <p className="text-muted-foreground mt-2">查看和管理客户留言</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>留言列表</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">加载中...</div>
              ) : messages.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">暂无留言</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>姓名</TableHead>
                      <TableHead>公司</TableHead>
                      <TableHead>联系方式</TableHead>
                      <TableHead>留言时间</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {messages.map((message) => (
                      <TableRow key={message.id}>
                        <TableCell className="font-medium">{message.name}</TableCell>
                        <TableCell>{message.company || '-'}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>📞 {message.phone}</div>
                            <div>✉️ {message.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {new Date(message.created_at).toLocaleString('zh-CN')}
                        </TableCell>
                        <TableCell>
                          <Badge variant={message.is_read ? 'secondary' : 'default'}>
                            {message.is_read ? '已读' : '未读'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewMessage(message)}
                          >
                            查看
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(message.id)}
                          >
                            删除
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>

        <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>留言详情</DialogTitle>
              <DialogDescription>
                来自 {selectedMessage?.name} 的留言
              </DialogDescription>
            </DialogHeader>
            {selectedMessage && (
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-muted-foreground">姓名</div>
                  <div>{selectedMessage.name}</div>
                </div>
                {selectedMessage.company && (
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">公司</div>
                    <div>{selectedMessage.company}</div>
                  </div>
                )}
                <div>
                  <div className="text-sm font-medium text-muted-foreground">电话</div>
                  <div>{selectedMessage.phone}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">邮箱</div>
                  <div>{selectedMessage.email}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">留言内容</div>
                  <div className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap">
                    {selectedMessage.message}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">留言时间</div>
                  <div>{new Date(selectedMessage.created_at).toLocaleString('zh-CN')}</div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </AdminLayout>
    </>
  );
}
