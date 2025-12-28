import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ onOpenModal, isOpen = true }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = { name: "John Doe", email: "john@example.com" };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className={`sidebar ${!isOpen ? 'closed' : ''}`}>
      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-title">Dashboard</div>
          <ul className="nav-list">
            <li className="nav-item">
              {/* <Link 
                to="/patient-dashboard"
                className={`nav-link ${isActive('/patient-dashboard') ? 'active' : ''}`}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-text">Overview</span>
              </Link> */}
            </li>
            {location.pathname === '/patient-dashboard' && (
              <li className="nav-item">
                <button 
                  className="nav-link"
                  onClick={() => onOpenModal('appointment')}
                >
                  <span className="nav-icon">➕</span>
                  <span className="nav-text">New Appointment</span>
                </button>
              </li>
            )}
          </ul>
        </div>
        
        <div className="nav-section">
          <div className="nav-title">Appointments</div>
          <ul className="nav-list">
            <li className="nav-item">
              <button className="nav-link">
                <span className="nav-icon">📅</span>
                <span className="nav-text">Upcoming</span>
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link">
                <span className="nav-icon">📝</span>
                <span className="nav-text">History</span>
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link">
                <span className="nav-icon">⏰</span>
                <span className="nav-text">Pending</span>
              </button>
            </li>
          </ul>
        </div>
        
        <div className="nav-section">
          <div className="nav-title">Account</div>
          <ul className="nav-list">
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onOpenModal('profile', userData)}
              >
                <span className="nav-icon">👤</span>
                <span className="nav-text">Profile</span>
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link">
                <span className="nav-icon">⚙️</span>
                <span className="nav-text">Settings</span>
              </button>
            </li>
          </ul>
        </div>
        
        {/* <div className="nav-section">
          <div className="nav-title">Switch Role</div>
          <ul className="nav-list">
            <li className="nav-item">
              <Link 
                to="/doctor-dashboard"
                className={`nav-link ${isActive('/doctor-dashboard') ? 'active' : ''}`}
              >
                <span className="nav-icon">🩺</span>
                <span className="nav-text">Doctor View</span>
              </Link>
            </li>
          </ul>
        </div> */}
      </nav>
    </aside>
  );
};

export default Sidebar;