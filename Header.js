import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle } from "react-icons/fa";
import './Header.css';

const Header = ({ onOpenModal, onToggleSidebar, isSidebarOpen }) => {
  const navigate = useNavigate();
  const userData = { name: "John Doe", email: "john@example.com" };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          {/* <button 
            className="sidebar-toggle-btn"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <span className={`toggle-icon ${isSidebarOpen ? 'open' : 'closed'}`}>
              ☰
            </span>
          </button> */}
          <div className="logo">
            <div className="logo-icon">⚕️</div>
            <span className="logo-text">MedCare</span>
          </div>
        </div>
        
        <div className="header-center">
          {/* <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search appointments, doctors..." 
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div> */}
        </div>
        
        <div className="header-right">
          {/* <div className="notifications">
            <button className="notification-btn">
              <span className="notification-icon">🔔</span>
              <span className="notification-badge">3</span>
            </button>
          </div> */}
          
          <div className="user-menu">
  <button
    className="user-avatar"
    onClick={() => onOpenModal('profile', userData)}
  >
    {/* User Icon Instead of Name */}
    <FaUserCircle className="user-icon" />
  </button>
</div>
          
          <button 
            className="logout-btn"
            onClick={() => navigate('/login')}
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;