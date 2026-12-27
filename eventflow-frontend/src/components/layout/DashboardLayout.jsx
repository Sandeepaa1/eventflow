import { useState } from 'react';
import {
  CalendarCheck2,
  CalendarCog,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Ticket,
  Users,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import Badge from '../common/Badge';
import ConfirmModal from '../common/ConfirmModal';
import { useAuth } from '../../context/AuthContext';
import { getInitials, getRoleBadgeVariant } from '../../utils/formatters';

export default function DashboardLayout() {
  const { user, isAdmin, logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const navigate = useNavigate();

  const homePath = isAdmin ? '/admin' : '/dashboard';

  const handleConfirmLogout = () => {
    setConfirmLogout(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <Link to={homePath} className="brand">
          <span className="brand-mark">
            <CalendarDays size={20} strokeWidth={2.2} />
          </span>
          <span>
            Event<span style={{ color: '#818cf8' }}>Flow</span>
          </span>
        </Link>

        <nav className="sidebar-nav" aria-label="Workspace navigation">
          {isAdmin && (
            <>
              <div className="sidebar-section-label">Admin Panel</div>
              <NavLink
                to="/admin"
                end
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <ShieldCheck size={18} />
                Admin Overview
              </NavLink>
              <NavLink
                to="/admin/users"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Users size={18} />
                Manage Users
              </NavLink>
              <NavLink
                to="/admin/events"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <CalendarCheck2 size={18} />
                Event Approvals
              </NavLink>
              <NavLink
                to="/admin/bookings"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Ticket size={18} />
                All Bookings
              </NavLink>
              <div className="sidebar-section-label" style={{ paddingTop: 14 }}>
                Organizer Tools
              </div>
            </>
          )}

          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            {isAdmin ? 'Events Overview' : 'Overview'}
          </NavLink>
          <NavLink
            to="/dashboard/events"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <CalendarCog size={18} />
            {isAdmin ? 'Create / Edit Events' : 'My Events'}
          </NavLink>
          {!isAdmin && (
            <NavLink
              to="/dashboard/bookings"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Ticket size={18} />
              Attendee Bookings
            </NavLink>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-card">
            <span className="user-avatar">{getInitials(user?.name)}</span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="sidebar-user-name">{user?.name || 'User'}</div>
              <div className="sidebar-user-email">{user?.email}</div>
            </div>
            <Badge variant={getRoleBadgeVariant(user?.role)}>{user?.role}</Badge>
          </div>
          <button
            type="button"
            className="sidebar-signout-btn"
            onClick={() => setConfirmLogout(true)}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <strong style={{ fontSize: 15, color: 'var(--color-dark)' }}>
                {isAdmin ? 'Admin Control Workspace' : 'Organizer Workspace'}
              </strong>
              <Badge variant={getRoleBadgeVariant(user?.role)}>{user?.role}</Badge>
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
              Mock RBAC Mode active · Ready for Spring Security JWT
            </div>
          </div>
          <Link to="/dashboard/events" className="btn btn-primary btn-sm">
            Create Event
          </Link>
        </header>

        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>

      <ConfirmModal
        open={confirmLogout}
        title="Sign Out?"
        description="You will be signed out of your EventFlow workspace and redirected to the sign-in screen."
        confirmLabel="Sign Out"
        cancelLabel="Stay Signed In"
        icon="logout"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </div>
  );
}
