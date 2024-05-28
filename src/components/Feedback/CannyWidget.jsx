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
  // const [loginDetails, setLoginDetails] = useState({
  //   email: '',
  //   password: ''
  // });
  // const [signupDetails, setSignupDetails] = useState({
  //   email: '',
  //   name: '',
  //   password: '',
  //   comfirmPassword: ''
  // });
  // const [otp, setOTP] = useState('');
  // const [authMode, setAuthMode] = useState('login');
  // const [error, setError] = useState('');
  //
  // async function handleLogin(type) {
  //   try {
  //     if (type === 'login') {
  //       const response = await fetch('https://api.cypherock.com/canny/login', {
  //         method: 'POST',
  //         body: JSON.stringify(loginDetails),
  //         headers: {
  //           'Content-Type': 'application/json'
  //         }
  //       });
  //       if (response.status !== 200 && response.status !== 201) {
  //         throw new Error();
  //       }
  //       const data = await response.json();
  //       if (data.message === 'UNVERIFIED') {
  //         sessionStorage.setItem('email', loginDetails.email);
  //         sessionStorage.setItem('password', loginDetails.password);
  //         const sendOTPResponse = await fetch(
  //           'https://api.cypherock.com/canny/send-otp',
  //           {
  //             method: 'POST',
  //             body: JSON.stringify(loginDetails),
  //             headers: {
  //               'Content-Type': 'application/json'
  //             }
  //           }
  //         );
  //         if (
  //           sendOTPResponse.status !== 200 &&
  //           sendOTPResponse.status !== 201
  //         ) {
  //           throw new Error();
  //         }
  //         setAuthMode('otpVerification');
  //       } else {
  //         redirectToCanny(data.data.token);
  //       }
  //     } else if (type === 'signup') {
  //       if (signupDetails.password !== signupDetails.comfirmPassword) return;
  //       const response = await fetch('https://api.cypherock.com/canny/signup', {
  //         method: 'POST',
  //         body: JSON.stringify(signupDetails),
  //         headers: {
  //           'Content-Type': 'application/json'
  //         }
  //       });
  //       if (response.status !== 200 && response.status !== 201) {
  //         throw new Error();
  //       }
  //       sessionStorage.setItem('email', signupDetails.email);
  //       sessionStorage.setItem('password', signupDetails.password);
  //       const sendOTPResponse = await fetch(
  //         'https://api.cypherock.com/canny/send-otp',
  //         {
  //           method: 'POST',
  //           body: JSON.stringify(signupDetails),
  //           headers: {
  //             'Content-Type': 'application/json'
  //           }
  //         }
  //       );
  //       if (sendOTPResponse.status !== 200 && sendOTPResponse.status !== 201) {
  //         throw new Error();
  //       }
  //       setAuthMode('otpVerification');
  //     } else if (type === 'verify') {
  //       const response = await fetch('https://api.cypherock.com/canny/verify', {
  //         method: 'POST',
  //         body: JSON.stringify({
  //           email: sessionStorage.getItem('email'),
  //           password: sessionStorage.getItem('password'),
  //           otp
  //         }),
  //         headers: {
  //           'Content-Type': 'application/json'
  //         }
  //       });
  //       if (response.status !== 200 && response.status !== 201) {
  //         throw new Error();
  //       }
  //       const data = await response.json();
  //       redirectToCanny(data.data.token);
  //     }
  //   } catch (err) {
  //     console.error('Something went wrong!');
  //   }
  // }

  return (
    <section className="auth__wrapper">
      {/*<div class="auth__container">*/}
      {/*  {authMode === 'otpVerification' ? (*/}
      {/*    <>*/}
      {/*      <div className="auth-verification__form-container">*/}
      {/*        <div className="auth__form-header">*/}
      {/*          <h2 className="auth__form-title">Verify your email</h2>*/}
      {/*          <h3 className="auth__form-subtitle">*/}
      {/*            Enter OTP sent to{' '}*/}
      {/*            <span>{loginDetails.email || signupDetails.email}</span>*/}
      {/*          </h3>*/}
      {/*        </div>*/}
      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="otp"*/}
      {/*          type="text"*/}
      {/*          placeholder="Enter OTP"*/}
      {/*          value={otp}*/}
      {/*          onChange={e => setOTP(e.target.value)}*/}
      {/*        />*/}
      {/*        {error ? <p className="auth__form-error-text">{error}</p> : null}*/}
      {/*        <div className="auth__form-action-btns-container">*/}
      {/*          <button*/}
      {/*            disabled={otp.length !== 6}*/}
      {/*            onClick={() => handleLogin('verify')}*/}
      {/*            className="cy-btn cy-btn-primary"*/}
      {/*          >*/}
      {/*            <span>Verify</span>*/}
      {/*          </button>*/}
      {/*          <button className="auth__form-secondary-action-btn">*/}
      {/*            Cancel*/}
      {/*          </button>*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*      <button*/}
      {/*        className="auth__form-bottom-btn"*/}
      {/*        onClick={() => setAuthMode('login')}*/}
      {/*      >*/}
      {/*        Didn't receive OTP? Resend*/}
      {/*      </button>*/}
      {/*    </>*/}
      {/*  ) : authMode === 'signup' ? (*/}
      {/*    <>*/}
      {/*      <div className="auth-signup__form-container">*/}
      {/*        <div className="auth__form-header">*/}
      {/*          <h2 className="auth__form-title">Signup</h2>*/}
      {/*        </div>*/}

      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="name"*/}
      {/*          type="text"*/}
      {/*          placeholder="Full name"*/}
      {/*          value={signupDetails.name}*/}
      {/*          onChange={e =>*/}
      {/*            setSignupDetails(prev => ({*/}
      {/*              ...prev,*/}
      {/*              name: e.target.value*/}
      {/*            }))*/}
      {/*          }*/}
      {/*        />*/}
      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="email"*/}
      {/*          type="text"*/}
      {/*          placeholder="Email"*/}
      {/*          value={signupDetails.email}*/}
      {/*          onChange={e =>*/}
      {/*            setSignupDetails(prev => ({*/}
      {/*              ...prev,*/}
      {/*              email: e.target.value*/}
      {/*            }))*/}
      {/*          }*/}
      {/*        />*/}
      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="password"*/}
      {/*          type="password"*/}
      {/*          placeholder="Password"*/}
      {/*          value={signupDetails.password}*/}
      {/*          onChange={e =>*/}
      {/*            setSignupDetails(prev => ({*/}
      {/*              ...prev,*/}
      {/*              password: e.target.value*/}
      {/*            }))*/}
      {/*          }*/}
      {/*        />*/}
      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="confirmPassword"*/}
      {/*          type="password"*/}
      {/*          placeholder="Confirm Password"*/}
      {/*          value={signupDetails.comfirmPassword}*/}
      {/*          onChange={e =>*/}
      {/*            setSignupDetails(prev => ({*/}
      {/*              ...prev,*/}
      {/*              comfirmPassword: e.target.value*/}
      {/*            }))*/}
      {/*          }*/}
      {/*        />*/}
      {/*        {error ? <p className="auth__form-error-text">{error}</p> : null}*/}
      {/*        <div className="auth__form-action-btns-container">*/}
      {/*          <button*/}
      {/*            onClick={() => handleLogin('signup')}*/}
      {/*            className="cy-btn cy-btn-primary"*/}
      {/*          >*/}
      {/*            <span>Sign Up</span>*/}
      {/*          </button>*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*      <button*/}
      {/*        className="auth__form-bottom-btn"*/}
      {/*        onClick={() => setAuthMode('login')}*/}
      {/*      >*/}
      {/*        Already have an account? Log in*/}
      {/*      </button>*/}
      {/*    </>*/}
      {/*  ) : (*/}
      {/*    <>*/}
      {/*      <div className="auth-login__form-container">*/}
      {/*        <div className="auth__form-header">*/}
      {/*          <h2 className="auth__form-title">Login</h2>*/}
      {/*        </div>*/}

      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="email"*/}
      {/*          type="text"*/}
      {/*          placeholder="Email"*/}
      {/*          value={loginDetails.email}*/}
      {/*          onChange={e =>*/}
      {/*            setLoginDetails(prev => ({*/}
      {/*              ...prev,*/}
      {/*              email: e.target.value*/}
      {/*            }))*/}
      {/*          }*/}
      {/*        />*/}

      {/*        <input*/}
      {/*          className="auth__input"*/}
      {/*          name="password"*/}
      {/*          type="password"*/}
      {/*          placeholder="Password"*/}
      {/*          value={loginDetails.password}*/}
      {/*          onChange={e =>*/}
      {/*            setLoginDetails(prev => ({*/}
      {/*              ...prev,*/}
      {/*              password: e.target.value*/}
      {/*            }))*/}
      {/*          }*/}
      {/*        />*/}
      {/*        {error ? <p className="auth__form-error-text">{error}</p> : null}*/}
      {/*        <div className="auth__form-action-btns-container">*/}
      {/*          <button*/}
      {/*            onClick={() => handleLogin('login')}*/}
      {/*            className="cy-btn cy-btn-primary"*/}
      {/*          >*/}
      {/*            <span>Login</span>*/}
      {/*          </button>*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*      <button*/}
      {/*        className="auth__form-bottom-btn"*/}
      {/*        onClick={() => setAuthMode('signup')}*/}
      {/*      >*/}
      {/*        Need an account? Sign up*/}
      {/*      </button>*/}
      {/*    </>*/}
      {/*  )}*/}
      {/*</div>*/}
    </section>
  );
};
