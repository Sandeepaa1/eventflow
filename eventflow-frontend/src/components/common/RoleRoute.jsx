import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function RoleRoute({ allowedRoles = [], children }) {
  const { user, isAuthenticated, hasRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasRole(allowedRoles)) {
    const homeTarget =
      user?.role === 'ADMIN'
        ? '/admin'
        : user?.role === 'ORGANIZER'
          ? '/dashboard'
          : '/events';

    return (
      <section className="section">
        <div className="container">
          <div className="empty-state" style={{ maxWidth: 540, margin: '48px auto' }}>
            <div
              className="empty-state-icon"
              style={{ background: 'var(--color-danger-soft)', color: 'var(--color-danger)' }}
            >
              <ShieldAlert size={28} />
            </div>
            <h1 style={{ fontSize: 24, marginBottom: 8 }}>403 — Access Denied</h1>
            <p>
              Your current role (<strong>{user?.role}</strong>) does not have permission to open
              this area. Required role: <strong>{allowedRoles.join(' / ')}</strong>.
            </p>
            <Link to={homeTarget} className="btn btn-primary btn-sm">
              <ArrowLeft size={16} />
              Go to Your Workspace
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return children;
}
