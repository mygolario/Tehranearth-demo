import React from 'react';
import { Calculator, ArrowLeft, Shield, Award, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function Hero({ lang, handleNav }) {
  const t = {
    fa: {
      title: 'ایمنی بی‌وقفه با پیشرفته‌ترین',
      titleHighlight: 'سیستم‌های ارتینگ و صاعقه‌گیر',
      subtitle: 'گروه فنی مهندسی تهران ارت؛ طراح، مجری و تأمین‌کننده تخصصی تجهیزات چاه ارت و حفاظت در برابر صاعقه الکترونیکی با صلاحیت و تائید مشاور حفاظت فنی وزارت کار.',
      btnCalc: 'محاسبه آنلاین هزینه چاه ارت',
      btnStore: 'فروشگاه تجهیزات',
      statProjects: '+۱۵۰۰ پروژه موفق',
      statExp: '+۱۵ سال سابقه تخصصی',
      statSat: '۹۴٪ رضایت مشتریان',
      badgeText: 'پروانه صلاحیت حفاظت فنی و ایمنی وزارت کار',
    },
    en: {
      title: 'Uninterrupted Safety with Advanced',
      titleHighlight: 'Earthing & Lightning Systems',
      subtitle: 'Tehran Earth Technical Group: Specialized design, installation, and supply of electrical grounding wells and electronic lightning protection certified by the Ministry of Labor.',
      btnCalc: 'Estimate Grounding Cost',
      btnStore: 'Equipment Store',
      statProjects: '+1500 Projects Done',
      statExp: '+15 Years Experience',
      statSat: '94% Satisfaction Rate',
      badgeText: 'Certified Safety & Protection Advisor',
    }
  };

  const currentT = t[lang];

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        {/* Text Content */}
        <div className="hero-content">
          {/* Top Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            <Shield size={16} className="badge-icon-copper" />
            <span>{currentT.badgeText}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="hero-title"
          >
            {currentT.title} <br />
            <span className="gradient-text">{currentT.titleHighlight}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
          >
            {currentT.subtitle}
          </motion.p>

          {/* Action buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="hero-actions"
          >
            <button className="btn btn-primary btn-hero-calc" onClick={() => handleNav('calculator')}>
              <Calculator size={18} />
              <span>{currentT.btnCalc}</span>
            </button>
            <button className="btn btn-secondary btn-hero-store" onClick={() => handleNav('store')}>
              <span>{currentT.btnStore}</span>
              <ArrowLeft size={18} className="arrow-icon-flip" />
            </button>
          </motion.div>

          {/* Stats Summary */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hero-stats"
          >
            <div className="stat-item">
              <span className="stat-number">{currentT.statProjects.split(' ')[0]}</span>
              <span className="stat-label">{currentT.statProjects.substring(currentT.statProjects.indexOf(' ') + 1)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{currentT.statExp.split(' ')[0]}</span>
              <span className="stat-label">{currentT.statExp.substring(currentT.statExp.indexOf(' ') + 1)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{currentT.statSat.split(' ')[0]}</span>
              <span className="stat-label">{currentT.statSat.substring(currentT.statSat.indexOf(' ') + 1)}</span>
            </div>
          </motion.div>
        </div>

        {/* Custom Animated SVG Blueprint illustration */}
        <div className="hero-illustration">
          <div className="illustration-wrapper glass-panel">
            <svg viewBox="0 0 500 500" className="blueprint-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Grid Background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border-color)" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="lightningGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" rx="16" />

              {/* Blueprint Outline Building */}
              <rect x="150" y="160" width="200" height="180" rx="8" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="150" y1="220" x2="350" y2="220" stroke="var(--border-color)" strokeWidth="1.5" />
              <line x1="150" y1="280" x2="350" y2="280" stroke="var(--border-color)" strokeWidth="1.5" />
              
              {/* Windows Wireframe */}
              <rect x="175" y="180" width="30" height="25" rx="3" stroke="var(--border-color)" strokeWidth="1.5" />
              <rect x="235" y="180" width="30" height="25" rx="3" stroke="var(--border-color)" strokeWidth="1.5" />
              <rect x="295" y="180" width="30" height="25" rx="3" stroke="var(--border-color)" strokeWidth="1.5" />
              
              <rect x="175" y="240" width="30" height="25" rx="3" stroke="var(--border-color)" strokeWidth="1.5" />
              <rect x="235" y="240" width="30" height="25" rx="3" stroke="var(--border-color)" strokeWidth="1.5" />
              <rect x="295" y="240" width="30" height="25" rx="3" stroke="var(--border-color)" strokeWidth="1.5" />

              <rect x="235" y="300" width="30" height="40" rx="2" stroke="var(--text-muted)" strokeWidth="1.5" />

              {/* Ground Level Line */}
              <line x1="50" y1="340" x2="450" y2="340" stroke="var(--text-secondary)" strokeWidth="4" />
              <path d="M 50 340 L 40 355 M 100 340 L 90 355 M 150 340 L 140 355 M 200 340 L 190 355 M 250 340 L 240 355 M 300 340 L 290 355 M 350 340 L 340 355 M 400 340 L 390 355 M 450 340 L 440 355" stroke="var(--border-color)" strokeWidth="1.5" />

              {/* Grounding Pit (Chاه ارت) */}
              <circle cx="250" cy="420" r="45" stroke="var(--accent-copper)" strokeWidth="2" strokeDasharray="3 3" />
              <rect x="240" y="410" width="20" height="30" fill="var(--bg-tertiary)" stroke="var(--accent-copper)" strokeWidth="2" />
              <line x1="250" y1="410" x2="250" y2="440" stroke="var(--accent-gold)" strokeWidth="2" />
              
              {/* Copper Plate in Ground */}
              <rect x="220" y="435" width="60" height="8" rx="2" fill="var(--accent-copper)" className="glow-item" />
              
              {/* Soil dissipation waves */}
              <circle cx="250" cy="438" r="15" stroke="var(--accent-copper)" strokeWidth="1" opacity="0.6" className="dissipation-wave wave-1" />
              <circle cx="250" cy="438" r="28" stroke="var(--accent-copper)" strokeWidth="1" opacity="0.4" className="dissipation-wave wave-2" />
              <circle cx="250" cy="438" r="42" stroke="var(--accent-copper)" strokeWidth="1" opacity="0.2" className="dissipation-wave wave-3" />

              {/* Lightning Rod (صاعقه‌گیر) */}
              <line x1="250" y1="120" x2="250" y2="160" stroke="var(--accent-gold)" strokeWidth="3" />
              <path d="M 245 125 L 250 110 L 255 125 Z" fill="var(--accent-gold)" />
              <circle cx="250" cy="110" r="6" fill="var(--accent-gold)" className="lightning-receiver-glow" />

              {/* Down Conductor (سیم هادی میانی) */}
              <path d="M 250 160 L 140 160 L 140 340 L 250 340 L 250 410" stroke="var(--accent-copper)" strokeWidth="2.5" strokeLinecap="round" />

              {/* Storm Cloud */}
              <path d="M 120 70 Q 110 50 130 40 Q 150 20 180 30 Q 200 15 220 30 Q 240 20 250 40 Q 270 30 290 45 Q 310 35 320 55 Q 340 50 340 70 Z" fill="var(--bg-tertiary)" stroke="var(--border-color)" strokeWidth="2" />

              {/* Animated Lightning Bolt */}
              <path d="M 200 65 L 235 90 L 220 95 L 250 110" stroke="url(#lightningGrad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="lightning-bolt" />

              {/* Spark Glow on Receiver */}
              <circle cx="250" cy="110" r="15" fill="var(--accent-gold)" opacity="0.2" className="spark-glow" />
            </svg>
            
            {/* Overlay Diagram Labels */}
            <div className="svg-label label-cloud" style={{ top: '10%', right: '15%' }}>
              <span>{lang === 'fa' ? 'ابر صاعقه‌دار' : 'Storm Cloud'}</span>
            </div>
            <div className="svg-label label-rod" style={{ top: '25%', left: '30%' }}>
              <span>{lang === 'fa' ? 'صاعقه‌گیر فرانکلین' : 'Lightning Rod'}</span>
            </div>
            <div className="svg-label label-conductor" style={{ top: '48%', left: '8%' }}>
              <span>{lang === 'fa' ? 'هادی میانی' : 'Down Conductor'}</span>
            </div>
            <div className="svg-label label-pit" style={{ bottom: '15%', right: '15%' }}>
              <span>{lang === 'fa' ? 'چاه ارت استاندارد' : 'Standard Earth Pit'}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding: 60px 0;
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at 10% 20%, rgba(249, 115, 22, 0.05) 0%, transparent 50%);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: center;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: right;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(249, 115, 22, 0.08);
          border: 1px solid rgba(249, 115, 22, 0.2);
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--accent-copper);
          margin-bottom: 24px;
        }

        .badge-icon-copper {
          color: var(--accent-copper);
        }

        .hero-title {
          font-size: 2.8rem;
          font-weight: 900;
          line-height: 1.25;
          margin-bottom: 20px;
          color: var(--text-primary);
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--accent-copper) 0%, var(--accent-gold) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 36px;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 48px;
          width: 100%;
        }

        .btn-hero-calc {
          padding: 14px 28px;
          font-size: 1rem;
        }

        .btn-hero-store {
          padding: 14px 28px;
          font-size: 1rem;
        }

        .hero-stats {
          display: flex;
          gap: 40px;
          border-top: 1px solid var(--border-color);
          padding-top: 32px;
          width: 100%;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--accent-copper);
          line-height: 1;
          margin-bottom: 6px;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        /* SVG Blueprint styling */
        .hero-illustration {
          position: relative;
        }

        .illustration-wrapper {
          padding: 16px;
          position: relative;
          overflow: hidden;
        }

        .blueprint-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Label Styles over SVG */
        .svg-label {
          position: absolute;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-secondary);
          box-shadow: var(--shadow-sm);
          pointer-events: none;
        }

        /* Animations for SVG */
        .lightning-bolt {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: lightningStrike 6s infinite linear;
        }

        .spark-glow {
          transform-origin: 250px 110px;
          animation: sparkPulse 6s infinite ease-in-out;
        }

        .lightning-receiver-glow {
          animation: receiverGlow 2s infinite alternate;
        }

        .dissipation-wave {
          transform-origin: 250px 438px;
          animation: waveOut 4s infinite linear;
        }

        .wave-2 {
          animation-delay: 1.3s;
        }

        .wave-3 {
          animation-delay: 2.6s;
        }

        @keyframes lightningStrike {
          0%, 80% {
            stroke-dashoffset: 200;
            opacity: 0;
          }
          81% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          82% {
            opacity: 0.3;
          }
          83% {
            opacity: 1;
          }
          85% {
            stroke-dashoffset: 200;
            opacity: 0;
          }
          100% {
            stroke-dashoffset: 200;
            opacity: 0;
          }
        }

        @keyframes sparkPulse {
          0%, 80% {
            transform: scale(0);
            opacity: 0;
          }
          81% {
            transform: scale(1.5);
            opacity: 0.8;
          }
          83% {
            transform: scale(1.2);
            opacity: 0.5;
          }
          87% {
            transform: scale(0);
            opacity: 0;
          }
          100% {
            transform: scale(0);
            opacity: 0;
          }
        }

        @keyframes receiverGlow {
          from {
            filter: drop-shadow(0 0 2px var(--accent-gold));
            r: 5px;
          }
          to {
            filter: drop-shadow(0 0 10px var(--accent-gold));
            r: 8px;
          }
        }

        @keyframes waveOut {
          0% {
            transform: scale(0.3);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        /* LTR Overrides */
        [dir="ltr"] .hero-content {
          text-align: left;
          align-items: flex-start;
        }

        [dir="ltr"] .stat-item {
          align-items: flex-start;
        }

        [dir="ltr"] .arrow-icon-flip {
          transform: rotate(180deg);
        }

        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .hero-title {
            font-size: 2.2rem;
          }
          
          .hero-content {
            align-items: center;
            text-align: center;
          }

          .hero-actions {
            justify-content: center;
          }

          .hero-stats {
            justify-content: center;
            gap: 24px;
          }
          
          .stat-item {
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;
