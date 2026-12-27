import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate, getCategoryBadgeVariant } from '../../utils/formatters';
import Badge from './Badge';

export default function EventCard({ event }) {
  const seatsLeft = Math.max(0, event.capacity - (event.sold || 0));
  const isSoldOut = seatsLeft === 0;
  const isAlmostFull = seatsLeft > 0 && seatsLeft <= 20;

  return (
    <article className="event-card">
      <div className="event-card-media">
        <img src={event.image} alt={event.title} loading="lazy" />
        <div className="event-card-badges">
          <Badge variant={getCategoryBadgeVariant(event.category)}>{event.category}</Badge>
          {isSoldOut ? (
            <Badge variant="danger">Sold Out</Badge>
          ) : isAlmostFull ? (
            <Badge variant="warning">Few Seats Left</Badge>
          ) : event.featured ? (
            <Badge variant="success">Featured</Badge>
          ) : null}
        </div>
      </div>

      <div className="event-card-body">
        <div className="event-card-date">
          <Calendar size={14} />
          <span>
            {formatDate(event.date)} · {event.time}
          </span>
        </div>

        <h3 className="event-card-title">{event.title}</h3>

        <div className="event-card-location">
          <MapPin size={14} />
          <span>{event.venue}</span>
        </div>

        <div className="event-card-footer">
          <div>
            <div className="event-price">{formatCurrency(event.price)}</div>
            <div className="event-seats">
              {isSoldOut ? 'No seats available' : `${seatsLeft} seats left`}
            </div>
          </div>
          <Link to={`/events/${event.id}`} className="btn btn-soft btn-sm">
            Details
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
