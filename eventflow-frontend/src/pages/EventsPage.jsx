import { useEffect, useMemo, useState } from 'react';
import { CalendarX, Search, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import EventCard from '../components/common/EventCard';
import { eventService } from '../services/eventService';

const CATEGORIES = ['All', 'Conference', 'Workshop', 'Music', 'Networking'];

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const selectedCategory =
    paramCategory && CATEGORIES.includes(paramCategory) ? paramCategory : 'All';

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    eventService
      .getPublic()
      .then((data) => {
        if (active) setEvents(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCategoryClick = (category) => {
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return events
      .filter((event) => {
        const matchesCategory =
          selectedCategory === 'All' || event.category === selectedCategory;
        const matchesSearch =
          !query ||
          event.title.toLowerCase().includes(query) ||
          event.venue.toLowerCase().includes(query) ||
          event.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return new Date(a.date) - new Date(b.date);
      });
  }, [events, search, selectedCategory, sortBy]);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Explore Events</h1>
          <p>Discover upcoming conferences, workshops, concerts, and networking gatherings.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="input-with-icon filter-search">
              <Search size={18} className="input-icon" />
              <input
                type="text"
                className="form-input"
                placeholder="Search by event name, venue, or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <SlidersHorizontal size={16} color="var(--color-text-muted)" />
              <select
                className="form-select"
                style={{ width: 'auto', minWidth: 180 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort events"
              >
                <option value="date">Sort: Soonest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="filter-chips" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`chip ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="card card-padded" style={{ textAlign: 'center', padding: 48 }}>
              Loading events...
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <CalendarX size={26} />
              </div>
              <h3>No matching events found</h3>
              <p>Try clearing your search or selecting another category filter.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSearch('');
                  handleCategoryClick('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <p
                style={{
                  fontSize: 13.5,
                  color: 'var(--color-text-muted)',
                  marginBottom: 18,
                }}
              >
                Showing <strong style={{ color: 'var(--color-dark)' }}>{filteredEvents.length}</strong>{' '}
                event{filteredEvents.length === 1 ? '' : 's'}
              </p>
              <div className="events-grid">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
