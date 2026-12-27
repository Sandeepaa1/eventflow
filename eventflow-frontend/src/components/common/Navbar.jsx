import { useEffect, useRef, useState } from 'react';
import {
  CalendarCog,
  ChevronDown,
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleConfirmLogout = () => {
    setConfirmLogout(false);
    setDropdownOpen(false);
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand">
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
          <NavLink to="/faq" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Help
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Contact
          </NavLink>
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <div className="user-menu-wrap" ref={dropdownRef}>
              <button
                type="button"
                className={`user-pill-btn ${dropdownOpen ? 'open' : ''}`}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
              >
                <span className="user-avatar">{getInitials(user?.name)}</span>
                <span className="user-pill-name">{user?.name?.split(' ')[0]}</span>
                <ChevronDown size={15} className="user-pill-chevron" />
              </button>

              {dropdownOpen && (
                <div className="user-dropdown" role="menu">
                  <div className="user-dropdown-header">
                    <div className="user-dropdown-name">{user?.name}</div>
                    <div className="user-dropdown-email">{user?.email}</div>
                    <div style={{ marginTop: 6 }}>
                      <Badge variant={getRoleBadgeVariant(user?.role)}>{user?.role}</Badge>
                    </div>
                  </div>

                  <div className="user-dropdown-body">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="user-dropdown-item"
                        role="menuitem"
                        onClick={closeMenus}
                      >
                        <ShieldCheck size={16} />
                        Admin Panel
                      </Link>
                    )}
                    {(isOrganizer || isAdmin) && (
                      <Link
                        to="/dashboard"
                        className="user-dropdown-item"
                        role="menuitem"
                        onClick={closeMenus}
                      >
                        <LayoutDashboard size={16} />
                        {isAdmin ? 'Events Overview' : 'Organizer Dashboard'}
                      </Link>
                    )}
                    {(isOrganizer || isAdmin) && (
                      <Link
                        to="/dashboard/events"
                        className="user-dropdown-item"
                        role="menuitem"
                        onClick={closeMenus}
                      >
                        <CalendarCog size={16} />
                        Manage Events
                      </Link>
                    )}
                    <Link
                      to="/my-bookings"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={closeMenus}
                    >
                      <Ticket size={16} />
                      My Bookings
                    </Link>
                  </div>

                  <div className="user-dropdown-footer">
                    <button
                      type="button"
                      className="user-dropdown-item danger"
                      role="menuitem"
                      onClick={() => {
                        setDropdownOpen(false);
                        setConfirmLogout(true);
                      }}
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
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
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-nav-group">
            <NavLink to="/" end className="nav-link" onClick={closeMenus}>
              Home
            </NavLink>
            <NavLink to="/events" className="nav-link" onClick={closeMenus}>
              Explore Events
            </NavLink>
            <NavLink to="/about" className="nav-link" onClick={closeMenus}>
              About
            </NavLink>
            <NavLink to="/faq" className="nav-link" onClick={closeMenus}>
              Help &amp; FAQ
            </NavLink>
            <NavLink to="/contact" className="nav-link" onClick={closeMenus}>
              Contact
            </NavLink>
          </div>

          {isAuthenticated ? (
            <div className="mobile-user-section">
              <div className="mobile-user-meta">
                <span className="user-avatar">{getInitials(user?.name)}</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--color-dark)' }}>
                    {user?.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                    {user?.email}
                  </div>
                </div>
                <Badge variant={getRoleBadgeVariant(user?.role)}>{user?.role}</Badge>
              </div>

              <div className="mobile-nav-group">
                <Link to="/my-bookings" className="nav-link" onClick={closeMenus}>
                  <Ticket size={15} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                  My Bookings
                </Link>
                {(isOrganizer || isAdmin) && (
                  <Link to="/dashboard" className="nav-link" onClick={closeMenus}>
                    <LayoutDashboard
                      size={15}
                      style={{ verticalAlign: 'middle', marginRight: 8 }}
                    />
                    Dashboard
                  </Link>
                )}
                {isAdmin && (
                  <Link to="/admin" className="nav-link" onClick={closeMenus}>
                    <ShieldCheck size={15} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Admin Panel
                  </Link>
                )}
              </div>

              <button
                type="button"
                className="btn btn-danger-soft btn-block"
                onClick={() => {
                  setMenuOpen(false);
                  setConfirmLogout(true);
                }}
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 10, paddingTop: 10 }}>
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
            </div>
          )}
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
