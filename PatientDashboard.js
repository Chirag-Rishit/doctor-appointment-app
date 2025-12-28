import React from 'react';
import './PatientDashboard.css';

const PatientDashboard = ({ onOpenModal }) => {
  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Smith',
      specialty: 'Cardiology',
      date: '2024-01-15',
      time: '10:00 AM',
      type: 'Consultation',
      status: 'confirmed'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Johnson',
      specialty: 'Neurology',
      date: '2024-01-20',
      time: '2:00 PM',
      type: 'Follow-up',
      status: 'pending'
    },
    {
      id: 3,
      doctor: 'Dr. Emily Williams',
      specialty: 'Dermatology',
      date: '2024-01-25',
      time: '11:30 AM',
      type: 'Routine Check-up',
      status: 'confirmed'
    }
  ];
  
  const recentDoctors = [
    { name: 'Dr. Sarah Smith', specialty: 'Cardiology' },
    { name: 'Dr. Michael Johnson', specialty: 'Neurology'  },
    { name: 'Dr. Emily Williams', specialty: 'Dermatology'},
    { name: 'Dr. David Brown', specialty: 'Pediatrics' }
  ];

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // const renderStars = (rating) => {
  //   const fullStars = Math.floor(rating);
  //   const emptyStars = 5 - fullStars;
  //   return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  // };

  return (
    <div className="dashboard">
      <div className="patient-dashboard-header">
        <div className="welcome-section">
          <h1 className="dashboard-title">Good Morning, John!</h1>
          <p className="dashboard-subtitle">Here's your health summary for today</p>
        </div>
        
        <button 
          className="btn btn-primary new-appointment-btn"
          onClick={() => onOpenModal('appointment')}
        >
          <span className="btn-icon">➕</span>
          New Appointment
        </button>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon upcoming">📅</div>
          <div className="stat-content">
            <div className="stat-number">3</div>
            <div className="stat-label">Upcoming</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div className="stat-content">
            <div className="stat-number">12</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon doctors">👨‍⚕️</div>
          <div className="stat-content">
            <div className="stat-number">4</div>
            <div className="stat-label">Doctors</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon prescriptions">💊</div>
          <div className="stat-content">
            <div className="stat-number">2</div>
            <div className="stat-label">Prescriptions</div>
          </div>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="main-section">
          <div className="section-header">
            <h2 className="section-title">Upcoming Appointments</h2>
            <button className="btn btn-outline view-all-btn">View All</button>
          </div>
          
          <div className="appointments-list">
            {upcomingAppointments.map(appointment => (
              <div key={appointment.id} className="appointment-card">
                <div className="appointment-info">
                  <div className="doctor-info">
                    <div className="doctor-avatar small">
                      {getInitials(appointment.doctor)}
                    </div>
                    <div className="doctor-details">
                      <h4 className="doctor-name">{appointment.doctor}</h4>
                      <p className="doctor-specialty">{appointment.specialty}</p>
                    </div>
                  </div>
                  
                  <div className="appointment-details">
                    <div className="detail-item">
                      <span className="detail-icon">📅</span>
                      <span className="detail-text">{formatDate(appointment.date)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">⏰</span>
                      <span className="detail-text">{appointment.time}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">🏥</span>
                      <span className="detail-text">{appointment.type}</span>
                    </div>
                  </div>
                </div>
                
                <div className="appointment-actions">
                  <span className={`status-badge status-${appointment.status}`}>
                    {appointment.status}
                  </span>
                  <div className="action-buttons">
                    <button className="btn btn-outline btn-small">Reschedule</button>
                    <button className="btn btn-danger btn-small">Cancel</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="sidebar-section">
          <div className="widget">
            <div className="widget-header">
              <h3 className="widget-title">Your Doctors</h3>
              <button className="widget-action">View All</button>
            </div>
            
            <div className="doctors-list">
              {recentDoctors.map((doctor, index) => (
                <div 
                  key={index} 
                  className="doctor-item"
                  onClick={() => onOpenModal('doctor', doctor)}
                >
                  <div className="doctor-avatar small">{getInitials(doctor.name)}</div>
                  <div className="doctor-info">
                    <h5 className="doctor-name">{doctor.name}</h5>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    {/* <div className="doctor-rating small">
                      <span className="rating-stars">{renderStars(doctor.rating)}</span>
                      <span className="rating-score">{doctor.rating}</span>
                    </div> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* <div className="widget">
            <div className="widget-header">
              <h3 className="widget-title">Quick Actions</h3>
            </div>
            
            <div className="quick-actions">
              <button 
                className="quick-action-btn"
                onClick={() => onOpenModal('appointment')}
              >
                <span className="action-icon">📅</span>
                <span className="action-text">Book Appointment</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">💊</span>
                <span className="action-text">View Prescriptions</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">📊</span>
                <span className="action-text">Health Records</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">📞</span>
                <span className="action-text">Emergency Contact</span>
              </button>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;