import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          🎓 CampusHive
        </Link>
        <div className="navbar-links">
          <Link to="/events">Events</Link>
          <Link to="/clubs">Clubs</Link>
          {user ? (
            <>
              {user.role === 'organizer' && <Link to="/dashboard">My Dashboard</Link>}
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <Link to="/my-registrations">My Registrations</Link>
              <Link to="/profile">{user.name}</Link>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

