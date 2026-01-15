import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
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

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 xl:pt-20"
      style={{
        backgroundImage: `url('https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_a50680eb-6036-493e-80c8-7504c99d27b5.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 深色遮罩层 */}
      <div className="absolute inset-0 bg-background/90" />

      {/* 装饰性几何元素 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 xl:w-64 xl:h-64 border border-primary/20 rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 xl:w-80 xl:h-80 border border-accent/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* 内容区域 */}
      <div className="container relative z-10 mx-auto px-4 xl:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6 xl:space-y-8">
          {/* 主标题 */}
          <h1 className="text-3xl xl:text-6xl font-bold leading-tight">
            <span className="gradient-text">XX新能源科技</span>
            <br />
            <span className="text-foreground">引领电动工具动力电池新时代</span>
          </h1>

          {/* 副标题 */}
          <p className="text-base xl:text-xl text-muted-foreground max-w-2xl mx-auto">
            专注于高性能、高安全性的电动工具动力电池解决方案
          </p>

          {/* 特性标签 */}
          <div className="flex flex-wrap justify-center gap-3 xl:gap-4">
            <div className="px-4 py-2 bg-card border border-primary/30 rounded-full">
              <span className="text-xs xl:text-sm text-primary font-medium">⚡ 高能量密度</span>
            </div>
            <div className="px-4 py-2 bg-card border border-accent/30 rounded-full">
              <span className="text-xs xl:text-sm text-accent font-medium">🛡️ 安全可靠</span>
            </div>
            <div className="px-4 py-2 bg-card border border-primary/30 rounded-full">
              <span className="text-xs xl:text-sm text-primary font-medium">🔋 长循环寿命</span>
            </div>
          </div>

          {/* CTA按钮 */}
          <div className="flex flex-col xl:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-effect text-sm xl:text-base"
            >
              了解更多
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground text-sm xl:text-base"
            >
              联系我们
            </Button>
          </div>
        </div>
      </div>

      {/* 滚动提示 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
