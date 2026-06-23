import React, { useState } from 'react';
import { Star, Send, MapPin, Phone, Mail, Award, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

function Review({ lang, isContactOnly = false }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const t = {
    fa: {
      reviewTitle: 'نظرات و میزان رضایت مشتریان',
      reviewSubtitle: 'دیدگاه خود را در مورد خدمات مهندسی و کالاهای تهران ارت با ما به اشتراک بگذارید.',
      ratingLabel: 'میزان رضایت شما از خدمات ما:',
      commentPlaceholder: 'دیدگاه یا انتقاد خود را بنویسید...',
      namePlaceholder: 'نام و نام خانوادگی (اختیاری)...',
      contactPlaceholder: 'شماره تماس یا ایمیل (اختیاری)...',
      submitBtn: 'ارسال بازخورد',
      successMsg: 'دیدگاه شما با موفقیت ثبت شد. از همکاری شما متشکریم!',
      ratingStats: '(۴۳۶ رای، ۹۴٪ رضایت مشتریان)',
      
      contactTitle: 'ارتباط با دفتر فروش تهران ارت',
      contactSubtitle: 'جهت سفارش تجهیزات چاه ارت، صاعقه‌گیر و مشاوره با کارشناسان ما تماس بگیرید.',
      phoneLabel: 'شماره‌های تماس دفتر:',
      faxLabel: 'شماره تلفکس:',
      waLabel: 'واتساپ و پیام‌رسان‌ها:',
      mailLabel: 'پست الکترونیکی:',
      addrLabel: 'آدرس دفتر مرکزی:',
      addrText: 'تهران، لاله زار جنوبی، مجتمع تجاری بوشهری، طبقه دوم، پلاک ۶۰',
      workingHours: 'ساعات کاری: شنبه تا چهارشنبه ۹ الی ۱۸ | پنجشنبه ۹ الی ۱۴',
      mapTitle: 'موقعیت دفتر در لاله زار تهران'
    },
    en: {
      reviewTitle: 'Customer Reviews & Feedback',
      reviewSubtitle: 'Share your thoughts regarding Tehran Earth engineering services or product supply.',
      ratingLabel: 'Your satisfaction rating:',
      commentPlaceholder: 'Write your feedback or comments here...',
      namePlaceholder: 'Your Name (Optional)...',
      contactPlaceholder: 'Phone or Email (Optional)...',
      submitBtn: 'Submit Review',
      successMsg: 'Thank you! Your feedback has been successfully submitted.',
      ratingStats: '(436 votes, 94% customer satisfaction)',
      
      contactTitle: 'Contact Tehran Earth Sales Office',
      contactSubtitle: 'Get in touch for custom designs, earthing certifications, or direct equipment orders.',
      phoneLabel: 'Office Phones:',
      faxLabel: 'Fax Number:',
      waLabel: 'WhatsApp / Support:',
      mailLabel: 'Email Address:',
      addrLabel: 'Main Office Address:',
      addrText: 'No. 60, Second Floor, Boshehri Complex, South Lalezar St., Tehran, Iran',
      workingHours: 'Working Hours: Sat - Wed: 9:00 - 18:00 | Thu: 9:00 - 14:00',
      mapTitle: 'Office Location Map (Lalezar)'
    }
  };

  const currentT = t[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitLoading(false);
      setSubmitted(true);
      setComment('');
      setName('');
      setContact('');
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section className="review-section">
      <div className="container">
        
        {isContactOnly ? (
          /* standalone CONTACT layout */
          <div className="contact-standalone-grid">
            {/* Contact Details Column */}
            <div className="contact-details-box glass-panel">
              <h2 className="section-title">{currentT.contactTitle}</h2>
              <p className="contact-subtitle-text">{currentT.contactSubtitle}</p>
              
              <ul className="contact-info-list">
                <li>
                  <Phone className="contact-info-icon" />
                  <div>
                    <span className="info-lbl">{currentT.phoneLabel}</span>
                    <span className="info-val en-text">
                      +98 (21) 33950121 <br />
                      +98 (21) 33950122
                    </span>
                  </div>
                </li>
                <li>
                  <Phone className="contact-info-icon" style={{ opacity: 0.7 }} />
                  <div>
                    <span className="info-lbl">{currentT.faxLabel}</span>
                    <span className="info-val en-text">+98 (21) 33960119</span>
                  </div>
                </li>
                <li>
                  <Mail className="contact-info-icon" />
                  <div>
                    <span className="info-lbl">{currentT.mailLabel}</span>
                    <span className="info-val en-text">info@TehranEarth.com</span>
                  </div>
                </li>
                <li>
                  <MapPin className="contact-info-icon" />
                  <div>
                    <span className="info-lbl">{currentT.addrLabel}</span>
                    <span className="info-val">{currentT.addrText}</span>
                  </div>
                </li>
                <li>
                  <Clock className="contact-info-icon" />
                  <div>
                    <span className="info-val text-muted-val">{currentT.workingHours}</span>
                  </div>
                </li>
              </ul>

              {/* Quick WhatsApp Link Button */}
              <div className="wa-quick-connect">
                <a 
                  href="https://wa.me/989021385010" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-quick-wa"
                >
                  <span>{lang === 'fa' ? 'ارسال پیام در واتساپ (۰۹۰۲۱۳۸۵۰۱۰)' : 'Message on WhatsApp (+989021385010)'}</span>
                </a>
              </div>
            </div>

            {/* Custom SVG Blueprint Map Column */}
            <div className="contact-map-box glass-panel">
              <h3 className="panel-title">{currentT.mapTitle}</h3>
              <div className="blueprint-map-container">
                <svg viewBox="0 0 300 240" fill="none" className="map-vector-svg" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="mapGrid" width="15" height="15" patternUnits="userSpaceOnUse">
                      <rect width="15" height="15" fill="none" stroke="var(--border-color)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#mapGrid)" rx="8" />

                  {/* Roads grid (Lalezar style) */}
                  {/* South Lalezar St */}
                  <rect x="120" y="0" width="40" height="240" fill="var(--bg-tertiary)" opacity="0.6" />
                  <line x1="120" y1="0" x2="120" y2="240" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="160" y1="0" x2="160" y2="240" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Side Alley 1 */}
                  <rect x="0" y="80" width="120" height="25" fill="var(--bg-tertiary)" opacity="0.6" />
                  <line x1="0" y1="80" x2="120" y2="80" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="105" x2="120" y2="105" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Side Alley 2 */}
                  <rect x="160" y="140" width="140" height="25" fill="var(--bg-tertiary)" opacity="0.6" />
                  <line x1="160" y1="140" x2="300" y2="140" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="160" y1="165" x2="300" y2="165" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Buildings */}
                  <rect x="20" y="15" width="80" height="50" rx="3" fill="var(--bg-secondary)" stroke="var(--border-color)" />
                  <rect x="180" y="25" width="100" height="90" rx="3" fill="var(--bg-secondary)" stroke="var(--border-color)" />
                  <rect x="20" y="125" width="80" height="90" rx="3" fill="var(--bg-secondary)" stroke="var(--border-color)" />
                  
                  {/* Boshehri Complex (مجتمع بوشهری) */}
                  <rect x="180" y="180" width="100" height="45" rx="4" fill="var(--accent-copper-glow)" stroke="var(--accent-copper)" strokeWidth="1.5" />
                  <text x="230" y="207" fill="var(--accent-copper)" fontSize="8" fontWeight="bold" textAnchor="middle">
                    {lang === 'fa' ? 'مجتمع تجاری بوشهری' : 'Boshehri Complex'}
                  </text>
                  <text x="230" y="218" fill="var(--text-primary)" fontSize="6" textAnchor="middle">
                    {lang === 'fa' ? 'پلاک ۶۰ - طبقه ۲' : 'Unit 60, Fl 2'}
                  </text>

                  {/* Text labels for streets */}
                  <text x="140" y="120" fill="var(--text-secondary)" fontSize="8" transform="rotate(-90 140 120)" textAnchor="middle" letterSpacing="1">
                    {lang === 'fa' ? 'خیابان لاله زار جنوبی' : 'South Lalezar St.'}
                  </text>

                  {/* Glowing Location Pin */}
                  <g className="map-pin-glow">
                    <circle cx="180" cy="180" r="10" fill="var(--accent-gold)" opacity="0.4" className="animate-pulse-glow" />
                    <circle cx="180" cy="180" r="4" fill="var(--accent-gold)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        ) : (
          /* normal REVIEW form layout (shown on home page) */
          <div className="review-inner-box glass-panel">
            <h2 className="section-title">{currentT.reviewTitle}</h2>
            <p className="review-subtitle-text">{currentT.reviewSubtitle}</p>

            <div className="review-stats-summary">
              <div className="review-stars-static">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={20} fill="var(--accent-gold)" stroke="var(--accent-gold)" />
                ))}
              </div>
              <span className="stats-label">{currentT.ratingStats}</span>
            </div>

            {submitted ? (
              <div className="submit-success-alert">
                <CheckCircle size={28} className="success-check-icon" />
                <p>{currentT.successMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="review-input-form">
                {/* Star Selector */}
                <div className="star-rating-selector">
                  <span className="selector-label">{currentT.ratingLabel}</span>
                  <div className="stars-row">
                    {[1, 2, 3, 4, 5].map((s) => {
                      const isActive = s <= (hoverRating || rating);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRating(s)}
                          onMouseEnter={() => setHoverRating(s)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="star-btn"
                        >
                          <Star
                            size={26}
                            fill={isActive ? 'var(--accent-gold)' : 'transparent'}
                            stroke={isActive ? 'var(--accent-gold)' : 'var(--text-muted)'}
                            className="interactive-star"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-group">
                  <textarea
                    required
                    rows={4}
                    placeholder={currentT.commentPlaceholder}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="form-input text-area-review"
                  />
                </div>

                <div className="form-inputs-row">
                  <input
                    type="text"
                    placeholder={currentT.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder={currentT.contactPlaceholder}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="submit-row-btn">
                  <button
                    type="submit"
                    className="btn btn-primary btn-submit-feedback"
                    disabled={submitLoading}
                  >
                    {submitLoading ? (
                      <span className="spinner-loader"></span>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>{currentT.submitBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>

      <style>{`
        .review-section {
          padding: 60px 0;
          border-top: 1px solid var(--border-color);
        }

        .review-inner-box {
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
          text-align: right;
        }

        .review-subtitle-text {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-top: 8px;
        }

        .review-stats-summary {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 20px 0 32px;
        }

        .review-stars-static {
          display: flex;
          gap: 4px;
        }

        .stats-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        /* Star rating selector */
        .star-rating-selector {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .selector-label {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .stars-row {
          display: flex;
          gap: 8px;
        }

        .star-btn {
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
        }

        .interactive-star {
          transition: transform 0.15s ease, filter 0.15s ease;
        }

        .star-btn:hover .interactive-star {
          transform: scale(1.2);
          filter: drop-shadow(0 0 4px var(--accent-gold));
        }

        .text-area-review {
          resize: none;
        }

        .form-inputs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
        }

        .submit-row-btn {
          display: flex;
          justify-content: flex-end;
        }

        .btn-submit-feedback {
          padding: 12px 28px;
        }

        .submit-success-alert {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 30px;
          background: rgba(34, 197, 94, 0.08);
          border: 1px solid rgba(34, 197, 94, 0.2);
          border-radius: 12px;
          color: #22c55e;
          text-align: center;
        }

        .success-check-icon {
          color: #22c55e;
        }

        /* Contact standalone styles */
        .contact-standalone-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 32px;
          align-items: start;
        }

        .contact-details-box {
          padding: 40px;
          text-align: right;
        }

        .contact-subtitle-text {
          font-size: 1rem;
          color: var(--text-secondary);
          margin: 8px 0 32px;
        }

        .contact-info-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .contact-info-list li {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .contact-info-icon {
          color: var(--accent-copper);
          margin-top: 4px;
          flex-shrink: 0;
        }

        .info-lbl {
          display: block;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 2px;
        }

        .info-val {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .text-muted-val {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .wa-quick-connect {
          margin-top: 32px;
          border-top: 1px solid var(--border-color);
          padding-top: 24px;
        }

        .btn-quick-wa {
          width: 100%;
          padding: 14px;
          font-weight: bold;
        }

        /* Map styling */
        .contact-map-box {
          padding: 24px;
        }

        .blueprint-map-container {
          width: 100%;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
        }

        .map-vector-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Directional settings */
        [dir="ltr"] .review-inner-box,
        [dir="ltr"] .contact-details-box {
          text-align: left;
        }

        [dir="ltr"] .submit-row-btn {
          justify-content: flex-start;
        }

        [dir="ltr"] .star-rating-selector {
          flex-direction: row;
        }

        @media (max-width: 992px) {
          .contact-standalone-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .form-inputs-row {
            grid-template-columns: 1fr;
          }
          
          .star-rating-selector {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
        }
      `}</style>
    </section>
  );
}

export default Review;
