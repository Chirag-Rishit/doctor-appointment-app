import React, { useState } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';
import './ProfileModal.css';

const ProfileModal = ({ onClose, userData = {} }) => {
  const [formData, setFormData] = useState({
    name: userData.name || '',
    email: userData.email || '',
    phone: userData.phone || '',
    address: userData.address || '',
    dateOfBirth: userData.dateOfBirth || '',
    emergencyName: userData.emergencyName || '',
    emergencyPhone: userData.emergencyPhone || ''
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
    console.log('Profile updated:', formData);
    alert('Profile updated successfully!');
    onClose();
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase() || 'JD';
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Profile Settings</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-content">
          {/* <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {getInitials(formData.name)}
            </div>
            <button className="change-avatar-btn">Change Photo</button>
          </div> */}
          
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  placeholder="Enter your full name"
                  required={true}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="Enter your email"
                  required={true}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  placeholder="+1 (555) 123-4567"
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <Input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="form-group full-width">
              <label className="form-label">Address</label>
              <textarea 
                name="address" 
                className="form-textarea"
                placeholder="Enter your full address" 
                rows="3"
                value={formData.address}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-section">
              <h3 className="section-title">Emergency Contact</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Contact Name</label>
                  <Input
                    name="emergencyName"
                    placeholder="Emergency contact name"
                    value={formData.emergencyName}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Contact Phone</label>
                  <Input
                    type="tel"
                    name="emergencyPhone"
                    placeholder="+1 (555) 123-4567"
                    value={formData.emergencyPhone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <Button
                type="submit"
                variant="primary"
                text="Save Changes"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;