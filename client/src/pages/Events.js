import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'all',
    search: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, filters]);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/events');
      setEvents(response.data);
      setFilteredEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = [...events];

    if (filters.category !== 'all') {
      filtered = filtered.filter(e => e.category === filters.category);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(e => e.status === filters.status);
    }

    if (filters.search) {
      filtered = filtered.filter(e => 
        e.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        e.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredEvents(filtered);
  };

  if (loading) {
    return <div className="loading">Loading events...</div>;
  }

  return (
    <div className="events-page">
      <div className="container">
        <h1 className="page-title">All Events</h1>

        {/* Filters */}
        <div className="filters">
          <input
            type="text"
            placeholder="Search events..."
            className="search-input"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select
            className="filter-select"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="all">All Categories</option>
            <option value="workshop">Workshop</option>
            <option value="seminar">Seminar</option>
            <option value="competition">Competition</option>
            <option value="fest">Fest</option>
            <option value="cultural">Cultural</option>
            <option value="sports">Sports</option>
            <option value="conference">Conference</option>
            <option value="hackathon">Hackathon</option>
          </select>
          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Events Grid */}
        <div className="events-grid">
          {filteredEvents.length === 0 ? (
            <p className="no-events">No events found</p>
          ) : (
            filteredEvents.map(event => (
              <Link to={`/events/${event._id}`} key={event._id} className="event-link">
                <div className="event-card">
                  <div className="event-status" data-status={event.status}>
                    {event.status}
                  </div>
                  <h3>{event.title}</h3>
                  <p className="event-description">{event.description.substring(0, 100)}...</p>
                  <div className="event-details">
                    <div className="event-detail-item">
                      <span className="detail-icon">🗓️</span>
                      {format(new Date(event.startDate), 'MMM dd, yyyy')}
                    </div>
                    <div className="event-detail-item">
                      <span className="detail-icon">📍</span>
                      {event.venue}
                    </div>
                    <div className="event-detail-item">
                      <span className="detail-icon">👥</span>
                      {event.registrationCount} / {event.capacity}
                    </div>
                    <div className="event-detail-item">
                      <span className="detail-icon">🏢</span>
                      {event.clubName}
                    </div>
                  </div>
                  <div className="event-footer">
                    <span className="event-category">{event.category}</span>
                    {event.featured && <span className="featured-badge">⭐ Featured</span>}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;

