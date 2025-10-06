import React, { useState } from 'react';
import './Otp.css';

const Otp = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here
    console.log('Registration data:', formData);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Enter OTP</h2>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">OTP</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Enter OTP"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="auth-button">
           Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Otp;