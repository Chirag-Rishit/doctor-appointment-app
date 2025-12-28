import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from "../UI/Button";
import Input from "../UI/Input";
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
    role: 'patient', // default role
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);

    // Navigate based on role
    if (formData.role === 'doctor') {
      navigate('/doctor-dashboard');
    } else {
      navigate('/patient-dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo-large">
            <div className="logo-icon-large">⚕️</div>
            <h1 className="logo-text-large">Doctor app</h1>
          </div>
          <p className="login-subtitle">Your Health, Our Priority</p>
        </div>
        
        <div className="login-form-container">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2 className="form-title">Welcome Back</h2>
            <p className="form-subtitle">Sign in to your account</p>
            
            {/* Role Selector */}
            {/* <div className="form-group">
              <label className="form-label">Login As</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="form-select"
                required
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
              </select>
            </div> */}
            <div className="role-toggle">
  <button
    type="button"
    className={`role-option ${formData.role === 'patient' ? 'active' : ''}`}
    onClick={() => setFormData(prev => ({ ...prev, role: 'patient' }))}
  >
    Patient
  </button>
  <button
    type="button"
    className={`role-option ${formData.role === 'doctor' ? 'active' : ''}`}
    onClick={() => setFormData(prev => ({ ...prev, role: 'doctor' }))}
  >
    Doctor
  </button>
</div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <Input
                type="email"
                name="email"
                placeholder="Enter your email"
                required={true}
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <Input
                type="password"
                name="password"
                placeholder="Enter your password"
                required={true}
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-options">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  name="remember" 
                  className="checkbox"
                  checked={formData.remember}
                  onChange={handleInputChange}
                />
                <span className="checkbox-text">Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>
            
            <Button
              type="submit"
              variant="primary"
              size="large"
              text="Sign In"
            />
          </form>
        </div>
      </div>
      
      {/* <div className="login-illustration">
        <div className="illustration-content">
          <div className="medical-icons">
            <div className="medical-icon">🏥</div>
            <div className="medical-icon">👩‍⚕️</div>
            <div className="medical-icon">🩺</div>
          </div>
          <h3>Quality Healthcare</h3>
          <p>Book appointments with certified doctors and manage your health efficiently.</p> 
        </div>
      </div> */}
      <svg
      className="wave"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
    >
      <path
        fill="#ffffff"
        fillOpacity="1"
        d="M0,160L48,154.7C96,149,192,139,288,128C384,117,480,107,576,117.3C672,128,768,160,864,176C960,192,1056,192,1152,186.7C1248,181,1344,171,1392,165.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      ></path>
    </svg>
    </div>
  );
};

export default LoginPage;
