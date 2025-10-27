import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { format } from 'date-fns';
import './MyRegistrations.css';

const MyRegistrations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchRegistrations();
  }, [user]);

  const fetchRegistrations = async () => {
    try {
      const response = await axios.get('/api/registrations/my-registrations');
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your registrations...</div>;
  }

  return (
    <div className="my-registrations-page">
      <div className="container">
        <h1>My Registrations</h1>
        
        {registrations.length === 0 ? (
          <div className="no-registrations">
            <p>You haven't registered for any events yet.</p>
            <button onClick={() => navigate('/events')} className="btn btn-primary">
              Browse Events
            </button>
          </div>
        ) : (
          <div className="registrations-grid">
            {registrations.map(reg => (
              <div key={reg._id} className="registration-card">
                <div className="reg-status" data-status={reg.status}>
                  {reg.status}
                </div>
                <h3>{reg.eventId.title}</h3>
                <div className="reg-details">
                  <div className="reg-detail-item">
                    <span>📅 Date:</span>
                    {format(new Date(reg.eventId.startDate), 'MMM dd, yyyy')}
                  </div>
                  <div className="reg-detail-item">
                    <span>📍 Venue:</span>
                    {reg.eventId.venue}
                  </div>
                  <div className="reg-detail-item">
                    <span>📅 Registered:</span>
                    {format(new Date(reg.registrationDate), 'MMM dd, yyyy')}
                  </div>
                  {reg.attendanceMarked && (
                    <div className="reg-detail-item">
                      <span>✓ Attendance:</span>
                      {format(new Date(reg.attendanceTime), 'MMM dd, yyyy')}
                    </div>
                  )}
                  {reg.certificateIssued && (
                    <div className="certificate-badge">
                      🏆 Certificate Issued
                    </div>
                  )}
                </div>
                <button
                  onClick={() => navigate(`/events/${reg.eventId._id}`)}
                  className="btn btn-primary"
                >
                  View Event
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRegistrations;

