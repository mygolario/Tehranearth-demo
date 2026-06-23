import React, { useState } from 'react';
import { Briefcase, ArrowLeft, ArrowRight, ExternalLink, Calendar, Building, Landmark, Factory, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECT_ITEMS = [
  {
    id: 1,
    title: 'تامین اقلام ارتینگ پتروشیمی هنگام عسلویه',
    enTitle: 'Hengam Petrochemical Grounding Supply',
    category: 'industrial',
    client: 'صنایع پتروشیمی خلیج فارس',
    enClient: 'Persian Gulf Petrochemical Co.',
    desc: 'تامین و تحویل بیش از ۱۰ تن سیم مسی نمره ۵۰ و ۹۵، صفحات مسی ضخیم با خلوص بالای ۹۹.۹٪ و کلمپ‌های ویژه کادولد ضد انفجار.',
    enDesc: 'Supply of over 10 tons of bare copper wire (50 & 95mm), high purity heavy copper plates, and explosion-proof exothermic connection clamps.',
    year: '۱۴۰۲',
    enYear: '2023',
    icon: Factory
  },
  {
    id: 2,
    title: 'تجهیز سیستم صاعقه‌گیر نمایندگی یونیسف در ایران',
    enTitle: 'UNICEF Office Lightning Protection',
    category: 'diplomatic',
    client: 'صندوق کودکان ملل متحد (UNICEF)',
    enClient: 'United Nations Children Fund',
    desc: 'طراحی، تست مقاومت خاک و اجرای کامل سیستم صاعقه‌گیر الکترونیکی فعال با شعاع پوشش ۶۰ متر به همراه صدور تاییدیه رسمی اداره کار.',
    enDesc: 'Design, soil resistivity testing, and implementation of active electronic lightning protection with 60m radius and official safety certification.',
    year: '۱۴۰۱',
    enYear: '2022',
    icon: Landmark
  },
  {
    id: 3,
    title: 'تامین تجهیزات سیستم ارتینگ دکل‌های شرکت مهندسی متانیر',
    enTitle: 'Metanir Transmission Grid Earthing',
    category: 'industrial',
    client: 'شرکت مهندسی انتقال نیرو (متانیر)',
    enClient: 'Metanir Power Transmission Co.',
    desc: 'فروش و تحویل میله رادهای روکش مس ارت به ضخامت حداقل ۲۵۰ میکرون به همراه اتصالات کلمپ چهارپیچ برنجی جهت هم‌بندی پای دکل‌ها.',
    enDesc: 'Supply and delivery of heavy copper-bonded ground rods (250 microns min plating) and brass clamps for power transmission tower grids.',
    year: '۱۴۰۳',
    enYear: '2024',
    icon: Factory
  },
  {
    id: 4,
    title: 'سیستم ارتینگ سفارت بریتانیا در تهران (باغ قلهک)',
    enTitle: 'British Embassy Grounding Systems',
    category: 'diplomatic',
    client: 'سفارت بریتانیا',
    enClient: 'British Embassy (Qolhak Garden)',
    desc: 'احیای چاه‌های ارت حفاظتی فرسوده با استفاده از هیدروژل‌های احیاکننده و ایجاد چاه ارت جدید مخصوص تجهیزات مخابراتی حساس زیر ۱ اهم.',
    enDesc: 'Revitalizing dead safety grounding wells using active chemical gels, and installing a new deep ground well with resistance below 1 Ohm.',
    year: '۱۴۰۰',
    enYear: '2021',
    icon: Landmark
  },
  {
    id: 5,
    title: 'تامین تجهیزات ارت نیروگاه مپنا (پروژه آبادان)',
    enTitle: 'MAPNA Power Plant Grounding Supply',
    category: 'industrial',
    client: 'گروه مپنا (بخش توسعه برق)',
    enClient: 'MAPNA Group (Power Development)',
    desc: 'تامین اتصالات ارتینگ مسی، شینه‌های ضخیم توزیع زمین حفاظتی و لوازم جوش احتراقی کدولد (قالب‌ها و پودر جوش) فونداسیون نیروگاه.',
    enDesc: 'Supply of industrial copper grounding accessories, thick distribution busbars, and exothermic welding kits for power plant foundations.',
    year: '۱۴۰۲',
    enYear: '2023',
    icon: Factory
  },
  {
    id: 6,
    title: 'سیستم ارتینگ و تاییدیه شهربازی پارک ارم تهران',
    enTitle: 'Eram Amusement Park Grounding Audit',
    category: 'commercial',
    client: 'مجموعه تفریحی پارک ارم',
    enClient: 'Eram Amusement Park Complex',
    desc: 'تست سالانه و صدور دفترچه تاییدیه صلاحیت فنی و ایمنی وزارت کار برای بیش از ۳۵ دستگاه شهربازی جهت تست اتصال بدنه و ارت حفاظتی.',
    enDesc: 'Annual inspection and safety certification of over 35 major amusement rides to ensure chassis grounding and protection continuity.',
    year: '۱۴۰۳',
    enYear: '2024',
    icon: Building
  },
  {
    id: 7,
    title: 'ارتینگ ساختمان مرکزی سازمان بنادر و دریانوردی',
    enTitle: 'Ports & Maritime Org HQ Earthing',
    category: 'corporate',
    client: 'سازمان بنادر و دریانوردی ایران',
    enClient: 'Ports & Maritime Organization',
    desc: 'حفر دو حلقه چاه ارت عمیق مخصوص سرورهای دیتاسنتر مرکزی و هم‌بندی ارت صاعقه‌گیر ساختمان با سیستم ارتینگ شبکه یوپی‌اس دیتاسنتر.',
    enDesc: 'Digging two deep grounding wells for central datacenter servers, and implementing lightning rod bonding with local UPS system grids.',
    year: '۱۴۰۱',
    enYear: '2022',
    icon: Landmark
  },
  {
    id: 8,
    title: 'اجرای سیستم ارتینگ و صاعقه‌گیر شرکت حمل‌ونقل رجاء',
    enTitle: 'Raja Railway Offices Grounding & Mast Protection',
    category: 'corporate',
    client: 'شرکت حمل و نقل ریلی رجاء',
    enClient: 'Raja Railway Transport Co.',
    desc: 'نصب صاعقه‌گیر خازنی اکتیو و اجرای ارت بدنه و سیستم هم‌پتانسیل‌سازی دکل‌های مخابراتی مرکز دیسپاچینگ قطارهای مسافربری رجاء.',
    enDesc: 'Installing active lightning protection and equipotential bonding for telecom masts at the central train dispatching hub.',
    year: '۱۴۰۰',
    enYear: '2021',
    icon: Building
  }
];

const CAT_LABELS = [
  { id: 'all', name: 'همه سوابق', enName: 'All Projects' },
  { id: 'industrial', name: 'صنعتی و نیروگاهی', enName: 'Industrial & Utility' },
  { id: 'diplomatic', name: 'دیپلماتیک و بین‌المللی', enName: 'Diplomatic & Intl' },
  { id: 'corporate', name: 'سازمانی و اداری', enName: 'Government & Corporate' },
  { id: 'commercial', name: 'تجاری و عمومی', enName: 'Commercial & Leisure' }
];

function Projects({ lang, limit, handleNav }) {
  const [filter, setFilter] = useState('all');

  const filteredItems = PROJECT_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const t = {
    fa: {
      sectionTitle: 'سوابق اجرایی و تامین تجهیزات',
      sectionSubtitle: 'برخی از پروژه‌های برجسته تهران ارت در سطح صنایع ملی، وزارت‌خانه‌ها، سفارت‌ها و نهادهای بین‌المللی.',
      clientLabel: 'کارفرما:',
      yearLabel: 'سال اجرا:',
      btnAll: 'مشاهده کل سوابق و پروژه‌ها',
      btnBackHome: 'بازگشت به صفحه اصلی',
      badgeText: 'پروژه‌های شاخص'
    },
    en: {
      sectionTitle: 'Project Portfolio & Track Record',
      sectionSubtitle: 'Highlighting Tehran Earth accomplishments across national utilities, ministries, foreign embassies, and NGOs.',
      clientLabel: 'Client:',
      yearLabel: 'Year:',
      btnAll: 'View All Projects & Records',
      btnBackHome: 'Back to Home',
      badgeText: 'Project Highlights'
    }
  };

  const currentT = t[lang];

  return (
    <section className="projects-section">
      <div className="container">
        
        {/* Header Title */}
        <div className="projects-header-wrapper">
          <div className="projects-header-left">
            <span className="projects-badge">
              <Briefcase size={14} />
              <span>{currentT.badgeText}</span>
            </span>
            <h2 className="section-title">{currentT.sectionTitle}</h2>
            <p className="projects-subtitle-text">{currentT.sectionSubtitle}</p>
          </div>
          
          {/* Direct Navigation for Home highlights */}
          {limit && (
            <button className="btn btn-secondary btn-all-projects-top" onClick={() => handleNav('projects')}>
              <span>{currentT.btnAll}</span>
              {lang === 'fa' ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>
          )}
        </div>

        {/* Filter categories tabs (only shown on full page) */}
        {!limit && (
          <div className="portfolio-filters">
            {CAT_LABELS.map((cat) => (
              <button
                key={cat.id}
                className={`filter-tab-btn ${filter === cat.id ? 'active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                <span>{lang === 'fa' ? cat.name : cat.enName}</span>
              </button>
            ))}
          </div>
        )}

        {/* Grid display with Framer Motion layout */}
        <motion.div layout className="projects-portfolio-grid">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((proj) => {
              const ProjIcon = proj.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  key={proj.id}
                  className="project-portfolio-card glass-panel"
                >
                  <div className="card-top-bar">
                    <span className="project-year-badge en-text">
                      <Calendar size={12} />
                      <span>{lang === 'fa' ? proj.year : proj.enYear}</span>
                    </span>
                    <span className="project-icon-category">
                      <ProjIcon size={18} />
                    </span>
                  </div>

                  <h3 className="project-card-title">
                    {lang === 'fa' ? proj.title : proj.enTitle}
                  </h3>

                  <p className="project-card-desc">
                    {lang === 'fa' ? proj.desc : proj.enDesc}
                  </p>

                  <div className="project-card-footer">
                    <div className="client-info">
                      <span className="lbl">{currentT.clientLabel}</span>
                      <span className="val">{lang === 'fa' ? proj.client : proj.enClient}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA for full page or home limit */}
        {limit ? (
          <div className="projects-bottom-cta mobile-only-cta">
            <button className="btn btn-secondary" onClick={() => handleNav('projects')}>
              <span>{currentT.btnAll}</span>
              {lang === 'fa' ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>
          </div>
        ) : (
          <div className="projects-bottom-cta">
            <button className="btn btn-outline" onClick={() => handleNav('home')}>
              <span>{currentT.btnBackHome}</span>
            </button>
          </div>
        )}

      </div>

      <style>{`
        .projects-section {
          padding: 60px 0;
          border-top: 1px solid var(--border-color);
          position: relative;
        }

        .projects-header-wrapper {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 40px;
          text-align: right;
        }

        .projects-header-left {
          max-width: 700px;
        }

        .projects-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--accent-copper);
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .projects-subtitle-text {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-top: 8px;
        }

        .portfolio-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 32px;
          justify-content: flex-start;
        }

        .filter-tab-btn {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 8px 16px;
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          transition: all var(--transition-fast);
        }

        .filter-tab-btn:hover {
          color: var(--accent-copper);
          border-color: var(--accent-copper-glow);
        }

        .filter-tab-btn.active {
          background: var(--accent-copper-glow);
          border-color: var(--accent-copper);
          color: var(--accent-copper);
          font-weight: 600;
        }

        /* Portfolio Cards Grid */
        .projects-portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 24px;
        }

        .project-portfolio-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          height: 100%;
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .project-portfolio-card:hover {
          border-color: var(--accent-copper);
          box-shadow: 0 8px 24px var(--accent-copper-glow);
        }

        .card-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .project-year-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .project-icon-category {
          color: var(--accent-copper);
        }

        .project-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.45;
          margin-bottom: 12px;
        }

        .project-card-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .project-card-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 14px;
          margin-top: auto;
        }

        .client-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .client-info .lbl {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .client-info .val {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .projects-bottom-cta {
          display: flex;
          justify-content: center;
          margin-top: 40px;
        }

        .mobile-only-cta {
          display: none;
        }

        /* Directional overrides */
        [dir="ltr"] .projects-header-wrapper {
          text-align: left;
          flex-direction: row;
        }

        [dir="ltr"] .client-info {
          align-items: flex-start;
        }

        @media (max-width: 768px) {
          .projects-header-wrapper {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
          }

          .btn-all-projects-top {
            display: none;
          }

          .mobile-only-cta {
            display: flex;
          }
        }
      `}</style>
    </section>
  );
}

export default Projects;
