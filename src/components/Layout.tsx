
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'الرئيسية' },
    { path: '/about', label: 'عنّي' },
    { path: '/portfolio', label: 'المشاريع' },
    { path: '/services', label: 'الخدمات' },
    { path: '/contact', label: 'اتصل بي' },
  ];

  return (
    <div className="min-h-screen bg-ansari-black flex flex-col">
      <header className="bg-ansari-darkgray py-4 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <img src="/lovable-uploads/dd6f9b88-b6fb-4da8-9fa3-2b852ef2754c.png" alt="الأنصاري" className="h-14" />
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
              className="md:hidden text-ansari-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link block text-right ${location.pathname === item.path ? 'active' : ''}`}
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
      
      <footer className="bg-ansari-darkgray py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-right">
          <div className="flex flex-col md:flex-row md:justify-between items-center">
            <p className="text-ansari-white mb-4 md:mb-0">© {new Date().getFullYear()} الأنصاري. جميع الحقوق محفوظة</p>
            <div className="flex space-x-6 space-x-reverse">
              <a href="#" className="text-ansari-white hover:text-ansari-green">LinkedIn</a>
              <a href="#" className="text-ansari-white hover:text-ansari-green">GitHub</a>
              <a href="#" className="text-ansari-white hover:text-ansari-green">تويتر</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
