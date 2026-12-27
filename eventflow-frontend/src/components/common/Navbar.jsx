import { useState } from 'react';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Ticket,
  X,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials, getRoleBadgeVariant } from '../../utils/formatters';
import Badge from './Badge';
import BrandLogo from './BrandLogo';
import ConfirmModal from './ConfirmModal';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, isOrganizer, logout, openAuthModal } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const navigate = useNavigate();

  const handleConfirmLogout = () => {
    setConfirmLogout(false);
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <BrandLogo theme="light" size={36} />
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/events" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Explore Events
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Contact
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to="/my-bookings"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              My Bookings
            </NavLink>
          )}
          {isOrganizer && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Dashboard
            </NavLink>
          )}
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Admin Panel
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <div className="user-pill">
                <span className="user-avatar">{getInitials(user?.name)}</span>
                <span>{user?.name?.split(' ')[0]}</span>
                <Badge variant={getRoleBadgeVariant(user?.role)}>{user?.role}</Badge>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setConfirmLogout(true)}
                title="Sign out"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => openAuthModal('login')}
              >
                Sign In
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => openAuthModal('register')}
              >
                Get Started
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/events" className="nav-link" onClick={() => setMenuOpen(false)}>
            Explore Events
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
          <NavLink to="/faq" className="nav-link" onClick={() => setMenuOpen(false)}>
            Help &amp; FAQ
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/my-bookings" className="nav-link" onClick={() => setMenuOpen(false)}>
              <Ticket size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              My Bookings
            </NavLink>
          )}
          {isOrganizer && (
            <NavLink to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
              <LayoutDashboard size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Dashboard
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className="nav-link" onClick={() => setMenuOpen(false)}>
              <ShieldCheck size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Admin Panel
            </NavLink>
          )}
          <div style={{ display: 'flex', gap: 8, paddingTop: 8 }}>
            {isAuthenticated ? (
              <button
                type="button"
                className="btn btn-secondary btn-block"
                onClick={() => setConfirmLogout(true)}
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-secondary btn-block"
                  onClick={() => {
                    setMenuOpen(false);
                    openAuthModal('login');
                  }}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => {
                    setMenuOpen(false);
                    openAuthModal('register');
                  }}
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={confirmLogout}
        title="Sign Out?"
        description="Are you sure you want to sign out of your EventFlow account?"
        confirmLabel="Sign Out"
        cancelLabel="Stay Signed In"
        icon="logout"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </header>
  );
}
