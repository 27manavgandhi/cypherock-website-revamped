import React, { useState } from 'react';
import axios from 'axios';

export const OtpVerification = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState();
  const [message, setMessage] = useState();

  const api = axios.create({
    baseURL: 'https://api.cypherock.com/inheritance'
  });

  const verifyReminder = async () => {
    setError('');
    setMessage('');
    // get ref from query parameters
    const search = window.location.search;
    const params = new URLSearchParams(search);
    const requestId = params.get('ref');
    if (!requestId) {
      setError('Invalid request');
      return;
    }
    if (!otp || otp.length !== 6) {
      setError('Invalid OTP');
      return;
    }
    try {
      const response = await api.post('/wallet-account/alive/verify', {
        requestId,
        code: otp
      });
      if (response.data.success) {
        setOtp('');
        setMessage('OTP verified successfully');
      } else {
        setError('Invalid OTP');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Invalid OTP');
    }
  };

  return (
    <section className="auth__wrapper">
      <div className="auth__container">
        <div className="auth-verification__form-container">
          <div className="auth__form-header">
            <h2 className="auth__form-title">
              Verify Cypherock Cover account status
            </h2>
            <h3 className="auth__form-subtitle">
              Enter the OTP received along this verification link
            </h3>
          </div>
          <input
            className="auth__input"
            name="otp"
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={e => setOtp(e.target.value)}
          />
          {error ? <p className="auth__form-error-text">{error}</p> : null}
          {message ? (
            <p className="auth__form-success-text">{message}</p>
          ) : null}
          <div className="auth__form-action-btns-container">
            <button
              disabled={otp.length !== 6}
              onClick={verifyReminder}
              className="cy-btn cy-btn-primary"
            >
              <span>VERIFY</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
