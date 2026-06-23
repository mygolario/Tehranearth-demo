import React from 'react';
import { X, Trash2, Plus, Minus, Send, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Cart({ isOpen, onClose, cartItems, updateQuantity, removeFromCart, clearCart, lang }) {
  const isRTL = lang === 'fa';
  
  // Calculate Subtotal
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const t = {
    fa: {
      title: 'سبد خرید شما',
      empty: 'سبد خرید شما خالی است.',
      emptySub: 'می‌توانید از بخش فروشگاه آنلاین، تجهیزات مورد نیاز خود را به سبد اضافه کنید.',
      subtotal: 'مجموع کل اقلام:',
      orderText: 'ثبت و استعلام نهایی از واتساپ',
      clearAll: 'خالی کردن سبد',
      unit: 'تومان',
      qty: 'تعداد:',
      itemCount: 'قلم کالا'
    },
    en: {
      title: 'Your Shopping Cart',
      empty: 'Your cart is empty.',
      emptySub: 'Browse the store to add grounding and safety equipment to your cart.',
      subtotal: 'Estimated Subtotal:',
      orderText: 'Place Order & Get Quote via WhatsApp',
      clearAll: 'Clear Cart',
      unit: 'IRT',
      qty: 'Qty:',
      itemCount: 'items'
    }
  };

  const currentT = t[lang];

  // WhatsApp Message Generator
  const handleCheckoutWhatsApp = () => {
    if (cartItems.length === 0) return;

    let message = '';
    
    if (lang === 'fa') {
      message += `سلام وقت بخیر،\nمن این لیست اقلام را از وبسایت تهران ارت آماده کرده‌ام و درخواست استعلام قیمت نهایی و صدور پیش‌فاکتور دارم:\n\n`;
      cartItems.forEach((item, index) => {
        message += `${index + 1}. **${item.name}**\n`;
        message += `   تعداد: ${item.quantity} ${item.unit} | قیمت پایه: ${item.price.toLocaleString()} تومان\n`;
        message += `   قیمت کل این قلم: ${(item.price * item.quantity).toLocaleString()} تومان\n\n`;
      });
      message += `-------------------------\n`;
      message += `**مجموع کل تقریبی: ${subtotal.toLocaleString()} تومان**\n`;
      message += `لطفا نحوه تسویه و فاکتور رسمی را هماهنگ بفرمایید. تشکر.`;
    } else {
      message += `Hello, Good day,\nI compiled this list of grounding items from the Tehran Earth website and would like a final price quote and pro-forma invoice:\n\n`;
      cartItems.forEach((item, index) => {
        message += `${index + 1}. **${item.enName}**\n`;
        message += `   Qty: ${item.quantity} ${item.enUnit} | Unit Price: ${item.price.toLocaleString()} IRT\n`;
        message += `   Line Total: ${(item.price * item.quantity).toLocaleString()} IRT\n\n`;
      });
      message += `-------------------------\n`;
      message += `**Total Estimated Subtotal: ${subtotal.toLocaleString()} IRT**\n`;
      message += `Please advise on payment terms and shipping. Thank you.`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/989021385010?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  // Drawer slide animations based on layout direction (sliding from left for RTL, right for LTR)
  const drawerVariants = {
    closed: {
      x: isRTL ? '-100%' : '100%',
      transition: { type: 'tween', duration: 0.3 }
    },
    open: {
      x: 0,
      transition: { type: 'tween', duration: 0.3 }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="cart-backdrop"
          />

          {/* Sliding Panel */}
          <motion.div
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="cart-drawer glass-panel"
          >
            {/* Header */}
            <div className="cart-header-area">
              <h3 className="cart-drawer-title">
                <ShoppingBag size={20} className="header-cart-icon" />
                <span>{currentT.title}</span>
                <span className="cart-badge-count">
                  ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} {currentT.itemCount})
                </span>
              </h3>
              <button onClick={onClose} className="btn-close-cart" aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            {/* Content List */}
            <div className="cart-items-container">
              {cartItems.length > 0 ? (
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item-row">
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">
                          {lang === 'fa' ? item.name : item.enName}
                        </h4>
                        
                        <div className="cart-item-price-info">
                          <span>
                            {item.price.toLocaleString()} {currentT.unit}
                          </span>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="cart-item-actions">
                        <div className="qty-selectors">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="qty-action-btn"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-value-display">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="qty-action-btn"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="cart-remove-trash-btn"
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="cart-empty-panel">
                  <ShoppingBag size={48} className="empty-cart-huge-icon" />
                  <h4>{currentT.empty}</h4>
                  <p>{currentT.emptySub}</p>
                </div>
              )}
            </div>

            {/* Footer Calculation & Checkout */}
            {cartItems.length > 0 && (
              <div className="cart-footer-area">
                <div className="cart-subtotal-row">
                  <span className="subtotal-lbl">{currentT.subtotal}</span>
                  <span className="subtotal-val">
                    {subtotal.toLocaleString()} {currentT.unit}
                  </span>
                </div>

                <div className="cart-action-buttons">
                  <button 
                    onClick={handleCheckoutWhatsApp}
                    className="btn btn-primary btn-checkout-whatsapp"
                  >
                    <Send size={16} className="send-icon-dir" />
                    <span>{currentT.orderText}</span>
                  </button>

                  <button 
                    onClick={clearCart}
                    className="btn btn-outline btn-clear-cart"
                  >
                    <Trash2 size={16} />
                    <span>{currentT.clearAll}</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}

      {/* Embedded CSS style rules for Cart drawer */}
      <style>{`
        .cart-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 1999;
          background: #000000;
          opacity: 0.5;
        }

        .cart-drawer {
          position: fixed;
          top: 0;
          bottom: 0;
          width: 100%;
          max-width: 480px;
          z-index: 2000;
          border-radius: 0;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
          padding: 24px;
        }

        /* Directional layouts */
        [dir="rtl"] .cart-drawer {
          left: 0;
          border-right: 1px solid var(--border-color);
        }

        [dir="ltr"] .cart-drawer {
          right: 0;
          border-left: 1px solid var(--border-color);
        }

        .cart-header-area {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-color);
        }

        .cart-drawer-title {
          font-size: 1.25rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-primary);
        }

        .header-cart-icon {
          color: var(--accent-copper);
        }

        .cart-badge-count {
          font-size: 0.9rem;
          font-weight: 400;
          color: var(--text-secondary);
        }

        .btn-close-cart {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          transition: background var(--transition-fast), color var(--transition-fast);
        }

        .btn-close-cart:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .cart-items-container {
          flex: 1;
          overflow-y: auto;
          padding: 20px 0;
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cart-item-row {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: border-color var(--transition-fast);
        }

        .cart-item-row:hover {
          border-color: var(--accent-copper-glow);
        }

        .cart-item-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .cart-item-name {
          font-size: 0.95rem;
          font-weight: 700;
          line-height: 1.45;
          color: var(--text-primary);
        }

        .cart-item-price-info {
          font-size: 0.85rem;
          color: var(--accent-copper);
          font-weight: 600;
          font-family: var(--font-en);
        }

        .cart-item-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 12px;
        }

        .qty-selectors {
          display: flex;
          align-items: center;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 2px;
        }

        .qty-action-btn {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          border-radius: 4px;
          transition: background var(--transition-fast), color var(--transition-fast);
        }

        .qty-action-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .qty-value-display {
          width: 32px;
          text-align: center;
          font-size: 0.9rem;
          font-weight: bold;
          font-family: var(--font-en);
        }

        .cart-remove-trash-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }

        .cart-remove-trash-btn:hover {
          color: #ef4444;
        }

        /* Empty state */
        .cart-empty-panel {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px;
          color: var(--text-secondary);
        }

        .empty-cart-huge-icon {
          color: var(--text-muted);
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .cart-empty-panel h4 {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: var(--text-primary);
        }

        .cart-empty-panel p {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Footer calculations */
        .cart-footer-area {
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cart-subtotal-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .subtotal-lbl {
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .subtotal-val {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--accent-copper);
          font-family: var(--font-en);
        }

        .cart-action-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .btn-checkout-whatsapp {
          width: 100%;
          padding: 14px;
          font-weight: bold;
        }

        .btn-clear-cart {
          width: 100%;
          padding: 12px;
          font-size: 0.85rem;
        }

        /* Flip directions for icons depending on dir */
        [dir="ltr"] .send-icon-dir {
          transform: rotate(0);
        }
        
        [dir="rtl"] .send-icon-dir {
          transform: rotate(180deg);
        }
      `}</style>
    </AnimatePresence>
  );
}

export default Cart;
