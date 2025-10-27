import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'organizer') {
      navigate('/');
      return;
    }
    fetchMyEvents();
  }, [user]);

  const fetchMyEvents = async () => {
    try {
      // This would need to be implemented in the backend
      const response = await axios.get('/api/events');
      // Filter events created by current user
      const myEvents = response.data.filter(e => e.organizerId._id === user.id);
      setEvents(myEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <h1>Organizer Dashboard</h1>
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>{events.length}</h3>
            <p>Total Events</p>
          </div>
          <div className="stat-card">
            <h3>{events.filter(e => e.status === 'approved').length}</h3>
            <p>Approved Events</p>
          </div>
          <div className="stat-card">
            <h3>{events.filter(e => e.status === 'pending').length}</h3>
            <p>Pending Events</p>
          </div>
        </div>
        <div className="dashboard-section">
          <h2>My Events</h2>
          {events.length === 0 ? (
            <p>No events created yet. <a href="/events">Browse events</a> for inspiration!</p>
          ) : (
            <div className="events-list">
              {events.map(event => (
                <div key={event._id} className="event-item">
                  <h3>{event.title}</h3>
                  <p>{event.description.substring(0, 100)}...</p>
                  <span className={`status-badge status-${event.status}`}>{event.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

