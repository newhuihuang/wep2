import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useRef } from 'react';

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

        {/* CTA区域 */}
        <Card className="bg-gradient-to-r from-card to-secondary border-primary/30 overflow-hidden">
          <CardContent className="p-8 xl:p-12">
            <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
              <div className="flex-1 space-y-3 text-center xl:text-left">
                <h3 className="text-xl xl:text-2xl font-bold text-foreground">
                  准备好开始合作了吗？
                </h3>
                <p className="text-sm xl:text-base text-muted-foreground">
                  立即联系我们，获取专业的电池解决方案和技术支持
                </p>
              </div>
              <div className="flex flex-col xl:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-effect"
                >
                  获取报价
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                >
                  预约参观
                </Button>
              </div>
            </div>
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
