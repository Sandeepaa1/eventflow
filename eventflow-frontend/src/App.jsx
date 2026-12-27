import { useEffect } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import RoleRoute from './components/common/RoleRoute';
import DashboardLayout from './components/layout/DashboardLayout';
import MainLayout from './components/layout/MainLayout';
import { useAuth } from './context/AuthContext';
import AboutPage from './pages/AboutPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminEventsPage from './pages/admin/AdminEventsPage';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import ContactPage from './pages/ContactPage';
import DashboardPage from './pages/DashboardPage';
import EventDetailsPage from './pages/EventDetailsPage';
import EventsPage from './pages/EventsPage';
import FaqPage from './pages/FaqPage';
import HomePage from './pages/HomePage';
import ManageEventsPage from './pages/ManageEventsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import NotFoundPage from './pages/NotFoundPage';
import OrganizerBookingsPage from './pages/OrganizerBookingsPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';

function AuthModalRedirect({ mode = 'login' }) {
  const { isAuthenticated, openAuthModal } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      openAuthModal(mode);
    }
    navigate('/', { replace: true });
  }, [isAuthenticated, mode, navigate, openAuthModal]);

  return null;
}

export default function App() {
  return (
    <Routes>
      {/* Public & Attendee Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="/login" element={<AuthModalRedirect mode="login" />} />
        <Route path="/register" element={<AuthModalRedirect mode="register" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin Only Routes (RBAC: ADMIN) */}
      <Route
        path="/admin"
        element={
          <RoleRoute allowedRoles={['ADMIN']}>
            <DashboardLayout />
          </RoleRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="users" element={<ManageUsersPage />} />
        <Route path="events" element={<AdminEventsPage />} />
        <Route path="bookings" element={<AdminBookingsPage />} />
      </Route>

      {/* Organizer + Admin Routes (RBAC: ORGANIZER, ADMIN) */}
      <Route
        path="/dashboard"
        element={
          <RoleRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
            <DashboardLayout />
          </RoleRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="events" element={<ManageEventsPage />} />
        <Route path="bookings" element={<OrganizerBookingsPage />} />
      </Route>
    </Routes>
  );
}
