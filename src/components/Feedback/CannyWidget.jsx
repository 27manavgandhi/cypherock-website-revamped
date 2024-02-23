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

export const CannyWidget = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin() {
    try {
      if (true) {
        const response = await fetch('http://localhost:8080/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            email: email.trim(),
            password
          }),
          headers: {
            'Content-Type': 'application/json'
          }
        });
        if (response.status !== 200 && response.status !== 201) {
          throw new Error();
        }
        const data = await response.json();
        const redirectURL = getRedirectURL(data.token);
        if (redirectURL) {
          window.location.assign(redirectURL);
        }
      } else {
        const response = await fetch('http://localhost:8080/auth/signup', {
          method: 'POST',
          body: JSON.stringify({
            email: email.trim(),
            name: name.trim(),
            password
          }),
          headers: {
            'Content-Type': 'application/json'
          }
        });
        if (response.status !== 200 && response.status !== 201) {
          throw new Error();
        }
        const data = await response.json();
        const redirectURL = getRedirectURL(data.token);
        if (redirectURL) {
          window.location.assign(redirectURL);
        }
      }
    } catch (err) {
      console.error('Something went wrong!');
    }
  }

  return (
    <section className="canny-widget__wrapper">
      <input
        name="name"
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>submit</button>
    </section>
  );
};
