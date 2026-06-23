import React, { useState } from 'react';
import { ShieldCheck, ClipboardCheck, Check, HelpCircle, HardHat, Zap, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SERVICES = [
  {
    id: 'installation',
    name: 'اجرا و احیای چاه ارت',
    enName: 'Earthing Installation & Revival',
    icon: HardHat,
    tagline: 'اجرای سیستم زمین حفاظتی و الکتریکی متناسب با خاک منطقه',
    enTagline: 'Installing high-safety grounding systems tailored to local soils.'
  },
  {
    id: 'certification',
    name: 'تاییدیه چاه ارت اداره کار',
    enName: 'Ministry of Labor Certification',
    icon: ShieldCheck,
    tagline: 'صدور تائیدیه رسمی و گواهی صلاحیت ایمنی سیستم ارتینگ',
    enTagline: 'Issuing official safety certificates for electrical grounding.'
  },
  {
    id: 'testing',
    name: 'تست و اندازه‌گیری تخصصی',
    enName: 'Earth Testing & Measurement',
    icon: ClipboardCheck,
    tagline: 'تست دوره‌ای مقاومت خاک و چاه ارت با دستگاه‌های کالیبره',
    enTagline: 'Periodic earth pit resistance auditing with calibrated instruments.'
  },
  {
    id: 'ev_earthing',
    name: 'ارت مخصوص خودروهای برقی',
    enName: 'Electric Vehicle (EV) Grounding',
    icon: Zap,
    tagline: 'اجرای سیستم ارت ایمن برای شارژر خودروهای برقی خانگی و صنعتی',
    enTagline: 'Specialized electrical grounding for EV home and commercial chargers.'
  }
];

const CERTIFICATION_CHECKLIST = [
  { id: 1, text: 'نصب تابلوی تست باکس ارت بارانی استاندارد', enText: 'Weatherproof test box installed' },
  { id: 2, text: 'استفاده از هادی میانی مس لخت حداقل نمره ۵۰', enText: 'Bare copper down-conductor size >= 50mm' },
  { id: 3, text: 'اجرای اتصالات سیم به صفحه با جوش کدولد گرافیتی', enText: 'Wire-to-plate connection using cadweld welding' },
  { id: 4, text: 'تامین و شارژ کامل چاه ارت با بنتونیت کاهنده مرغوب', enText: 'Pit completely filled with active bentonite compound' },
  { id: 5, text: 'مقاومت نهایی اندازه‌گیری شده زیر ۲ اهم', enText: 'Final measured resistance below 2 Ohms' },
  { id: 6, text: 'هم‌بندی ارت با نول شبکه ورودی در تابلوی اصلی', enText: 'Equipotential bonding with utility neutral in main panel' }
];

function Services({ lang, handleNav }) {
  const [activeService, setActiveService] = useState('installation');
  const [checklistState, setChecklistState] = useState(
    CERTIFICATION_CHECKLIST.reduce((acc, curr) => ({ ...acc, [curr.id]: false }), {})
  );

  const activeS = SERVICES.find((s) => s.id === activeService);
  const IconComponent = activeS.icon;

  // Toggle checklist
  const toggleChecklistItem = (id) => {
    setChecklistState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Calculate readiness percentage
  const checkedCount = Object.values(checklistState).filter(Boolean).length;
  const readinessPercentage = Math.round((checkedCount / CERTIFICATION_CHECKLIST.length) * 100);

  return (
    <section className="services-section">
      <div className="container">
        
        {/* Title */}
        <div className="services-header">
          <h2 className="section-title">
            {lang === 'fa' ? 'خدمات فنی و مهندسی سیستم‌های حفاظتی' : 'Technical & Engineering Services'}
          </h2>
          <p className="services-subtitle">
            {lang === 'fa' 
              ? 'ارائه خدمات بازرسی، تست مقاومت، صدور گواهی وزارت کار و اجرای پروژه‌های حفاظتی در سراسر کشور.'
              : 'Providing auditing, testing, labor safety certification, and design services nationwide.'}
          </p>
        </div>

        {/* Tab Selector */}
        <div className="services-tabs-bar">
          {SERVICES.map((s) => {
            const SIcon = s.icon;
            return (
              <button
                key={s.id}
                className={`service-tab-btn ${activeService === s.id ? 'active' : ''}`}
                onClick={() => setActiveService(s.id)}
              >
                <SIcon size={18} />
                <span>{lang === 'fa' ? s.name : s.enName}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="service-content-box glass-panel">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="service-panel-grid"
            >
              {/* Left Column: Details */}
              <div className="service-details">
                <div className="service-meta-header">
                  <div className="icon-frameglow">
                    <IconComponent size={24} className="accent-color-icon" />
                  </div>
                  <div>
                    <h3 className="service-headline">
                      {lang === 'fa' ? activeS.name : activeS.enName}
                    </h3>
                    <p className="service-tagline">
                      {lang === 'fa' ? activeS.tagline : activeS.enTagline}
                    </p>
                  </div>
                </div>

                {/* Specific Tab Renderers */}
                {activeService === 'installation' && (
                  <div className="tab-specific-text">
                    <p>
                      {lang === 'fa'
                        ? 'گروه تهران ارت با تکیه بر سال‌ها تجربه در زمینه‌های صنعتی و ساختمانی، آماده اجرای انواع چاه ارت به روش عمیق سنتی، کوبش میله ارت راد در زمین‌های سفت و شینه‌بندی هم‌بندی فونداسیون است. احیای چاه‌های ارت قدیمی با افزودن مواد احیاکننده و شارژ مجدد مایع هیدروژل نیز انجام می‌پذیرد.'
                        : 'Tehran Earth specializes in constructing premium deep grounding pits, driving vertical rods in shallow soil, and installing grid networks for substations. We also revive high-resistance dead wells using eco-friendly chemical gels.'}
                    </p>
                    <ul className="bullets-list">
                      <li>{lang === 'fa' ? 'حفر مکانیزه و دستی چاه تا عمق مرطوب با اکیپ مجرب' : 'Manual & mechanical excavation to moisture levels'}</li>
                      <li>{lang === 'fa' ? 'استفاده از خاک بنتونیت سوپر اکتیو با خلوص بالا' : 'Use of super-active high purity bentonite compounds'}</li>
                      <li>{lang === 'fa' ? 'جوشکاری تمام اتصالات زیر زمینی با روش جوش انفجاری کدولد' : 'Exothermic cadweld welding on all buried links'}</li>
                    </ul>
                  </div>
                )}

                {activeService === 'certification' && (
                  <div className="tab-specific-text">
                    <p>
                      {lang === 'fa'
                        ? 'صدور گواهی و تاییدیه رسمی سیستم اتصال به زمین (چاه ارت) وزارت تعاون، کار و رفاه اجتماعی جهت تاییدیه پایان‌کار شهرداری، بازرسی‌های ادواری ایمنی کارگاه‌ها و تاییدیه سیستم توزیع نیروی کارخانجات.'
                        : 'Official inspection and approval certification validated by the Ministry of Labor for municipal permissions, industrial safety inspections, and factory compliance.'}
                    </p>
                    
                    {/* Interactive Checklist UI */}
                    <div className="interactive-checklist-box">
                      <h4 className="checklist-heading">
                        {lang === 'fa' ? 'چک‌لیست خودارزیابی تاییدیه چاه ارت اداره کار:' : 'Labor Certification Inspection Checklist:'}
                      </h4>
                      <div className="progress-bar-wrapper">
                        <div className="progress-bar-info">
                          <span>{lang === 'fa' ? 'میزان آمادگی چاه ارت جهت صدور گواهی:' : 'Inspection Readiness Gauge:'}</span>
                          <span className="progress-pct-val en-text">{readinessPercentage}%</span>
                        </div>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${readinessPercentage}%` }}></div>
                        </div>
                      </div>

                      <div className="checklist-items">
                        {CERTIFICATION_CHECKLIST.map((item) => (
                          <label 
                            key={item.id} 
                            className={`checklist-item-row ${checklistState[item.id] ? 'checked' : ''}`}
                            onClick={() => toggleChecklistItem(item.id)}
                          >
                            <span className="checkbox-dummy">
                              {checklistState[item.id] && <Check size={12} />}
                            </span>
                            <span className="checklist-text">
                              {lang === 'fa' ? item.text : item.enText}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeService === 'testing' && (
                  <div className="tab-specific-text">
                    <p>
                      {lang === 'fa'
                        ? 'تست سالانه سیستم زمین با ارسال بازرس فنی مجهز به دستگاه‌های ارت تستر کالیبره ژاپنی. ثبت مقاومت ارت به روش افت پتانسیل (سه سیمه) و روش کلمپی بدون قطع شینه ارت. بررسی نشتی جریان و صدور گزارش توصیفی برای سیستم زمین کارخانجات.'
                        : 'Yearly system verification with technical inspectors using calibrated Kyoritsu/Hioki earth testers. Measurements done via Fall-of-Potential (3-wire) and clamp methods to analyze electrical leakage issues.'}
                    </p>
                    <ul className="bullets-list">
                      <li>{lang === 'fa' ? 'تست و ثبت مقاومت زمین به روش ۳ سیمه (Fall-of-Potential)' : '3-wire Fall-of-Potential earth testing'}</li>
                      <li>{lang === 'fa' ? 'تست هم‌بندی و پیوستگی هادی زمین حفاظتی دکل‌ها' : 'Equipotential bonding continuity testing'}</li>
                      <li>{lang === 'fa' ? 'ارائه راهکار عملی برای اصلاح سیستم زمین‌های ضعیف' : 'Technical mitigation audits for weak grounding pits'}</li>
                    </ul>
                  </div>
                )}

                {activeService === 'ev_earthing' && (
                  <div className="tab-specific-text">
                    <p>
                      {lang === 'fa'
                        ? 'شارژرهای خودروهای برقی (EV Wallbox) به دلیل ولتاژهای بالا، جهت عملکرد صحیح نیاز به چاه ارت با مقاومت بسیار کم (معمولاً زیر ۱.۵ اهم) و ایزولاسیون کامل جریان نشتی دارند. فقدان سیستم ارت مناسب مانع از شروع شارژ خودرو شده و احتمال برق‌گرفتگی بدنه خودرو را به شدت افزایش می‌دهد.'
                        : 'EV chargers generate significant currents and require high-quality ground connections (usually < 1.5 Ohms) to run diagnostic checks. Lack of a compliant earth link prevents charging and risks chassis electrical leakage.'}
                    </p>
                    <ul className="bullets-list font-highlight-copper">
                      <li>{lang === 'fa' ? 'طراحی و احداث چاه ارت اختصاصی برای انواع شارژر خانگی و صنعتی' : 'Design and execution of dedicated grounding for EV chargers'}</li>
                      <li>{lang === 'fa' ? 'سیستم قطع خودکار نشت جریان در صورت قطع سیم ارت' : 'Automatic disconnect safety relays for earth fault protection'}</li>
                      <li>{lang === 'fa' ? 'سازگار با استانداردهای پورشه، تسلا، بی ام و، خودروهای چینی و داخلی' : 'Compatible with Porsche, Tesla, BMW, and national EV grids'}</li>
                    </ul>
                  </div>
                )}

                <div className="action-footer-services">
                  <button className="btn btn-primary" onClick={() => handleNav('contact')}>
                    <span>{lang === 'fa' ? 'مشاوره رایگان با مهندسین تهران ارت' : 'Consult with our Engineers'}</span>
                    <ChevronRight size={16} className="btn-chevron-flip" />
                  </button>
                </div>
              </div>

              {/* Right Column: Dynamic Technical Diagram (SVG) */}
              <div className="service-diagram-box">
                {activeService === 'testing' ? (
                  /* 3-Pole Fall of Potential testing diagram */
                  <div className="diagram-container glass-card">
                    <h5 className="diagram-title">{lang === 'fa' ? 'شبیه‌سازی تست افت پتانسیل ۳ سیمه' : '3-Pole Fall of Potential Simulation'}</h5>
                    <svg viewBox="0 0 300 200" fill="none" className="technical-svg" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="var(--bg-tertiary)" rx="8" />
                      {/* Ground line */}
                      <line x1="20" y1="140" x2="280" y2="140" stroke="var(--text-secondary)" strokeWidth="2" />
                      
                      {/* Soil hatches */}
                      <line x1="40" y1="140" x2="30" y2="150" stroke="var(--border-color)" strokeWidth="1" />
                      <line x1="100" y1="140" x2="90" y2="150" stroke="var(--border-color)" strokeWidth="1" />
                      <line x1="160" y1="140" x2="150" y2="150" stroke="var(--border-color)" strokeWidth="1" />
                      <line x1="220" y1="140" x2="210" y2="150" stroke="var(--border-color)" strokeWidth="1" />
                      
                      {/* Earth tester device */}
                      <rect x="110" y="30" width="80" height="50" rx="4" fill="var(--bg-secondary)" stroke="var(--accent-copper)" strokeWidth="2" />
                      <circle cx="150" cy="55" r="10" stroke="var(--text-secondary)" strokeWidth="1" />
                      <line x1="150" y1="55" x2="157" y2="50" stroke="var(--accent-gold)" strokeWidth="2" />
                      
                      {/* Spikes */}
                      {/* Earth Pit E */}
                      <rect x="38" y="130" width="4" height="20" fill="var(--accent-copper)" />
                      <text x="40" y="165" fill="var(--text-secondary)" fontSize="8" textAnchor="middle">E (چاه)</text>
                      
                      {/* Probe P */}
                      <line x1="150" y1="130" x2="150" y2="145" stroke="var(--accent-gold)" strokeWidth="2" />
                      <text x="150" y="165" fill="var(--text-secondary)" fontSize="8" textAnchor="middle">P (میخ ولتاژ)</text>

                      {/* Probe C */}
                      <line x1="250" y1="130" x2="250" y2="145" stroke="var(--accent-gold)" strokeWidth="2" />
                      <text x="250" y="165" fill="var(--text-secondary)" fontSize="8" textAnchor="middle">C (میخ جریان)</text>

                      {/* Connecting leads */}
                      <path d="M 120 75 L 120 100 L 40 100 L 40 130" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M 150 80 L 150 130" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M 180 75 L 180 105 L 250 105 L 250 130" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3 3" />
                      
                      <text x="150" y="24" fill="var(--accent-copper)" fontSize="7" fontWeight="bold" textAnchor="middle">اندازه‌گیری به روش افت پتانسیل</text>
                    </svg>
                  </div>
                ) : (
                  /* Standard Service schematic */
                  <div className="diagram-container glass-card">
                    <h5 className="diagram-title">{lang === 'fa' ? 'شماتیک استاندارد حفاظت الکتریکی' : 'Electrical Protection Standard'}</h5>
                    <svg viewBox="0 0 300 200" fill="none" className="technical-svg" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="var(--bg-tertiary)" rx="8" />
                      <circle cx="150" cy="90" r="45" fill="none" stroke="var(--border-color)" strokeWidth="2" />
                      <circle cx="150" cy="90" r="30" fill="none" stroke="var(--accent-copper)" strokeWidth="1" strokeDasharray="4 4" />
                      <circle cx="150" cy="90" r="10" fill="var(--accent-copper)" opacity="0.1" />
                      
                      {/* Safety shield icon represented in SVG */}
                      <path d="M 150 65 L 175 75 L 175 100 Q 175 115 150 125 Q 125 115 125 100 L 125 75 Z" fill="none" stroke="var(--accent-gold)" strokeWidth="2.5" />
                      <path d="M 142 95 L 148 101 L 158 90" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" />
                      
                      <text x="150" y="155" fill="var(--text-secondary)" fontSize="9" fontWeight="bold" textAnchor="middle">
                        {lang === 'fa' ? 'تهران ارت؛ تضمین‌کننده ایمنی جان و تجهیزات' : 'Tehran Earth: Safety Guaranteed'}
                      </text>
                    </svg>
                  </div>
                )}
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      <style>{`
        .services-section {
          padding: 40px 0 80px;
          background: radial-gradient(circle at 90% 80%, rgba(249, 115, 22, 0.03) 0%, transparent 50%);
        }

        .services-header {
          margin-bottom: 40px;
          text-align: right;
        }

        .services-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-top: 8px;
        }

        /* Tabs bar styling */
        .services-tabs-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        .service-tab-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 18px 24px;
          border-radius: 12px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 500;
          transition: all var(--transition-fast);
        }

        .service-tab-btn:hover {
          color: var(--accent-copper);
          border-color: var(--accent-copper-glow);
          background: rgba(249, 115, 22, 0.03);
          transform: translateY(-2px);
        }

        .service-tab-btn.active {
          background: var(--accent-copper);
          color: #ffffff;
          border-color: var(--accent-copper);
          font-weight: bold;
          box-shadow: 0 4px 14px var(--accent-copper-glow);
        }

        /* Panel Box styling */
        .service-content-box {
          padding: 40px;
        }

        .service-panel-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 40px;
          align-items: start;
        }

        .service-meta-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .icon-frameglow {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: rgba(249, 115, 22, 0.08);
          border: 1px solid rgba(249, 115, 22, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .accent-color-icon {
          color: var(--accent-copper);
        }

        .service-headline {
          font-size: 1.45rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .service-tagline {
          font-size: 0.9rem;
          color: var(--accent-copper);
          margin-top: 2px;
          font-weight: 500;
        }

        .tab-specific-text p {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 24px;
        }

        .bullets-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .bullets-list li {
          font-size: 0.9rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .bullets-list li::before {
          content: '✓';
          color: var(--accent-copper);
          font-weight: bold;
        }

        .font-highlight-copper li::before {
          color: var(--accent-gold);
        }

        .action-footer-services {
          margin-top: 32px;
        }

        /* Interactive Checklist UI */
        .interactive-checklist-box {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 24px;
          margin-top: 28px;
        }

        .checklist-heading {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .progress-bar-wrapper {
          margin-bottom: 20px;
        }

        .progress-bar-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }

        .progress-pct-val {
          font-weight: bold;
          color: var(--accent-copper);
        }

        .progress-track {
          height: 8px;
          background: var(--bg-tertiary);
          border-radius: 4px;
          overflow: hidden;
          width: 100%;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-copper), var(--accent-gold));
          transition: width 0.3s ease;
          border-radius: 4px;
        }

        .checklist-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .checklist-item-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .checklist-item-row:hover {
          border-color: var(--accent-copper-glow);
          background: rgba(255,255,255,0.02);
        }

        .checklist-item-row.checked {
          border-color: var(--accent-copper);
          background: rgba(249, 115, 22, 0.04);
        }

        .checkbox-dummy {
          width: 18px;
          height: 18px;
          border: 1.5px solid var(--text-muted);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .checklist-item-row.checked .checkbox-dummy {
          border-color: var(--accent-copper);
          background: var(--accent-copper);
          color: #ffffff;
        }

        .checklist-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }

        .checklist-item-row.checked .checklist-text {
          color: var(--text-primary);
          font-weight: 500;
        }

        /* Right column diagram */
        .service-diagram-box {
          width: 100%;
        }

        .diagram-container {
          padding: 24px;
        }

        .diagram-title {
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 16px;
          text-align: center;
          color: var(--text-secondary);
        }

        .technical-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Direction specifics */
        [dir="ltr"] .services-header {
          text-align: left;
        }
        
        [dir="ltr"] .bullets-list li::before {
          content: '✓';
          margin-right: 8px;
          margin-left: 0;
        }

        [dir="ltr"] .btn-chevron-flip {
          transform: rotate(0);
        }

        [dir="rtl"] .btn-chevron-flip {
          transform: rotate(180deg);
        }

        @media (max-width: 992px) {
          .services-tabs-bar {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .service-panel-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }

        @media (max-width: 600px) {
          .services-tabs-bar {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

export default Services;
