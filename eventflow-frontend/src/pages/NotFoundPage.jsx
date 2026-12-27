import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state" style={{ maxWidth: 520, margin: '40px auto' }}>
          <div className="empty-state-icon">
            <Compass size={28} />
          </div>
          <h1 style={{ fontSize: 28, marginBottom: 8 }}>404 — Page Not Found</h1>
          <p>The page you are looking for does not exist or may have moved.</p>
          <Link to="/" className="btn btn-primary btn-sm">
            <ArrowLeft size={16} />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
