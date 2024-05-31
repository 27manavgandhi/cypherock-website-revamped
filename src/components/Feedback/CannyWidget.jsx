import React, { useEffect, useState } from 'react';
import '@styles/feedback/cannyWidget.module.scss';
import axios from 'axios';

const BoardToken = '15a53413-5f1d-c9ea-839f-88f766d7d923';

function getRedirectURL(ssoToken) {
  const params = new URLSearchParams(window.location.search);
  const redirectURL = params.get('redirect');
  const companyID = params.get('companyID');
  if (redirectURL.indexOf('https://') !== 0 || !companyID) {
    return null;
  }
  return (
    'https://canny.io/api/redirects/sso?companyID=' +
    companyID +
    '&ssoToken=' +
    ssoToken +
    '&redirect=' +
    redirectURL
  );
}

function redirectToCanny(token) {
  const redirectURL = getRedirectURL(token);
  if (redirectURL) {
    window.location.assign(redirectURL);
  }
}

export const CannyWidget = () => {
  const [loginDetails, setLoginDetails] = useState({
    email: '',
    password: ''
  });
  const [signupDetails, setSignupDetails] = useState({
    email: '',
    name: '',
    password: '',
    confirmPassword: ''
  });
  const [otp, setOTP] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [error, setError] = useState('');

  const api = axios.create({
    baseURL: 'https://api.cypherock.com'
  });

  const changeAuthMode = authMode => {
    setError('');
    setAuthMode(authMode);
  };

  const login = async () => {
    try {
      const response = await api.post('/canny/login', {
        email: loginDetails.email,
        password: loginDetails.password
      });
      redirectToCanny(response.data.data.token);
    } catch (e) {
      const message = e.response?.data?.message || 'Error logging you in';
      if (message === 'UNVERIFIED') {
        sessionStorage.setItem('email', loginDetails.email);
        sessionStorage.setItem('password', loginDetails.password);
        changeAuthMode('otpVerification');
        verificationRequest().then();
        return;
      }
      setError(message);
    }
  };

  const register = async () => {
    try {
      const response = await api.post('/canny/signup', {
        email: signupDetails.email,
        name: signupDetails.name,
        password: signupDetails.password,
        confirmPassword: signupDetails.confirmPassword
      });
      sessionStorage.setItem('email', signupDetails.email);
      sessionStorage.setItem('password', signupDetails.password);
      setLoginDetails({
        email: signupDetails.email,
        password: signupDetails.password
      });
      changeAuthMode('otpVerification');
      verificationRequest().then();
    } catch (e) {
      setError(e.response?.data?.message || 'Error registering');
    }
  };

  const verificationRequest = async () => {
    setError('');
    try {
      const email =
        loginDetails.email ||
        signupDetails.email ||
        sessionStorage.getItem('email');
      await api.post('/canny/otp', { email });
    } catch (e) {
      setError(e.response?.data?.message || 'Error sending otp');
    }
  };

  const verify = async () => {
    try {
      const email =
        loginDetails.email ||
        signupDetails.email ||
        sessionStorage.getItem('email');
      const password =
        loginDetails.password ||
        signupDetails.password ||
        sessionStorage.getItem('password');
      await api.post('/canny/verify', { email, password, otp });
      setLoginDetails({ email, password });
      login().then();
    } catch (e) {
      setError(e.response?.data?.message || 'Error verifying otp');
    }
  };

  return (
    <section className="auth__wrapper">
      <div class="auth__container">
        {authMode === 'otpVerification' ? (
          <>
            <div className="auth-verification__form-container">
              <div className="auth__form-header">
                <h2 className="auth__form-title">Verify your email</h2>
                <h3 className="auth__form-subtitle">
                  Enter OTP sent to{' '}
                  <span>{loginDetails.email || signupDetails.email}</span>
                </h3>
              </div>
              <input
                className="auth__input"
                name="otp"
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={e => setOTP(e.target.value)}
              />
              {error ? <p className="auth__form-error-text">{error}</p> : null}
              <div className="auth__form-action-btns-container">
                <button
                  disabled={otp.length !== 6}
                  onClick={verify}
                  className="cy-btn cy-btn-primary"
                >
                  <span>Verify</span>
                </button>
                <button className="auth__form-secondary-action-btn">
                  Cancel
                </button>
              </div>
            </div>
            <button
              className="auth__form-bottom-btn"
              onClick={verificationRequest}
            >
              Didn't receive OTP? Resend
            </button>
          </>
        ) : authMode === 'signup' ? (
          <>
            <div className="auth-signup__form-container">
              <div className="auth__form-header">
                <h2 className="auth__form-title">Signup</h2>
              </div>

              <input
                className="auth__input"
                name="name"
                type="text"
                placeholder="Full name"
                value={signupDetails.name}
                onChange={e =>
                  setSignupDetails(prev => ({
                    ...prev,
                    name: e.target.value
                  }))
                }
              />
              <input
                className="auth__input"
                name="email"
                type="text"
                placeholder="Email"
                value={signupDetails.email}
                onChange={e =>
                  setSignupDetails(prev => ({
                    ...prev,
                    email: e.target.value
                  }))
                }
              />
              <input
                className="auth__input"
                name="password"
                type="password"
                placeholder="Password"
                value={signupDetails.password}
                onChange={e =>
                  setSignupDetails(prev => ({
                    ...prev,
                    password: e.target.value
                  }))
                }
              />
              <input
                className="auth__input"
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                value={signupDetails.confirmPassword}
                onChange={e =>
                  setSignupDetails(prev => ({
                    ...prev,
                    confirmPassword: e.target.value
                  }))
                }
              />
              <div className="auth__form-action-btns-container">
                <button onClick={register} className="cy-btn cy-btn-primary">
                  <span>Sign Up</span>
                </button>
              </div>
              {error ? <p className="auth__form-error-text">{error}</p> : null}
            </div>
            <button
              className="auth__form-bottom-btn"
              onClick={() => changeAuthMode('login')}
            >
              Already have an account? Log in
            </button>
          </>
        ) : (
          <>
            <div className="auth-login__form-container">
              <div className="auth__form-header">
                <h2 className="auth__form-title">Login</h2>
              </div>

              <input
                className="auth__input"
                name="email"
                type="text"
                placeholder="Email"
                value={loginDetails.email}
                onChange={e =>
                  setLoginDetails(prev => ({
                    ...prev,
                    email: e.target.value
                  }))
                }
              />

              <input
                className="auth__input"
                name="password"
                type="password"
                placeholder="Password"
                value={loginDetails.password}
                onChange={e =>
                  setLoginDetails(prev => ({
                    ...prev,
                    password: e.target.value
                  }))
                }
              />
              <div className="auth__form-action-btns-container">
                <button onClick={login} className="cy-btn cy-btn-primary">
                  <span>Login</span>
                </button>
              </div>
              {error ? <p className="auth__form-error-text">{error}</p> : null}
            </div>
            <button
              className="auth__form-bottom-btn"
              onClick={() => changeAuthMode('signup')}
            >
              Need an account? Sign up
            </button>
          </>
        )}
      </div>
    </section>
  );
};
