import React from 'react';
import { Send, ArrowUp, Link, MapPin, Mail, Phone } from 'lucide-react';

function Footer({ lang, handleNav }) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = {
    fa: {
      about: 'گروه فنی مهندسی تهران ارت فعال در زمینه طراحی، اجرا، تاییدیه اداره کار و فروش تجهیزات صاعقه‌گیر الکترونیکی و سیستم ارتینگ استاندارد ساختمان‌های مسکونی و صنعتی.',
      quickLinks: 'دسترسی سریع:',
      navHome: 'صفحه اصلی',
      navStore: 'فروشگاه تجهیزات',
      navCalc: 'محاسبه‌گر چاه ارت',
      navServices: 'خدمات و تست',
      navProjects: 'سوابق و پروژه‌ها',
      navContact: 'ارتباط با ما',
      socials: 'شبکه‌های اجتماعی:',
      address: 'تهران، لاله زار جنوبی، مجتمع تجاری بوشهری، طبقه دوم، پلاک ۶۰',
      rights: 'کلیه حقوق این وب‌سایت متعلق به گروه مهندسی تهران ارت می‌باشد.',
      developer: 'طراحی و پیاده‌سازی مدرن دمو توسط',
      devCompany: 'گبین'
    },
    en: {
      about: 'Tehran Earth Technical Group: Specialized design, installation, labor safety auditing, and supply of standard residential and industrial grounding systems.',
      quickLinks: 'Quick Links:',
      navHome: 'Home',
      navStore: 'Equipment Store',
      navCalc: 'Grounding Calculator',
      navServices: 'Services & Testing',
      navProjects: 'Portfolio',
      navContact: 'Contact Us',
      socials: 'Social Networks:',
      address: 'No. 60, Second Floor, Boshehri Complex, South Lalezar St., Tehran, Iran',
      rights: 'All rights reserved for Tehran Earth Technical Group.',
      developer: 'Modern redesign demo developed by',
      devCompany: 'Gabin'
    }
  };

  const currentT = t[lang];

  return (
    <footer className="site-footer">
      <div className="container">
        
        {/* Main Footer columns */}
        <div className="footer-grid">
          {/* Column 1: About */}
          <div className="footer-col about-col">
            <h4 className="footer-logo">
              <span className="logo-glow-footer"></span>
              {lang === 'fa' ? 'تهران ارت' : 'Tehran Earth'}
            </h4>
            <p className="footer-about-text">{currentT.about}</p>
            <div className="socials-wrapper">
              <span className="socials-lbl">{currentT.socials}</span>
              <div className="socials-links">
                <a href="https://www.instagram.com/tehranearthing" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
                <a href="https://telegram.me/TehranEarth" target="_blank" rel="noopener noreferrer" className="social-icon" title="Telegram">
                  <Send size={18} style={{ transform: lang === 'fa' ? 'rotate(180deg)' : 'none' }} />
                </a>
                <a href="http://www.aparat.com/earthingsystem" target="_blank" rel="noopener noreferrer" className="social-icon text-icon en-text" title="Aparat">
                  Ap
                </a>
                <a href="https://virgool.io/@TehranEarth" target="_blank" rel="noopener noreferrer" className="social-icon text-icon en-text" title="Virgool">
                  Vg
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="footer-col links-col">
            <h5 className="col-title">{currentT.quickLinks}</h5>
            <ul className="footer-links-list">
              <li onClick={() => handleNav('home')}><a>{currentT.navHome}</a></li>
              <li onClick={() => handleNav('store')}><a>{currentT.navStore}</a></li>
              <li onClick={() => handleNav('calculator')}><a>{currentT.navCalc}</a></li>
              <li onClick={() => handleNav('services')}><a>{currentT.navServices}</a></li>
              <li onClick={() => handleNav('projects')}><a>{currentT.navProjects}</a></li>
              <li onClick={() => handleNav('contact')}><a>{currentT.navContact}</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info Summary */}
          <div className="footer-col contact-col">
            <h5 className="col-title">{lang === 'fa' ? 'اطلاعات تماس دفتر:' : 'Contact Info:'}</h5>
            <ul className="footer-contact-details">
              <li>
                <MapPin size={16} className="contact-icon" />
                <span>{currentT.address}</span>
              </li>
              <li>
                <Phone size={16} className="contact-icon" />
                <span className="en-text">+98 (21) 33950121</span>
              </li>
              <li>
                <Mail size={16} className="contact-icon" />
                <span className="en-text">info@TehranEarth.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and developer credits */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            &copy; {currentYear} {currentT.rights}
          </p>
          <div className="credits-text">
            <span>{currentT.developer}</span>
            <a href="https://www.gabin.ir" target="_blank" rel="noopener noreferrer" className="dev-link">
              {currentT.devCompany}
            </a>
            <button className="btn-scroll-top" onClick={handleScrollToTop} title="Scroll to top" aria-label="Scroll to top">
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

      </div>

      <style>{`
        .site-footer {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: 60px 0 30px;
          margin-top: 80px;
          position: relative;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.3fr 0.8fr 0.9fr;
          gap: 40px;
          margin-bottom: 48px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          text-align: right;
        }

        .footer-logo {
          font-size: 1.4rem;
          font-weight: 900;
          color: var(--text-primary);
          margin-bottom: 16px;
          position: relative;
          display: inline-block;
        }

        .logo-glow-footer {
          position: absolute;
          width: 30px;
          height: 30px;
          background: var(--accent-copper);
          filter: blur(10px);
          opacity: 0.3;
          border-radius: 50%;
          top: -4px;
        }

        .footer-about-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 24px;
        }

        .socials-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .socials-lbl {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-muted);
        }

        .socials-links {
          display: flex;
          gap: 8px;
        }

        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .social-icon:hover {
          color: var(--accent-copper);
          border-color: var(--accent-copper);
          background: rgba(249, 115, 22, 0.05);
          transform: scale(1.05);
        }

        .text-icon {
          font-size: 0.75rem;
          font-weight: bold;
        }

        /* Links Column */
        .col-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 8px;
        }

        .col-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          right: 0;
          width: 30px;
          height: 2px;
          background: var(--accent-copper);
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-links-list li {
          cursor: pointer;
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .footer-links-list li:hover {
          color: var(--accent-copper);
          padding-right: 6px;
        }

        /* Contacts Column */
        .footer-contact-details {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-contact-details li {
          display: flex;
          gap: 10px;
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .contact-icon {
          color: var(--accent-copper);
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* Bottom Bar */
        .footer-bottom-bar {
          border-top: 1px solid var(--border-color);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .copyright-text {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .credits-text {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .dev-link {
          color: var(--accent-copper);
          font-weight: 700;
          transition: text-decoration var(--transition-fast);
        }

        .dev-link:hover {
          text-decoration: underline;
        }

        .btn-scroll-top {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 12px;
          transition: all var(--transition-fast);
        }

        .btn-scroll-top:hover {
          color: var(--accent-copper);
          border-color: var(--accent-copper);
          transform: translateY(-2px);
        }

        /* Directional Overrides */
        [dir="ltr"] .footer-col {
          text-align: left;
        }

        [dir="ltr"] .col-title::after {
          left: 0;
          right: auto;
        }

        [dir="ltr"] .footer-links-list li:hover {
          padding-left: 6px;
          padding-right: 0;
        }

        [dir="ltr"] .btn-scroll-top {
          margin-left: 12px;
          margin-right: 0;
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
