import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorDashboard.css';

const DoctorDashboard = ({ onOpenModal }) => {
  const navigate = useNavigate();
  const [showSchedule, setShowSchedule] = useState(false);
  const todayAppointments = [
    {
      id: 1,
      patient: 'John Doe',
      time: '9:00 AM',
      type: 'Consultation',
      status: 'confirmed',
      notes: 'Chest pain complaint'
    },
    {
      id: 2,
      patient: 'Jane Smith',
      time: '10:30 AM',
      type: 'Follow-up',
      status: 'in-progress',
      notes: 'Blood pressure check'
    },
    {
      id: 3,
      patient: 'Mike Johnson',
      time: '2:00 PM',
      type: 'Routine',
      status: 'pending',
      notes: 'Annual check-up'
    }
  ];

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getStatusButton = (status) => {
    switch(status) {
      case 'pending':
        return (
          <>
            <button className="btn btn-success btn-small">Start Consultation</button>
            <button className="btn btn-outline btn-small">View History</button>
          </>
        );
      case 'in-progress':
        return (
          <>
            <button className="btn btn-primary btn-small">Continue</button>
            <button className="btn btn-success btn-small">Complete</button>
          </>
        );
      default:
        return (
          <>
            <button className="btn btn-outline btn-small">View Details</button>
            <button className="btn btn-outline btn-small">Add Notes</button>
          </>
        );
    }
  };

  return (
    <div className="dashboard doctor-dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1 className="dashboard-title">Good Morning, Dr. Smith!</h1>
          <p className="dashboard-subtitle">Today's appointments</p>
        </div>
        
        <div className="header-actions">
          {/* <button className="btn btn-outline">
            <span className="btn-icon">📊</span>
            View Schedule
          </button> */}
        
        <button
  className="btn view-schedule-btn"
  onClick={() => setShowSchedule(prev => !prev)}
>
  <span className="btn-icon">📊</span>
  {showSchedule ? 'Hide Schedule' : 'View Schedule'}
</button>
</div>

      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon today">📅</div>
          <div className="stat-content">
            <div className="stat-number">8</div>
            <div className="stat-label">Today's Appointments</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon patients">👥</div>
          <div className="stat-content">
            <div className="stat-number">156</div>
            <div className="stat-label">Total Patients</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div className="stat-content">
            <div className="stat-number">3</div>
            <div className="stat-label">Completed Today</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon pending">⏰</div>
          <div className="stat-content">
            <div className="stat-number">5</div>
            <div className="stat-label">Remaining</div>
          </div>
        </div>
      </div>
      
      {showSchedule && (
      <div className="dashboard-content">
        <div className="main-section">
          <div className="section-header">
            <h2 className="section-title">Today's Schedule</h2>
            <div className="schedule-date">
              {formatDate()}
            </div>
          </div>
          
          <div className="appointments-timeline">
            {todayAppointments.map(appointment => (
              <div key={appointment.id} className={`timeline-item status-${appointment.status}`}>
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="appointment-card doctor-view">
                    <div className="appointment-header">
                      <div className="patient-info">
                        <div className="patient-avatar">
                          {getInitials(appointment.patient)}
                        </div>
                        <div className="patient-details">
                          <h4 className="patient-name">{appointment.patient}</h4>
                          <p className="appointment-type">{appointment.type}</p>
                        </div>
                      </div>
                      <div className="appointment-time">
                        <span className="time">{appointment.time}</span>
                        <span className={`status-badge status-${appointment.status}`}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="appointment-notes">
                      <p><strong>Notes:</strong> {appointment.notes}</p>
                    </div>
                    
                    <div className="appointment-actions">
                      {getStatusButton(appointment.status)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="sidebar-section">
          <div className="widget">
            <div className="widget-header">
              <h3 className="widget-title">Patient Requests</h3>
              <span className="notification-badge">4</span>
            </div>
            
            <div className="requests-list">
              <div className="request-item">
                <div className="request-info">
                  <h5>Prescription Refill</h5>
                  <p>Sarah Johnson</p>
                  <span className="request-time">2 hours ago</span>
                </div>
                <button className="btn btn-primary btn-small">Review</button>
              </div>
              
              <div className="request-item">
                <div className="request-info">
                  <h5>Appointment Change</h5>
                  <p>Michael Brown</p>
                  <span className="request-time">4 hours ago</span>
                </div>
                <button className="btn btn-outline btn-small">View</button>
              </div>
            </div>
          </div>
          
          <div className="widget">
            <div className="widget-header">
              <h3 className="widget-title">Quick Stats</h3>
            </div>
            
            <div className="mini-stats">
              <div className="mini-stat">
                <div className="mini-stat-number">92%</div>
                <div className="mini-stat-label">Satisfaction Rate</div>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-number">4.8</div>
                <div className="mini-stat-label">Average Rating</div>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-number">23</div>
                <div className="mini-stat-label">This Week</div>
              </div>
            </div>
          </div>
        </div>
      </div>)}

    </div>
  );
};

export default DoctorDashboard;