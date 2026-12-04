import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomizationModal from './components/CustomizationModal';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import MyOrdersPage from './pages/MyOrdersPage';
import { api } from './services/api';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [activePage, setActivePage] = useState('home');
  const [postLoginRedirect, setPostLoginRedirect] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Modals & Flows
  const [customizingProduct, setCustomizingProduct] = useState(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);
  const [trackedOrderNumber, setTrackedOrderNumber] = useState('');

  // Initial Data Fetch from Spring Boot REST API
  const fetchData = async () => {
    try {
      const [cats, prods, popular, best] = await Promise.all([
        api.getCategories().catch(() => []),
        api.getProducts().catch(() => []),
        api.getPopularProducts().catch(() => []),
        api.getBestSellers().catch(() => []),
      ]);
      setCategories(cats || []);
      setProducts(prods || []);
      setPopularProducts(popular || []);
      setBestSellers(best || []);
    } catch (err) {
      console.error('Failed to load initial cafe data:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenCustomize = (product) => {
    setCustomizingProduct(product);
  };

  const handleCloseCustomize = () => {
    setCustomizingProduct(null);
  };

  const handleProceedToCheckout = () => {
    if (!isAuthenticated) {
      setPostLoginRedirect('checkout');
      setActivePage('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = () => {
    const target = postLoginRedirect || 'home';
    setPostLoginRedirect(null);
    setActivePage(target);
  };

  const handleRequireAuthFromCheckout = (targetAuthPage) => {
    setPostLoginRedirect('checkout');
    setActivePage(targetAuthPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderPlaced = (order) => {
    setLastPlacedOrder(order);
    setActivePage('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackOrder = (orderNumber) => {
    setTrackedOrderNumber(orderNumber);
    setActivePage('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navigation Bar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Dynamic Page Content */}
      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <Home
            categories={categories}
            products={products}
            popularProducts={popularProducts}
            bestSellers={bestSellers}
            onCustomize={handleOpenCustomize}
            setActivePage={setActivePage}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {activePage === 'menu' && (
          <MenuPage
            categories={categories}
            products={products}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onCustomize={handleOpenCustomize}
          />
        )}

        {activePage === 'login' && (
          <LoginPage
            setActivePage={setActivePage}
            postLoginRedirect={postLoginRedirect}
            onLoginSuccess={handleAuthSuccess}
          />
        )}

        {activePage === 'register' && (
          <RegisterPage
            setActivePage={setActivePage}
            postLoginRedirect={postLoginRedirect}
            onRegisterSuccess={handleAuthSuccess}
          />
        )}

        {activePage === 'profile' && (
          <ProfilePage setActivePage={setActivePage} />
        )}

        {activePage === 'my-orders' && (
          <MyOrdersPage
            setActivePage={setActivePage}
            onTrackOrder={handleTrackOrder}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            setActivePage={setActivePage}
            onOrderPlaced={handleOrderPlaced}
            onRequireAuth={handleRequireAuthFromCheckout}
          />
        )}

        {activePage === 'confirmation' && (
          <OrderConfirmationPage
            order={lastPlacedOrder}
            setActivePage={setActivePage}
            onTrackOrder={handleTrackOrder}
          />
        )}

        {activePage === 'track' && (
          <OrderTrackingPage
            initialOrderNumber={trackedOrderNumber}
            setActivePage={setActivePage}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Customization Modal */}
      <CustomizationModal
        product={customizingProduct}
        isOpen={!!customizingProduct}
        onClose={handleCloseCustomize}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer onProceedToCheckout={handleProceedToCheckout} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
