import React, { useEffect, useState } from 'react';
import DATA from '../data';
import { Dashboard } from './Dashboard';
import { LoginPage } from './LoginPage';
import { ClientDashboard } from './ClientDashboard';
import { SignUpPage } from './SignUpPage';

export const Authenticate = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notif, setNotif] = useState({ message: '', style: '' });
  const [isAdmin, setIsAdmin] = useState(false);
  const [client, setClient] = useState(null);
  const [isSignUp, setIsSignUp] = useState(false);

  // initialize demo users if not present (keeps original behavior)
  useEffect(() => {
    const localUsers = localStorage.getItem('users');
    if (!localUsers) {
      localStorage.setItem('users', JSON.stringify(DATA));
    }
  }, []);

  // on mount, check token and basic user info in localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    const storedIsAdmin = localStorage.getItem('isAdmin');
    if (token && storedUsername) {
      setIsLoggedIn(true);
      setNotif({ message: `Welcome back, ${storedUsername}!`, style: 'success' });
      setIsAdmin(storedIsAdmin === 'true');
      // you could fetch user details here if needed
    }
  }, []);

  // login handler receives username and optional isAdmin flag
  const login = (username, roleFlag = false) => {
    localStorage.setItem('username', username);
    if (roleFlag) localStorage.setItem('isAdmin', 'true');
    else localStorage.setItem('isAdmin', 'false');
    setIsAdmin(Boolean(roleFlag));
    setIsLoggedIn(true);
    setNotif({ message: `Welcome, ${username}!`, style: 'success' });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('isAdmin');
    setIsLoggedIn(false);
    setIsAdmin(false);
    setNotif({ message: 'You have logged out.', style: 'success' });
  };

  if (isLoggedIn) {
    if (isAdmin) {
      return <Dashboard logoutHandler={logout} />;
    } else {
      return <ClientDashboard client={client} logout={logout} />;
    }
  } else if (isSignUp) {
    return <SignUpPage setIsSignUp={setIsSignUp} />;
  } else {
    return (
      <LoginPage
        loginHandler={login}
        notif={notif}
        setIsSignUp={setIsSignUp}
        setNotif={setNotif}
      />
    );
  }
};

export default Authenticate;
