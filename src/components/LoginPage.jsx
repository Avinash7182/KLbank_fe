import React, { useState } from 'react';
import { Logo } from './Logo';
import { Notif } from './Notif';

export const LoginPage = (props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Login success:', data);
        // expected response shape: { token: '...', isAdmin: true|false } but isAdmin may be absent
        const token = data.token || data.accessToken || null;
        const isAdmin = data.isAdmin === true || data.role === 'ADMIN' || data.admin === true;

        if (token) {
          localStorage.setItem('token', token);
          localStorage.setItem('username', username);
          localStorage.setItem('isAdmin', isAdmin ? 'true' : 'false');
        }

        // update UI state via Authenticate
        props.setNotif({ message: 'Login successful!', style: 'success' });
        // call loginHandler with isAdmin flag
        props.loginHandler(username, isAdmin);
      } else {
        const txt = await response.text();
        const message = txt || 'Invalid username or password';
        props.setNotif({ message, style: 'danger' });
        alert(message);
      }
    } catch (error) {
      console.error('❌ Error connecting to backend:', error);
      props.setNotif({ message: 'Cannot connect to backend.', style: 'danger' });
      alert('Cannot connect to backend. Make sure Spring Boot is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="login-page">
      <div id="login">
        <Logo />
        <Notif message={props.notif.message} style={props.notif.style} />

        <form onSubmit={onSubmitHandler}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Enter username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password"
            required
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            <label htmlFor="showPassword">Show Password</label>
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <button
            type="button"
            className="btn secondary"
            style={{ marginTop: '10px', backgroundColor: '#ddd', color: '#333' }}
            onClick={() => props.setIsSignUp(true)}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
