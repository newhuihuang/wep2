import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Header() {
  const { profile, signOut } = useAuth();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogout = async () => {
    await signOut();
    window.location.href = '/';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 xl:px-8">
        <div className="flex items-center justify-between h-16 xl:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 xl:w-10 xl:h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-base xl:text-lg">⚡</span>
            </div>
            <span className="text-base xl:text-xl font-bold gradient-text">XX新能源科技</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden xl:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              首页
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              产品系列
            </button>
            <button
              onClick={() => scrollToSection('advantages')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              技术优势
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              联系我们
            </button>
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-2">
            {profile ? (
              <>
                {profile.role === 'admin' && (
                  <Link to="/admin">
                    <Button variant="outline" size="sm">
                      管理后台
                    </Button>
                  </Link>
                )}
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  退出
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="outline" size="sm">
                  登录
                </Button>
              </Link>
            )}
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 glow-effect"
            >
              立即咨询
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

