import Badge from '../components/common/Badge';

const SECTIONS = [
  {
    title: '1. Platform Usage',
    body: 'By accessing EventFlow, you agree to use the platform solely for legitimate event discovery, ticket reservation, and event hosting activities.',
  },
  {
    title: '2. Organizer Responsibilities',
    body: 'Organizers must provide accurate event titles, dates, venues, pricing, and capacity information. All new organizer events are subject to review and approval by a platform Administrator before public listing.',
  },
  {
    title: '3. Bookings & Cancellations',
    body: 'Confirmed ticket reservations reduce available event capacity immediately. When a booking is cancelled by an attendee or administrator, those seats are released back to the event inventory.',
  },
  {
    title: '4. Account Conduct & Moderation',
    body: 'EventFlow administrators reserve the right to reject non-compliant events, suspend accounts violating community standards, or remove fraudulent listings to protect attendees.',
  },
  {
    title: '5. Updates to These Terms',
    body: 'We may update these terms as new platform features (such as payment gateways and QR ticket scanning) are introduced. Continued use of EventFlow constitutes acceptance of updated terms.',
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="page-hero-dark">
        <div className="container">
          <Badge variant="secondary">Legal</Badge>
          <h1>Terms of Service</h1>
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
