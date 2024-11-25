import React, { useState } from 'react';

export const OtpVerification = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState();

  const Verify = () => {
    if (otp.length === 6) {
      TODO: 'implement verification logic here';
      setError(null);
    } else {
      setError('Invalid OTP');
    }
  };

  return (
    <section className="auth__wrapper">
      <div class="auth__container">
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
          <div className="auth__form-action-btns-container">
            <button
              disabled={otp.length !== 6}
              onClick={Verify}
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
