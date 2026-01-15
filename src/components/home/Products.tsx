import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useRef, useState } from 'react';
import { getActiveProducts } from '@/db/api';
import type { Product } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function Products() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getActiveProducts();
      setProducts(data);
    } catch (error) {
      console.error('加载产品失败:', error);
    } finally {
      setLoading(false);
    }
  };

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
  }, [loading]);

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
        {loading ? (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 xl:gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 xl:h-64 w-full bg-muted" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 bg-muted" />
                  <Skeleton className="h-4 w-full bg-muted" />
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-20 bg-muted" />
                    <Skeleton className="h-6 w-20 bg-muted" />
                    <Skeleton className="h-6 w-20 bg-muted" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">暂无产品信息</div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 xl:gap-8">
            {products.map((product) => (
              <Card
                key={product.id}
                className="product-card opacity-0 group hover:shadow-hover transition-all duration-300 bg-card border-border overflow-hidden"
              >
                {/* 产品图片 */}
                <div className="relative h-48 xl:h-64 overflow-hidden">
                  <img
                    src={product.image_url}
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
        )}
      </div>
    </section>
  );
}
