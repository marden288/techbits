import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import './styles/global.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import OrdersPage from './pages/OrdersPage';
import WishlistPage from './pages/WishlistPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminDashboard from './pages/AdminDashboard';

const PAGE_MAP = {
  home:     <HomePage />,
  products: <ProductsPage />,
  product:  <ProductDetailPage />,
  cart:     <CartPage />,
  checkout: <CheckoutPage />,
  login:    <LoginPage />,
  orders:   <OrdersPage />,
  wishlist: <WishlistPage />,
  about:    <AboutPage />,
  contact:  <ContactPage />,
  admin:    <AdminDashboard />,
};

function AppContent() {
  const { state } = useApp();

  useEffect(() => {
    document.body.className = state.darkMode ? '' : 'light-mode';
  }, [state.darkMode]);

  return (
    <>
      <Navbar />
      <main key={state.page}>
        {PAGE_MAP[state.page] || <HomePage />}
      </main>
      <Footer />
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}