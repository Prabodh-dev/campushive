import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchAnalytics();
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/analytics/overview');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading analytics...</div>;
  }

  return (
    <div className="admin-dashboard-page">
      <div className="container">
        <h1>Admin Dashboard</h1>
        
        {analytics && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{analytics.totalEvents}</h3>
                <p>Total Events</p>
              </div>
              <div className="stat-card">
                <h3>{analytics.totalClubs}</h3>
                <p>Total Clubs</p>
              </div>
              <div className="stat-card">
                <h3>{analytics.totalRegistrations}</h3>
                <p>Total Registrations</p>
              </div>
              <div className="stat-card">
                <h3>{analytics.totalBudgets}</h3>
                <p>Budget Requests</p>
              </div>
            </div>

            <div className="analytics-section">
              <h2>Events by Status</h2>
              <div className="chart-container">
                {analytics.eventsByStatus && analytics.eventsByStatus.map(item => (
                  <div key={item._id} className="chart-item">
                    <span className="chart-label">{item._id}:</span>
                    <div className="chart-bar-container">
                      <div 
                        className="chart-bar" 
                        style={{ width: `${(item.count / analytics.totalEvents) * 100}%` }}
                      >
                        {item.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="analytics-section">
              <h2>Events by Category</h2>
              <div className="chart-container">
                {analytics.eventsByCategory && analytics.eventsByCategory.map(item => (
                  <div key={item._id} className="chart-item">
                    <span className="chart-label">{item._id}:</span>
                    <div className="chart-bar-container">
                      <div 
                        className="chart-bar" 
                        style={{ width: `${(item.count / analytics.totalEvents) * 100}%` }}
                      >
                        {item.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="analytics-section">
              <h2>Budget Overview</h2>
              <div className="chart-container">
                {analytics.budgetsByStatus && analytics.budgetsByStatus.map(item => (
                  <div key={item._id} className="chart-item">
                    <span className="chart-label">{item._id}:</span>
                    <div className="chart-bar-container">
                      <div 
                        className="chart-bar" 
                        style={{ width: `${(item.count / analytics.totalBudgets) * 100}%` }}
                      >
                        {item.count} (₹{item.totalAmount?.toLocaleString() || 0})
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

