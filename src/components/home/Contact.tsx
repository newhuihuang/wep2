import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef, useState } from 'react';
import { submitContactMessage } from '@/db/api';
import { useToast } from '@/hooks/use-toast';

const contactInfo = [
  {
    id: 1,
    icon: '📞',
    title: '联系电话',
    content: '400-XXX-XXXX',
    description: '工作日 9:00-18:00'
  },
  {
    id: 2,
    icon: '✉️',
    title: '电子邮箱',
    content: 'info@xxenergy.com',
    description: '24小时内回复'
  },
  {
    id: 3,
    icon: '📍',
    title: '公司地址',
    content: '深圳市南山区科技园XXX路XXX号',
    description: '欢迎预约参观'
  },
  {
    id: 4,
    icon: '💬',
    title: '在线咨询',
    content: '微信客服',
    description: '扫码添加客服'
  }
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.contact-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fade-in');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      toast({
        title: '提交失败',
        description: '请填写所有必填项',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    try {
      await submitContactMessage({
        name: formData.name,
        company: formData.company || null,
        phone: formData.phone,
        email: formData.email,
        message: formData.message
      });

      toast({
        title: '提交成功',
        description: '我们会尽快与您联系'
      });

      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: '提交失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 xl:py-24 bg-background relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 xl:w-96 xl:h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 xl:w-96 xl:h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 xl:px-8">
        {/* 标题区域 */}
        <div className="text-center space-y-4 mb-12 xl:mb-16">
          <h2 className="text-2xl xl:text-4xl font-bold">
            <span className="gradient-text">立即联系我们</span>
          </h2>
          <p className="text-sm xl:text-lg text-muted-foreground max-w-2xl mx-auto">
            我们的专业团队随时为您提供咨询服务
          </p>
        </div>

        {/* 联系方式网格 */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 xl:gap-6 mb-12 xl:mb-16">
          {contactInfo.map((info) => (
            <Card
              key={info.id}
              className="contact-card opacity-0 group hover:shadow-hover transition-all duration-300 bg-card border-border"
            >
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 xl:w-16 xl:h-16 bg-primary/20 rounded-full flex items-center justify-center text-2xl xl:text-3xl mx-auto group-hover:scale-110 transition-transform">
                  {info.icon}
                </div>
                <h3 className="text-base xl:text-lg font-semibold text-foreground">{info.title}</h3>
                <p className="text-sm xl:text-base text-primary font-medium">{info.content}</p>
                <p className="text-xs xl:text-sm text-muted-foreground">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 联系表单 */}
        <Card className="max-w-3xl mx-auto bg-card border-border">
          <CardContent className="p-6 xl:p-8">
            <h3 className="text-xl xl:text-2xl font-bold text-foreground mb-6">在线留言</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">姓名 *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入您的姓名"
                    disabled={loading}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">公司</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="请输入公司名称（选填）"
                    disabled={loading}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">电话 *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="请输入联系电话"
                    disabled={loading}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱 *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="请输入电子邮箱"
                    disabled={loading}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">留言内容 *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="请描述您的需求或问题"
                  rows={5}
                  disabled={loading}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-effect"
                disabled={loading}
              >
                {loading ? '提交中...' : '提交留言'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* 工作时间提示 */}
        <div className="mt-8 xl:mt-12 text-center">
          <p className="text-xs xl:text-sm text-muted-foreground">
            ⏰ 工作时间：周一至周五 9:00-18:00 | 周末及节假日请通过邮件联系
          </p>
        </div>
      </div>
    </section>
  );
}
