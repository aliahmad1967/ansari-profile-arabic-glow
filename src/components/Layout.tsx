
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronUp } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'الرئيسية' },
    { path: '/about', label: 'عنّي' },
    { path: '/portfolio', label: 'المشاريع' },
    { path: '/books', label: 'كتبي' }, // New item
    { path: '/services', label: 'الخدمات' },
    { path: '/contact', label: 'اتصل بي' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-ansari-black flex flex-col">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-ansari-black/90 backdrop-blur-md shadow-lg shadow-ansari-green/10' : 'bg-ansari-black'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            <Link to="/" className="flex items-center">
              <div className="relative h-16 w-auto hover-glow group">
                <div className="absolute -inset-2 bg-gradient-to-r from-ansari-green/20 to-ansari-blue/20 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-all duration-300 animate-pulse-light"></div>
                <img
                  src="/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png"
                  alt="الأنصاري"
                  className="h-full w-auto object-contain relative z-10 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 md:space-x-reverse">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            
            {/* Mobile Navigation Button */}
            <button
              className="md:hidden text-ansari-white focus:outline-none focus:ring-2 focus:ring-ansari-green rounded-md p-2 hover:bg-ansari-darkgray"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden pt-2 pb-4 flex flex-col space-y-3 animate-fade-in border-t border-ansari-green/20 mt-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link block text-right py-3 px-4 rounded-md ${location.pathname === item.path ? 'active bg-ansari-darkgray' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>
      
      <main className="flex-1">{children}</main>
      
      {/* Scroll to top button */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 h-12 w-12 rounded-full bg-ansari-green/80 backdrop-blur-sm text-white flex items-center justify-center hover:bg-ansari-green transition-all hover:scale-110 animate-fade-in hover-glow shadow-lg shadow-ansari-green/30"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} />
        </button>
      )}
      
      <footer className="bg-gradient-to-b from-ansari-darkgray to-ansari-black py-12 relative overflow-hidden">
        <div className="absolute inset-0 dots-bg opacity-10"></div>
        
        {/* Animated elements */}
        <div className="absolute bottom-0 left-0 w-full">
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-ansari-green/30 to-transparent bg-[length:200%_100%] animate-pan-background"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:justify-between items-center">
            <div className="mb-8 md:mb-0">
              <Link to="/" className="flex items-center justify-center md:justify-start hover-glow group">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-ansari-green/20 to-ansari-blue/20 rounded-full blur-md opacity-50 group-hover:opacity-80 transition-all duration-300"></div>
                  <img 
                    src="/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png" 
                    alt="الأنصاري"
                    className="h-12 relative z-10"
                  />
                </div>
              </Link>
              <p className="text-ansari-white/70 mt-4 text-center md:text-right">
                © {new Date().getFullYear()} الأنصاري. جميع الحقوق محفوظة
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-center md:text-right text-ansari-green animate-color-change">روابط سريعة</h3>
                <div className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <Link 
                      key={item.path} 
                      to={item.path} 
                      className="text-ansari-white/80 hover:text-ansari-green transition-colors text-center md:text-right hover-glow inline-block"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4 text-center md:text-right text-ansari-green animate-color-change">تواصل معي</h3>
                <div className="flex space-x-4 space-x-reverse justify-center md:justify-end">
                  <a 
                    href="#" 
                    className="h-10 w-10 rounded-full bg-ansari-darkgray flex items-center justify-center hover:bg-ansari-green transition-colors group hover-glow"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ansari-white/80 group-hover:text-white">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="h-10 w-10 rounded-full bg-ansari-darkgray flex items-center justify-center hover:bg-ansari-green transition-colors group hover-glow"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ansari-white/80 group-hover:text-white">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="h-10 w-10 rounded-full bg-ansari-darkgray flex items-center justify-center hover:bg-ansari-green transition-colors group hover-glow"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ansari-white/80 group-hover:text-white">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                    </svg>
                  </a>
                </div>
                
                <div className="mt-4 text-center md:text-right">
                  <p className="text-ansari-white/80">info@alansari.com</p>
                  <p className="text-ansari-white/80">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="divider mt-8"></div>
          
          <p className="text-sm text-center text-ansari-white/60">
            تم تطويره بكل شغف و<span className="text-red-500">❤️</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
