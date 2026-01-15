import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useRef } from 'react';

const products = [
  {
    id: 1,
    title: '高性能锂离子电池',
    description: '采用先进的锂离子技术，提供卓越的能量密度和功率输出',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_85c0e9ae-18a0-4d91-8223-f76877fbbece.jpg',
    features: ['高能量密度', '快速充电', '长续航'],
    icon: '🔋'
  },
  {
    id: 2,
    title: '智能电池管理系统',
    description: '集成智能BMS系统，实时监控电池状态，确保安全运行',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_cf2f8e38-f4b7-42a6-9834-75dc22e76875.jpg',
    features: ['实时监控', '智能保护', '数据分析'],
    icon: '🧠'
  },
  {
    id: 3,
    title: '定制化电池解决方案',
    description: '根据客户需求提供定制化设计，满足各种应用场景',
    image: 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_8aa34aeb-800f-45e5-b683-458d85f450b2.jpg',
    features: ['灵活定制', '专业服务', '快速交付'],
    icon: '⚙️'
  }
];

export default function Products() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.product-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fade-in');
              }, index * 150);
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
    <section id="products" ref={sectionRef} className="py-16 xl:py-24 bg-background">
      <div className="container mx-auto px-4 xl:px-8">
        {/* 标题区域 */}
        <div className="text-center space-y-4 mb-12 xl:mb-16">
          <h2 className="text-2xl xl:text-4xl font-bold">
            <span className="gradient-text">核心产品系列</span>
          </h2>
          <p className="text-sm xl:text-lg text-muted-foreground max-w-2xl mx-auto">
            为电动工具行业提供全方位的动力电池解决方案
          </p>
        </div>

        {/* 产品卡片网格 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 xl:gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="product-card opacity-0 group hover:shadow-hover transition-all duration-300 bg-card border-border overflow-hidden"
            >
              {/* 产品图片 */}
              <div className="relative h-48 xl:h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute top-4 right-4 w-12 h-12 xl:w-16 xl:h-16 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl xl:text-3xl">
                  {product.icon}
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-lg xl:text-xl text-foreground">{product.title}</CardTitle>
                <CardDescription className="text-sm xl:text-base text-muted-foreground">
                  {product.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs xl:text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
