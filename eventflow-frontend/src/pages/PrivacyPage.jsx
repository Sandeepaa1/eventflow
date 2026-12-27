import Badge from '../components/common/Badge';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you create an account, book event tickets, or contact support on EventFlow, we collect your name, email address, account role, and booking details so we can deliver confirmations and manage event capacity.',
  },
  {
    title: '2. How We Use Your Data',
    body: 'Your information is used strictly to process ticket reservations, display attendee lists to authorized event organizers, moderate listings through our Admin panel, and provide customer support.',
  },
  {
    title: '3. Role-Based Access & Security',
    body: 'EventFlow separates access across ATTENDEE, ORGANIZER, and ADMIN roles. When connected to our Spring Boot backend, API endpoints enforce JWT authentication and server-side role authorization.',
  },
  {
    title: '4. Local Storage (Demo Mode)',
    body: 'In the current frontend preview mode, sample events, bookings, and mock sessions are stored locally inside your browser using localStorage. No real payment card data is collected or transmitted.',
  },
  {
    title: '5. Contact Regarding Privacy',
    body: 'If you have questions about data access, updates, or account deletion, please contact our team at hello@eventflow.lk.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero-dark">
        <div className="container">
          <Badge variant="secondary">Legal</Badge>
          <h1>Privacy Policy</h1>
          <p>Last updated: December 27, 2026</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="card card-padded legal-doc">
            {SECTIONS.map((sec) => (
              <div key={sec.title} className="legal-section">
                <h2>{sec.title}</h2>
                <p>{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
