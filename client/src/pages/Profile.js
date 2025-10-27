import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Please login to view profile</div>;
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h1>{user.name}</h1>
            <span className={`role-badge role-${user.role}`}>{user.role}</span>
          </div>
          
          <div className="profile-details">
            <div className="detail-item">
              <span className="detail-label">📧 Email</span>
              <span className="detail-value">{user.email}</span>
            </div>
            {user.studentId && (
              <div className="detail-item">
                <span className="detail-label">🆔 Student ID</span>
                <span className="detail-value">{user.studentId}</span>
              </div>
            )}
            {user.department && (
              <div className="detail-item">
                <span className="detail-label">🏫 Department</span>
                <span className="detail-value">{user.department}</span>
              </div>
            )}
            {user.year && (
              <div className="detail-item">
                <span className="detail-label">📅 Year</span>
                <span className="detail-value">{user.year}</span>
              </div>
            )}
            {user.phone && (
              <div className="detail-item">
                <span className="detail-label">📱 Phone</span>
                <span className="detail-value">{user.phone}</span>
              </div>
            )}
            {user.clubName && (
              <div className="detail-item">
                <span className="detail-label">🎯 Club</span>
                <span className="detail-value">{user.clubName}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

