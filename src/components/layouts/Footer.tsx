export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 xl:px-8 py-8 xl:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* 公司简介 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">⚡</span>
              </div>
              <span className="text-lg font-bold gradient-text">XX新能源科技</span>
            </div>
            <p className="text-sm text-muted-foreground">
              专注于电动工具动力电池领域的新能源科技公司，致力于为全球客户提供高性能、高安全性的电池解决方案。
            </p>
          </div>

          {/* 快速链接 */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-foreground">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  首页
                </a>
              </li>
              <li>
                <a href="#products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  产品系列
                </a>
              </li>
              <li>
                <a href="#advantages" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  技术优势
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  联系我们
                </a>
              </li>
            </ul>
          </div>

          {/* 联系信息 */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-foreground">联系方式</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                <span className="text-primary">📞</span> 电话：400-XXX-XXXX
              </li>
              <li className="text-sm text-muted-foreground">
                <span className="text-primary">✉️</span> 邮箱：info@xxenergy.com
              </li>
              <li className="text-sm text-muted-foreground">
                <span className="text-primary">📍</span> 地址：深圳市南山区科技园XXX路XXX号
              </li>
            </ul>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 XX新能源科技有限公司. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  );
}
