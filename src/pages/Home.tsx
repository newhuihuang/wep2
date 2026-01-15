import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import Hero from '@/components/home/Hero';
import Products from '@/components/home/Products';
import Advantages from '@/components/home/Advantages';
import Contact from '@/components/home/Contact';
import PageMeta from '@/components/common/PageMeta';

export default function Home() {
  return (
    <>
      <PageMeta
        title="XX新能源科技 - 引领电动工具动力电池新时代"
        description="专注于高性能、高安全性的电动工具动力电池解决方案，提供锂离子电池、智能电池管理系统和定制化电池方案"
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Products />
          <Advantages />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
