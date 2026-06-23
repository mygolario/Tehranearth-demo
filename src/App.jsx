import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Store from './components/Store';
import Calculator from './components/Calculator';
import Services from './components/Services';
import Projects from './components/Projects';
import Review from './components/Review';
import Footer from './components/Footer';
import Cart from './components/Cart';

function App() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('fa'); // 'fa' (Persian) or 'en' (English)
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync theme with HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Sync dir and lang with document
  useEffect(() => {
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Cart Operations
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open cart drawer on add
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Navigations linking to specific tabs
  const handleNav = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`app-wrapper ${theme} ${lang === 'fa' ? 'rtl' : 'ltr'}`}>
      {/* Header Sticky */}
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        activeTab={activeTab}
        setActiveTab={handleNav}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        setIsCartOpen={setIsCartOpen}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Layout with Framer Motion Page transitions */}
      <main className="main-content" style={{ minHeight: 'calc(100vh - 350px)', paddingTop: '80px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + lang}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'home' && (
              <>
                <Hero lang={lang} handleNav={handleNav} />
                <Projects lang={lang} limit={3} handleNav={handleNav} />
                <Services lang={lang} handleNav={handleNav} />
                <Review lang={lang} />
              </>
            )}

            {activeTab === 'store' && (
              <Store
                lang={lang}
                addToCart={addToCart}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            )}

            {activeTab === 'calculator' && (
              <Calculator lang={lang} handleNav={handleNav} addToCart={addToCart} />
            )}

            {activeTab === 'services' && (
              <Services lang={lang} handleNav={handleNav} />
            )}

            {activeTab === 'projects' && (
              <Projects lang={lang} handleNav={handleNav} />
            )}

            {activeTab === 'contact' && (
              <Review lang={lang} isContactOnly={true} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer lang={lang} handleNav={handleNav} />

      {/* Sliding Shopping Cart Panel */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        lang={lang}
      />
    </div>
  );
}

export default App;
