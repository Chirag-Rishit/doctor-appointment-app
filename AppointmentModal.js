import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Button from '../UI/Button';
import Input from '../UI/Input';
import './AppointmentModal.css';

const AppointmentModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    doctor: '',
    date: '',
    time: '',
    type: '',
    reason: '',
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment booked:', formData);
    alert('Appointment booked successfully!');
    onClose();
  };

  const modalContent = (
    <div 
      className="modal-overlay" 
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        width: '100vw',
        height: '100vh'
      }}
    >
      <div 
        className="modal appointment-modal" 
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
          width: '100%',
          maxWidth: '600px',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          margin: 0
        }}
      >
        <div className="modal-header">
          <h2 className="modal-title">Book New Appointment</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <form className="modal-content appointment-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Select Doctor</label>
              <select 
                name="doctor" 
                className="form-select" 
                required
                value={formData.doctor}
                onChange={handleInputChange}
              >
                <option value="">Choose a doctor...</option>
                <option value="dr-smith">Dr. Sarah Smith - Cardiology</option>
                <option value="dr-johnson">Dr. Michael Johnson - Neurology</option>
                <option value="dr-williams">Dr. Emily Williams - Dermatology</option>
                <option value="dr-brown">Dr. David Brown - Pediatrics</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Appointment Date</label>
              <Input
                type="date"
                name="date"
                required={true}
                min={new Date().toISOString().split('T')[0]}
                value={formData.date}
                onChange={handleInputChange}
              />
            </div>
            
            {/* <div className="form-group">
              <label className="form-label">Preferred Time</label>
              <select 
                name="time" 
                className="form-select" 
                required
                value={formData.time}
                onChange={handleInputChange}
              >
                <option value="">Select time...</option>
                <option value="09:00">9:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
              </select>
            </div> */}
            <div className="form-group">
  <label className="form-label">Preferred Time</label>
  <select
    name="time"
    className="form-select"
    required
    value={formData.time}
    onChange={handleInputChange}
  >
    <option value="">Select time...</option>
    {Array.from({ length: 24 * 4 }, (_, i) => {
      const hour = Math.floor(i / 4);
      const minute = (i % 4) * 15;
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      return (
        <option key={time} value={time}>
          {time}
        </option>
      );
    })}
  </select>
</div>

            
            <div className="form-group">
              <label className="form-label">Appointment Type</label>
              <select 
                name="type" 
                className="form-select" 
                required
                value={formData.type}
                onChange={handleInputChange}
              >
                <option value="">Select type...</option>
                <option value="consultation">Consultation</option>
                <option value="follow-up">Follow-up</option>
                <option value="emergency">Emergency</option>
                <option value="routine">Routine Check-up</option>
              </select>
            </div>
          </div>
          
          <div className="form-group full-width">
            <label className="form-label">Reason for Visit</label>
            <textarea 
              name="reason" 
              className="form-textarea"
              placeholder="Please describe your symptoms or reason for the appointment..." 
              rows="4" 
              required
              value={formData.reason}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="form-group full-width">
            <label className="form-label">Additional Notes (Optional)</label>
            <textarea 
              name="notes" 
              className="form-textarea"
              placeholder="Any additional information you'd like the doctor to know..." 
              rows="3"
              value={formData.notes}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <Button
              type="submit"
              variant="primary"
              text="Book Appointment"
            />
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AppointmentModal;