import { Outlet } from 'react-router-dom';
import AuthModal from '../common/AuthModal';
import BackToTop from '../common/BackToTop';
import Footer from '../common/Footer';
import Navbar from '../common/Navbar';

export default function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
      <AuthModal />
      <BackToTop />
    </div>
  );
}
