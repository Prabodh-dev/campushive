import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Clubs.css';

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {
    try {
      const response = await axios.get('/api/clubs');
      setClubs(response.data);
    } catch (error) {
      console.error('Error fetching clubs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading clubs...</div>;
  }

  return (
    <div className="clubs-page">
      <div className="container">
        <h1 className="page-title">Clubs & Organizations</h1>
        <p className="page-subtitle">Discover and join clubs on campus</p>
        
        <div className="clubs-grid">
          {clubs.map(club => (
            <div key={club._id} className="club-card">
              <div className="club-icon">
                {getClubIcon(club.category)}
              </div>
              <h3>{club.name}</h3>
              <p className="club-description">{club.description}</p>
              <div className="club-footer">
                <span className="club-category">{club.category}</span>
                <span className="club-events">{club.totalEvents} events</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const getClubIcon = (category) => {
  const icons = {
    technical: '💻',
    cultural: '🎭',
    sports: '⚽',
    social: '🤝',
    academic: '📚',
    entrepreneurship: '💼',
    other: '🎯'
  };
  return icons[category] || '🎯';
};

export default Clubs;

