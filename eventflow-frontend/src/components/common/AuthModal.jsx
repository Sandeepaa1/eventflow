import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import organizerStageImg from '../../assets/brand/organizer-stage.jpg';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from './BrandLogo';

export default function AuthModal() {
  const { authModalMode, openAuthModal, closeAuthModal, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isRegister = authModalMode === 'register';

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'ATTENDEE',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authModalMode) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [authModalMode, closeAuthModal]);

  if (!authModalMode) return null;

  const switchMode = (mode) => {
    setError('');
    setShowPassword(false);
    openAuthModal(mode);
  };

  const redirectAfterAuth = (user) => {
    closeAuthModal();
    if (user.role === 'ADMIN') {
      navigate('/admin');
    } else if (user.role === 'ORGANIZER') {
      navigate('/dashboard');
    } else if (location.pathname === '/login' || location.pathname === '/register') {
      navigate('/events');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { user } = await login({ email: loginEmail, password: loginPassword });
      setLoginEmail('');
      setLoginPassword('');
      redirectAfterAuth(user);
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (regForm.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setSubmitting(true);
    try {
      const { user } = await register(regForm);
      setRegForm({ name: '', email: '', password: '', role: 'ATTENDEE' });
      redirectAfterAuth(user);
    } catch (err) {
      setError(err.message || 'Could not create account.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (email) => {
    setLoginEmail(email);
    setLoginPassword('password123');
    setError('');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isRegister ? 'Create your EventFlow account' : 'Sign in to EventFlow'}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div className="modal-card auth-modal-split">
        <button
          type="button"
          className="icon-btn confirm-modal-close"
          onClick={closeAuthModal}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Left Brand Showcase Panel */}
        <div
          className="auth-modal-aside"
          style={{ backgroundImage: `url(${organizerStageImg})` }}
        >
          <div className="auth-modal-aside-overlay">
            <BrandLogo theme="dark" size={32} />

            <div className="auth-modal-aside-copy">
              <h3>{isRegister ? 'Your stage awaits.' : 'Welcome back to EventFlow.'}</h3>
              <p>
                Discover curated events, book seats instantly, and manage live experiences from
                one platform.
              </p>

              <ul className="auth-aside-list">
                <li>
                  <CheckCircle2 size={15} /> Zero hidden booking fees
                </li>
                <li>
                  <CheckCircle2 size={15} /> Live seat availability &amp; instant passes
                </li>
                <li>
                  <CheckCircle2 size={15} /> Dedicated Organizer &amp; Admin tools
                </li>
              </ul>
            </div>

            <span className="auth-aside-foot">Trusted by 250+ Sri Lankan events</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="auth-modal-form-pane">
          <div className="auth-modal-mobile-logo">
            <BrandLogo theme="light" size={32} />
          </div>

          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!isRegister}
              className={`auth-tab ${!isRegister ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isRegister}
              className={`auth-tab ${isRegister ? 'active' : ''}`}
              onClick={() => switchMode('register')}
            >
              Create Account
            </button>
          </div>

          {!isRegister ? (
            <>
              <div className="auth-modal-heading">
                <h2>Welcome back</h2>
                <p>Enter your credentials to continue.</p>
              </div>

              <form onSubmit={handleLogin} className="auth-modal-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="modalLoginEmail">
                    Email Address
                  </label>
                  <div className="input-with-icon">
                    <Mail size={16} className="input-icon" />
                    <input
                      id="modalLoginEmail"
                      type="email"
                      className="form-input"
                      placeholder="you@eventflow.lk"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                      autoFocus
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modalLoginPassword">
                    Password
                  </label>
                  <div className="input-with-icon password-field">
                    <Lock size={16} className="input-icon" />
                    <input
                      id="modalLoginPassword"
                      type={showPassword ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && <div className="form-error">{error}</div>}

                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  style={{ height: 42, marginTop: 2 }}
                  disabled={submitting}
                >
                  <LogIn size={17} />
                  {submitting ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <div className="demo-box" style={{ marginTop: 14, padding: '10px 12px' }}>
                <div style={{ marginBottom: 6, fontSize: 12 }}>
                  <strong>Demo Accounts (password123)</strong>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-sm"
                    onClick={() => fillDemo('admin@eventflow.lk')}
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => fillDemo('organizer@eventflow.lk')}
                  >
                    Organizer
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => fillDemo('user@eventflow.lk')}
                  >
                    Attendee
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="auth-modal-heading">
                <h2>Create your account</h2>
                <p>Get started as an attendee or event organizer.</p>
              </div>

              <form onSubmit={handleRegister} className="auth-modal-form">
                <div className="form-row" style={{ gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="modalRegName">
                      Full Name
                    </label>
                    <div className="input-with-icon">
                      <User size={15} className="input-icon" />
                      <input
                        id="modalRegName"
                        type="text"
                        className="form-input"
                        placeholder="Kavindi Fernando"
                        value={regForm.name}
                        onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="modalRegRole">
                      Account Type
                    </label>
                    <select
                      id="modalRegRole"
                      className="form-select"
                      value={regForm.role}
                      onChange={(e) => setRegForm({ ...regForm, role: e.target.value })}
                    >
                      <option value="ATTENDEE">Attendee</option>
                      <option value="ORGANIZER">Organizer</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modalRegEmail">
                    Email Address
                  </label>
                  <div className="input-with-icon">
                    <Mail size={15} className="input-icon" />
                    <input
                      id="modalRegEmail"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modalRegPassword">
                    Password
                  </label>
                  <div className="input-with-icon password-field">
                    <Lock size={15} className="input-icon" />
                    <input
                      id="modalRegPassword"
                      type={showPassword ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Minimum 6 characters"
                      value={regForm.password}
                      onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && <div className="form-error">{error}</div>}

                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  style={{ height: 42, marginTop: 4 }}
                  disabled={submitting}
                >
                  <UserPlus size={17} />
                  {submitting ? 'Creating account...' : 'Create Account'}
                </button>

                <p className="auth-terms-note">
                  By continuing, you agree to EventFlow&apos;s Terms of Service &amp; Privacy
                  Policy.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
