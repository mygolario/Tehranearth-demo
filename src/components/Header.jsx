import React, { useState } from 'react';
import { Search, ShoppingCart, Sun, Moon, Menu, X, Globe, Wrench, ShieldCheck, FileText, PhoneCall, Calculator, Home, ShoppingBag } from 'lucide-react';

function Header({ lang, setLang, theme, toggleTheme, activeTab, setActiveTab, cartCount, setIsCartOpen, setSearchQuery }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const t = {
    fa: {
      brand: 'تهران ارت',
      searchPlaceholder: 'جستجو در تجهیزات ارتینگ...',
      navHome: 'صفحه اصلی',
      navStore: 'فروشگاه آنلاین',
      navServices: 'خدمات فنی',
      navCalculator: 'محاسبه‌گر چاه ارت',
      navProjects: 'سوابق و پروژه‌ها',
      navContact: 'ارتباط با ما',
    },
    en: {
      brand: 'Tehran Earth',
      searchPlaceholder: 'Search earthing equipment...',
      navHome: 'Home',
      navStore: 'Online Store',
      navServices: 'Services',
      navCalculator: 'Well Estimator',
      navProjects: 'Portfolio',
      navContact: 'Contact Us',
    }
  };

  const currentT = t[lang];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setActiveTab('store');
    setMobileMenuOpen(false);
  };

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner glass-panel">
          {/* Mobile Menu Trigger */}
          <button 
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Brand Logo */}
          <div className="logo-area" onClick={() => navigateTo('home')}>
            <span className="logo-glow"></span>
            <span className="logo-text">{currentT.brand}</span>
          </div>

          {/* Desktop Search */}
          <form onSubmit={handleSearchSubmit} className="search-form-header">
            <input
              type="text"
              placeholder={currentT.searchPlaceholder}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="search-input-header"
            />
            <button type="submit" className="search-btn-header">
              <Search size={18} />
            </button>
          </form>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            <ul>
              <li className={activeTab === 'home' ? 'active' : ''} onClick={() => navigateTo('home')}>
                <a>{currentT.navHome}</a>
              </li>
              <li className={activeTab === 'store' ? 'active' : ''} onClick={() => navigateTo('store')}>
                <a>{currentT.navStore}</a>
              </li>
              <li className={activeTab === 'calculator' ? 'active' : ''} onClick={() => navigateTo('calculator')}>
                <a>{currentT.navCalculator}</a>
              </li>
              <li className={activeTab === 'services' ? 'active' : ''} onClick={() => navigateTo('services')}>
                <a>{currentT.navServices}</a>
              </li>
              <li className={activeTab === 'projects' ? 'active' : ''} onClick={() => navigateTo('projects')}>
                <a>{currentT.navProjects}</a>
              </li>
              <li className={activeTab === 'contact' ? 'active' : ''} onClick={() => navigateTo('contact')}>
                <a>{currentT.navContact}</a>
              </li>
            </ul>
          </nav>

          {/* Action Bar */}
          <div className="action-bar">
            {/* Language Selector */}
            <button 
              className="action-btn lang-selector" 
              onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
              title={lang === 'fa' ? 'English' : 'فارسی'}
            >
              <Globe size={18} />
              <span className="en-text btn-lang-lbl">{lang === 'fa' ? 'EN' : 'فا'}</span>
            </button>

            {/* Theme Toggle */}
            <button className="action-btn theme-toggle" onClick={toggleTheme} title="Toggle theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Cart Trigger */}
            <button className="action-btn cart-btn-trigger" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="cart-badge badge badge-copper animate-pulse-glow">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer glass-panel">
          <form onSubmit={handleSearchSubmit} className="mobile-search-form">
            <input
              type="text"
              placeholder={currentT.searchPlaceholder}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="form-input"
            />
            <button type="submit" className="mobile-search-btn">
              <Search size={18} />
            </button>
          </form>

          <ul className="mobile-nav-list">
            <li className={activeTab === 'home' ? 'active' : ''} onClick={() => navigateTo('home')}>
              <Home size={18} />
              <span>{currentT.navHome}</span>
            </li>
            <li className={activeTab === 'store' ? 'active' : ''} onClick={() => navigateTo('store')}>
              <ShoppingBag size={18} />
              <span>{currentT.navStore}</span>
            </li>
            <li className={activeTab === 'calculator' ? 'active' : ''} onClick={() => navigateTo('calculator')}>
              <Calculator size={18} />
              <span>{currentT.navCalculator}</span>
            </li>
            <li className={activeTab === 'services' ? 'active' : ''} onClick={() => navigateTo('services')}>
              <Wrench size={18} />
              <span>{currentT.navServices}</span>
            </li>
            <li className={activeTab === 'projects' ? 'active' : ''} onClick={() => navigateTo('projects')}>
              <FileText size={18} />
              <span>{currentT.navProjects}</span>
            </li>
            <li className={activeTab === 'contact' ? 'active' : ''} onClick={() => navigateTo('contact')}>
              <PhoneCall size={18} />
              <span>{currentT.navContact}</span>
            </li>
          </ul>
        </div>
      )}

      {/* CSS Styles specific to the Header */}
      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 12px 0;
          transition: background var(--transition-normal);
        }
        
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 24px;
          height: 64px;
        }

        .logo-area {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          position: relative;
        }

        .logo-glow {
          position: absolute;
          width: 32px;
          height: 32px;
          background: var(--accent-copper);
          filter: blur(12px);
          opacity: 0.6;
          border-radius: 50%;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 900;
          color: var(--text-primary);
          background: linear-gradient(135deg, var(--text-primary) 30%, var(--accent-copper) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
        }

        .search-form-header {
          display: flex;
          align-items: center;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          height: 38px;
          width: 260px;
          padding: 0 6px 0 12px;
          transition: width var(--transition-normal), border-color var(--transition-fast);
        }

        .search-form-header:focus-within {
          width: 300px;
          border-color: var(--accent-copper);
        }

        .search-input-header {
          border: none;
          background: transparent;
          font-size: 0.85rem;
          width: 100%;
          padding: 4px 0;
          color: var(--text-primary);
        }

        .search-btn-header {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          border-radius: 50%;
          transition: color var(--transition-fast);
        }

        .search-btn-header:hover {
          color: var(--accent-copper);
        }

        .desktop-nav ul {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .desktop-nav li {
          cursor: pointer;
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-secondary);
          position: relative;
          padding: 6px 0;
          transition: color var(--transition-fast);
        }

        .desktop-nav li:hover {
          color: var(--text-primary);
        }

        .desktop-nav li.active {
          color: var(--accent-copper);
        }

        .desktop-nav li::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-copper);
          transition: width var(--transition-normal);
        }

        .desktop-nav li.active::after,
        .desktop-nav li:hover::after {
          width: 100%;
        }

        .action-bar {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          color: var(--text-secondary);
          position: relative;
          transition: all var(--transition-fast);
        }

        .action-btn:hover {
          color: var(--accent-copper);
          border-color: var(--accent-copper);
          background: rgba(249, 115, 22, 0.05);
          transform: scale(1.05);
        }

        .btn-lang-lbl {
          font-size: 0.75rem;
          font-weight: 700;
          margin-left: 2px;
        }

        .lang-selector {
          width: auto;
          padding: 0 10px;
          border-radius: 20px;
          gap: 4px;
        }

        .cart-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          font-size: 0.7rem;
        }

        .mobile-toggle-btn {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
        }

        /* Mobile menu drawer */
        .mobile-menu-drawer {
          position: absolute;
          top: 80px;
          left: 16px;
          right: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: slideDown var(--transition-normal);
        }

        .mobile-search-form {
          position: relative;
          width: 100%;
        }

        .mobile-search-btn {
          position: absolute;
          top: 50%;
          left: 12px;
          transform: translateY(-50%);
          color: var(--text-secondary);
        }

        .mobile-nav-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .mobile-nav-list li {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          cursor: pointer;
          transition: background var(--transition-fast), color var(--transition-fast);
        }

        .mobile-nav-list li:hover,
        .mobile-nav-list li.active {
          background: rgba(249, 115, 22, 0.08);
          color: var(--accent-copper);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Adjustments for LTR */
        [dir="ltr"] .cart-badge {
          right: -4px;
          left: auto;
        }

        [dir="ltr"] .mobile-search-btn {
          right: 12px;
          left: auto;
        }

        @media (max-width: 992px) {
          .desktop-nav,
          .search-form-header {
            display: none;
          }

          .mobile-toggle-btn {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}

export default Header;
