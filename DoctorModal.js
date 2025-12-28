import React from 'react';
import './DoctorModal.css';

const DoctorModal = ({ onClose, doctorData = {}, onOpenModal }) => {
  const { 
    name = 'Dr. Sarah Smith', 
    specialty = 'Cardiology', 
    // rating = 4.8,
    experience = '15 years',
    education = 'MD, Harvard Medical School',
    languages = ['English', 'Spanish'],
    availability = 'Mon-Fri, 9AM-5PM'
  } = doctorData;

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // const renderStars = (rating) => {
  //   const fullStars = Math.floor(rating);
  //   const emptyStars = 5 - fullStars;
  //   return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  // };

  const handleBookAppointment = () => {
    onClose();
    onOpenModal('appointment');
  };

  return (
    <div className="doctor-modal-overlay" onClick={onClose}>
      <div className="doctor-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="doctor-modal-header">
          <h2 className="doctor-modal-title">Doctor Information</h2>
          <button className="doctor-modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="doctor-modal-content">
          <div className="doctor-profile">
            <div className="doctor-avatar">
              {getInitials(name)}
            </div>
            <div className="doctor-details">
              <h3 className="doctor-name">{name}</h3>
              <p className="doctor-specialty">{specialty}</p>
              {/* <div className="doctor-rating">
                <span className="rating-stars">{renderStars(rating)}</span>
                <span className="rating-score">{rating}/5</span>
              </div> */}
            </div>
          </div>
          
          <div className="doctor-info-grid">
            <div className="info-card">
              <div className="info-icon">🎓</div>
              <div className="info-content">
                <h4>Education</h4>
                <p>{education}</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">⏰</div>
              <div className="info-content">
                <h4>Experience</h4>
                <p>{experience}</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">🗣️</div>
              <div className="info-content">
                <h4>Languages</h4>
                <p>{languages.join(', ')}</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📅</div>
              <div className="info-content">
                <h4>Availability</h4>
                <p>{availability}</p>
              </div>
            </div>
          </div>
          
          <div className="doctor-about">
            <h4>About</h4>
            <p>Dr. Smith is a highly experienced cardiologist with over 15 years of practice. She specializes in cardiovascular disease prevention and treatment, with a focus on patient-centered care and innovative treatment approaches.</p>
          </div>
          
          <div className="doctor-modal-actions">
            <button type="button" className="doctor-btn doctor-btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="button" className="doctor-btn doctor-btn-primary" onClick={handleBookAppointment}>
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorModal;