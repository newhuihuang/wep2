import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useRef } from 'react';

const advantages = [
  {
    id: 1,
    title: '高能量密度技术',
    description: '采用最新一代电芯技术，能量密度提升30%，为电动工具提供更持久的动力支持',
    icon: '⚡',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_e91bf1d7-8f30-40be-bd0b-cb391c86cc78.jpg',
    stats: { value: '260', unit: 'Wh/kg' }
  },
  {
    id: 2,
    title: '智能温控系统',
    description: '集成先进的热管理系统，实时监控温度变化，确保电池在最佳工作温度范围内运行',
    icon: '🌡️',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_69d2e28a-f3c9-441a-b885-1e3065e703a0.jpg',
    stats: { value: '±2', unit: '°C' }
  },
  {
    id: 3,
    title: '长循环寿命设计',
    description: '优化的电池结构设计和材料配方，循环寿命超过2000次，降低使用成本',
    icon: '🔄',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_85c0e9ae-18a0-4d91-8223-f76877fbbece.jpg',
    stats: { value: '2000+', unit: '次' }
  },
  {
    id: 4,
    title: '安全防护机制',
    description: '多重安全保护设计，包括过充、过放、短路、过温保护，确保使用安全',
    icon: '🛡️',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_cf2f8e38-f4b7-42a6-9834-75dc22e76875.jpg',
    stats: { value: '8', unit: '重保护' }
  }
];

export default function Advantages() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.advantage-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-slide-in');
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
    <section id="advantages" ref={sectionRef} className="py-16 xl:py-24 bg-card">
      <div className="container mx-auto px-4 xl:px-8">
        {/* 标题区域 */}
        <div className="text-center space-y-4 mb-12 xl:mb-16">
          <h2 className="text-2xl xl:text-4xl font-bold">
            <span className="gradient-text">我们的优势</span>
          </h2>
          <p className="text-sm xl:text-lg text-muted-foreground max-w-2xl mx-auto">
            领先的技术实力，为客户创造更大价值
          </p>
        </div>

        {/* 优势网格 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 xl:gap-8">
          {advantages.map((advantage, index) => (
            <Card
              key={advantage.id}
              className={`advantage-card opacity-0 group hover:shadow-hover transition-all duration-300 bg-background border-border overflow-hidden ${
                index % 2 === 0 ? 'xl:translate-x-0' : 'xl:translate-x-0'
              }`}
            >
              <CardContent className="p-0">
                <div className="flex flex-col xl:flex-row">
                  {/* 图片区域 */}
                  <div className="relative w-full xl:w-1/3 h-48 xl:h-auto overflow-hidden">
                    <img
                      src={advantage.image}
                      alt={advantage.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/50" />
                  </div>

                  {/* 内容区域 */}
                  <div className="flex-1 p-6 xl:p-8 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 xl:w-12 xl:h-12 bg-primary/20 rounded-lg flex items-center justify-center text-xl xl:text-2xl">
                          {advantage.icon}
                        </div>
                        <h3 className="text-lg xl:text-xl font-bold text-foreground">{advantage.title}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-xl xl:text-2xl font-bold gradient-accent-text">
                          {advantage.stats.value}
                        </div>
                        <div className="text-xs text-muted-foreground">{advantage.stats.unit}</div>
                      </div>
                    </div>
                    <p className="text-sm xl:text-base text-muted-foreground leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 统计数据 */}
        <div className="mt-12 xl:mt-16 grid grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
          <div className="text-center space-y-2">
            <div className="text-3xl xl:text-4xl font-bold gradient-text">10+</div>
            <div className="text-xs xl:text-sm text-muted-foreground">年行业经验</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl xl:text-4xl font-bold gradient-text">500+</div>
            <div className="text-xs xl:text-sm text-muted-foreground">合作客户</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl xl:text-4xl font-bold gradient-text">50+</div>
            <div className="text-xs xl:text-sm text-muted-foreground">专利技术</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl xl:text-4xl font-bold gradient-text">99.9%</div>
            <div className="text-xs xl:text-sm text-muted-foreground">客户满意度</div>
          </div>
        </div>
      </div>
    </section>
  );
}
