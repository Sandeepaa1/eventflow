export const formatCurrency = (amount) => {
  if (amount === 0 || amount === '0') return 'Free';
  return new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (isoDate) => {
  if (!isoDate) return '';
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(isoDate));
};

export const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('') || 'EF';

export const getCategoryBadgeVariant = (category) => {
  const map = {
    Conference: 'primary',
    Workshop: 'secondary',
    Music: 'warning',
    Networking: 'success',
    Sports: 'danger',
  };
  return map[category] || 'neutral';
};

export const getRoleBadgeVariant = (role) => {
  const map = {
    ADMIN: 'danger',
    ORGANIZER: 'primary',
    ATTENDEE: 'success',
  };
  return map[role] || 'neutral';
};

export const getApprovalBadgeVariant = (status) => {
  const map = {
    APPROVED: 'success',
    PENDING: 'warning',
    REJECTED: 'danger',
  };
  return map[status] || 'neutral';
};
