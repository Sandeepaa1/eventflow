import { useEffect, useMemo, useState } from 'react';
import { Ban, CheckCircle2, Search, Trash2 } from 'lucide-react';
import Badge from '../../components/common/Badge';
import ConfirmModal from '../../components/common/ConfirmModal';
import Toast from '../../components/common/Toast';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';
import { getInitials, getRoleBadgeVariant } from '../../utils/formatters';

const ROLE_FILTERS = ['ALL', 'ADMIN', 'ORGANIZER', 'ATTENDEE'];

export default function ManageUsersPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [statusTarget, setStatusTarget] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    let active = true;
    userService.getAll().then((data) => {
      if (active) setUsers(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const refreshUsers = async () => {
    const data = await userService.getAll();
    setUsers(data);
  };

  const handleRoleChange = async (userId, nextRole) => {
    try {
      await userService.updateRole(userId, nextRole);
      await refreshUsers();
      showToast(`User role updated to ${nextRole}.`, 'success');
    } catch (err) {
      showToast(err.message || 'Could not update role.', 'error');
    }
  };

  const handleConfirmStatus = async () => {
    if (!statusTarget) return;
    setProcessing(true);
    try {
      await userService.toggleStatus(statusTarget.id);
      const next = statusTarget.status === 'ACTIVE' ? 'suspended' : 'activated';
      showToast(`${statusTarget.name}'s account ${next}.`, 'success');
      setStatusTarget(null);
      await refreshUsers();
    } catch (err) {
      showToast(err.message || 'Could not update account status.', 'error');
    } finally {
      setProcessing(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setProcessing(true);
    try {
      await userService.remove(deleteTarget.id);
      setDeleteTarget(null);
      await refreshUsers();
      showToast('User removed successfully.', 'success');
    } catch (err) {
      showToast(err.message || 'Could not remove user.', 'error');
    } finally {
      setProcessing(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchesSearch =
        !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [users, search, roleFilter]);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>Manage Users &amp; Roles</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
          Assign RBAC roles (ADMIN, ORGANIZER, ATTENDEE) or suspend user accounts. For security,
          your own logged-in Admin row is protected from self-deletion or suspension.
        </p>
      </div>

      <div className="filter-bar">
        <div className="input-with-icon filter-search">
          <Search size={18} className="input-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {ROLE_FILTERS.map((role) => (
            <button
              key={role}
              type="button"
              className={`chip ${roleFilter === role ? 'active' : ''}`}
              onClick={() => setRoleFilter(role)}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Current Role</th>
                <th>Change Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => {
                const isSelf = String(u.id) === String(currentUser?.id);
                return (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className="user-avatar">{getInitials(u.name)}</span>
                        <div>
                          <strong style={{ color: 'var(--color-dark)' }}>
                            {u.name} {isSelf && <span style={{ fontSize: 12 }}>(You)</span>}
                          </strong>
                          <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                            {u.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <Badge variant={getRoleBadgeVariant(u.role)}>{u.role}</Badge>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        style={{ width: 'auto', minWidth: 140, padding: '6px 10px' }}
                        value={u.role}
                        disabled={isSelf}
                        title={isSelf ? 'You cannot change your own role' : `Change role for ${u.name}`}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        aria-label={`Change role for ${u.name}`}
                      >
                        <option value="ATTENDEE">ATTENDEE</option>
                        <option value="ORGANIZER">ORGANIZER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td>
                      <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'}>
                        {u.status}
                      </Badge>
                    </td>
                    <td>{u.createdAt || '—'}</td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                        <button
                          type="button"
                          className="icon-btn"
                          disabled={isSelf}
                          title={
                            isSelf
                              ? 'You cannot suspend your own account'
                              : u.status === 'ACTIVE'
                                ? 'Suspend account'
                                : 'Activate account'
                          }
                          onClick={() => setStatusTarget(u)}
                        >
                          {u.status === 'ACTIVE' ? <Ban size={16} /> : <CheckCircle2 size={16} />}
                        </button>
                        <button
                          type="button"
                          className="icon-btn danger"
                          disabled={isSelf}
                          title={isSelf ? 'You cannot delete your own account' : 'Remove user'}
                          onClick={() => setDeleteTarget(u)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(statusTarget)}
        title={statusTarget?.status === 'ACTIVE' ? 'Suspend Account?' : 'Activate Account?'}
        itemName={statusTarget?.name}
        description={
          statusTarget?.status === 'ACTIVE'
            ? 'This user will not be able to sign in until you reactivate their account.'
            : 'This user will regain access to their EventFlow account immediately.'
        }
        confirmLabel={statusTarget?.status === 'ACTIVE' ? 'Suspend User' : 'Activate User'}
        variant={statusTarget?.status === 'ACTIVE' ? 'danger' : 'warning'}
        icon={statusTarget?.status === 'ACTIVE' ? 'warning' : 'check'}
        loading={processing}
        onConfirm={handleConfirmStatus}
        onCancel={() => setStatusTarget(null)}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove User?"
        itemName={deleteTarget?.name}
        description="This user account and its assigned role will be removed permanently. This action cannot be undone."
        confirmLabel="Remove User"
        loading={processing}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}
