import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to CampusHive</h1>
          <p className="hero-tagline">One Campus. One Platform. Infinite Events.</p>
          <p className="hero-description">
            Your unified platform for discovering and managing campus events, clubs, and activities
          </p>
          <div className="hero-buttons">
            <Link to="/events" className="btn btn-primary btn-large">Explore Events</Link>
            <Link to="/register" className="btn btn-secondary btn-large">Join Now</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Event Discovery</h3>
              <p>Never miss an event with our comprehensive event discovery platform</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>QR Code Tickets</h3>
              <p>One-click registration with digital QR tickets for seamless entry</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Digital Certificates</h3>
              <p>Receive digital certificates automatically after event completion</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Volunteer Management</h3>
              <p>Streamlined volunteer coordination and management tools</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Budget Tracking</h3>
              <p>Transparent budget management and approval workflows</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics Dashboard</h3>
              <p>Comprehensive analytics and insights for management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h2 className="stat-number">100+</h2>
              <p className="stat-label">Events</p>
            </div>
            <div className="stat-item">
              <h2 className="stat-number">50+</h2>
              <p className="stat-label">Active Clubs</p>
            </div>
            <div className="stat-item">
              <h2 className="stat-number">5000+</h2>
              <p className="stat-label">Registered Students</p>
            </div>
            <div className="stat-item">
              <h2 className="stat-number">1000+</h2>
              <p className="stat-label">Event Registrations</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

