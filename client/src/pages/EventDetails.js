import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import QRCode from 'react-qr-code';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registered, setRegistered] = useState(false);
  const [registration, setRegistration] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const response = await axios.get(`/api/events/${id}`);
      setEvent(response.data);
      
      // Check if user is registered
      if (user) {
        checkRegistration();
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkRegistration = async () => {
    try {
      const response = await axios.get('/api/registrations/my-registrations');
      const userRegistration = response.data.find(reg => reg.eventId._id === id);
      if (userRegistration) {
        setRegistered(true);
        setRegistration(userRegistration);
      }
    } catch (error) {
      console.error('Error checking registration:', error);
    }
  };

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await axios.post('/api/registrations', { eventId: id });
      setRegistered(true);
      setRegistration(response.data);
      setMessage('Successfully registered for this event!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed');
    }
  };

  if (loading) {
    return <div className="loading">Loading event details...</div>;
  }

  if (!event) {
    return <div className="error">Event not found</div>;
  }

  return (
    <div className="event-details-page">
      <div className="container">
        <button onClick={() => navigate('/events')} className="back-button">
          ← Back to Events
        </button>

        <div className="event-details">
          <div className="event-header">
            <div className="event-status-badge" data-status={event.status}>
              {event.status}
            </div>
            <h1>{event.title}</h1>
            <p className="event-club">By {event.clubName}</p>
          </div>

          <div className="event-info-grid">
            <div className="event-main">
              <div className="event-section">
                <h2>Description</h2>
                <p>{event.description}</p>
              </div>

              {event.requirements && (
                <div className="event-section">
                  <h2>Requirements</h2>
                  <p>{event.requirements}</p>
                </div>
              )}

              {event.prizes && (
                <div className="event-section">
                  <h2>Prizes</h2>
                  <p>{event.prizes}</p>
                </div>
              )}

              {event.tags && event.tags.length > 0 && (
                <div className="event-section">
                  <h2>Tags</h2>
                  <div className="tags">
                    {event.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="event-sidebar">
              <div className="event-card-info">
                <div className="info-item">
                  <span className="info-label">🗓️ Start Date</span>
                  <span className="info-value">{format(new Date(event.startDate), 'MMM dd, yyyy HH:mm')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">📅 End Date</span>
                  <span className="info-value">{format(new Date(event.endDate), 'MMM dd, yyyy HH:mm')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">📍 Venue</span>
                  <span className="info-value">{event.venue}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">👥 Capacity</span>
                  <span className="info-value">{event.registrationCount} / {event.capacity}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">📅 Registration Deadline</span>
                  <span className="info-value">{format(new Date(event.registrationDeadline), 'MMM dd, yyyy')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">🎯 Category</span>
                  <span className="info-value">{event.category}</span>
                </div>
              </div>

              {registered && registration && (
                <div className="registration-card">
                  <h3>Your Registration</h3>
                  <p className="registration-status">✓ Registered</p>
                  <div className="qr-code-container">
                    <QRCode value={JSON.stringify({ userId: user.id, eventId: id })} size={150} />
                  </div>
                  <p className="qr-note">Show this QR code at the event entrance</p>
                </div>
              )}

              {!registered && event.status === 'approved' && (
                <div className="register-section">
                  {message && <div className={message.includes('Successfully') ? 'success' : 'error'}>{message}</div>}
                  <button onClick={handleRegister} className="btn btn-primary btn-block">
                    Register for this Event
                  </button>
                </div>
              )}

              {event.status !== 'approved' && (
                <div className="info-box">
                  This event is not yet available for registration
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;

