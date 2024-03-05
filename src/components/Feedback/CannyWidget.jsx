import React, { useEffect, useState } from 'react';
import '@styles/feedback/cannyWidget.module.scss';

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
    password: ''
  });
  const [showVerificationScreen, setShowVerificationScreen] = useState(false);
  const [otp, setOTP] = useState('');

  async function handleLogin(type) {
    try {
      if (type === 'login') {
        const response = await fetch('http://localhost:8080/auth/login', {
          method: 'POST',
          body: JSON.stringify(loginDetails),
          headers: {
            'Content-Type': 'application/json'
          }
        });
        if (response.status !== 200 && response.status !== 201) {
          throw new Error();
        }
        const data = await response.json();
        if (data.message === 'UNVERIFIED') {
          sessionStorage.setItem('email', loginDetails.email);
          sessionStorage.setItem('password', loginDetails.password);
          const sendOTPResponse = await fetch(
            'http://localhost:8080/auth/send-otp',
            {
              method: 'POST',
              body: JSON.stringify(loginDetails),
              headers: {
                'Content-Type': 'application/json'
              }
            }
          );
          if (
            sendOTPResponse.status !== 200 &&
            sendOTPResponse.status !== 201
          ) {
            throw new Error();
          }
          setShowVerificationScreen(true);
        } else {
          redirectToCanny(data.data.token);
        }
      } else if (type === 'signup') {
        const response = await fetch('http://localhost:8080/auth/signup', {
          method: 'POST',
          body: JSON.stringify(signupDetails),
          headers: {
            'Content-Type': 'application/json'
          }
        });
        if (response.status !== 200 && response.status !== 201) {
          throw new Error();
        }
        sessionStorage.setItem('email', signupDetails.email);
        sessionStorage.setItem('password', signupDetails.password);
        const sendOTPResponse = await fetch(
          'http://localhost:8080/auth/send-otp',
          {
            method: 'POST',
            body: JSON.stringify(signupDetails),
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );
        if (sendOTPResponse.status !== 200 && sendOTPResponse.status !== 201) {
          throw new Error();
        }
        setShowVerificationScreen(true);
      } else if (type === 'verify') {
        const response = await fetch('http://localhost:8080/auth/verify', {
          method: 'POST',
          body: JSON.stringify({
            email: sessionStorage.getItem('email'),
            password: sessionStorage.getItem('password'),
            otp
          }),
          headers: {
            'Content-Type': 'application/json'
          }
        });
        if (response.status !== 200 && response.status !== 201) {
          throw new Error();
        }
        const data = await response.json();
        redirectToCanny(data.data.token);
      }
    } catch (err) {
      console.error('Something went wrong!');
    }
  }

  return (
    <section className="auth__wrapper">
      <div class="auth__container">
        {showVerificationScreen ? (
          <div className="auth-verification__form-container">
            <h2 className="auth__form-title">Account Verification</h2>
            <div className="auth__input-label-container">
              <label htmlFor="auth-verification__otp" className="auth__label">
                OTP
              </label>
              <input
                className="auth__input"
                name="otp"
                type="text"
                id="auth-verification__otp"
                value={otp}
                onChange={e => setOTP(e.target.value)}
              />
            </div>
            <button
              disabled={otp.length !== 6}
              onClick={() => handleLogin('verify')}
              className="cy-btn cy-btn-secondary"
            >
              <span>Verify</span>
            </button>
          </div>
        ) : (
          <>
            <div className="auth-signup__form-container">
              <h2 className="auth__form-title">Signup</h2>
              <div className="auth__input-label-container">
                <label htmlFor="auth-signup__name" className="auth__label">
                  Name
                </label>
                <input
                  className="auth__input"
                  name="name"
                  type="text"
                  id="auth-signup__name"
                  value={signupDetails.name}
                  onChange={e =>
                    setSignupDetails(prev => ({
                      ...prev,
                      name: e.target.value
                    }))
                  }
                />
              </div>
              <div className="auth__input-label-container">
                <label htmlFor="auth-signup__email" className="auth__label">
                  Email
                </label>
                <input
                  className="auth__input"
                  name="email"
                  type="text"
                  id="auth-signup__email"
                  value={signupDetails.email}
                  onChange={e =>
                    setSignupDetails(prev => ({
                      ...prev,
                      email: e.target.value
                    }))
                  }
                />
              </div>
              <div className="auth__input-label-container">
                <label htmlFor="auth-signup__password" className="auth__label">
                  Password
                </label>
                <input
                  className="auth__input"
                  name="password"
                  type="text"
                  id="auth-signup__password"
                  value={signupDetails.password}
                  onChange={e =>
                    setSignupDetails(prev => ({
                      ...prev,
                      password: e.target.value
                    }))
                  }
                />
              </div>
              <button
                onClick={() => handleLogin('signup')}
                className="cy-btn cy-btn-secondary"
              >
                <span>Signup</span>
              </button>
            </div>
            <div className="auth-login__form-container">
              <h2 className="auth__form-title">Login</h2>
              <div className="auth__input-label-container">
                <label htmlFor="auth-login__email" className="auth__label">
                  Email
                </label>
                <input
                  className="auth__input"
                  name="email"
                  type="text"
                  id="auth-login__email"
                  value={loginDetails.email}
                  onChange={e =>
                    setLoginDetails(prev => ({
                      ...prev,
                      email: e.target.value
                    }))
                  }
                />
              </div>
              <div className="auth__input-label-container">
                <label htmlFor="auth-login__password" className="auth__label">
                  Password
                </label>
                <input
                  className="auth__input"
                  name="password"
                  type="text"
                  id="auth-login__password"
                  value={loginDetails.password}
                  onChange={e =>
                    setLoginDetails(prev => ({
                      ...prev,
                      password: e.target.value
                    }))
                  }
                />
              </div>
              <button
                onClick={() => handleLogin('login')}
                className="cy-btn cy-btn-secondary"
              >
                <span>Login</span>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
