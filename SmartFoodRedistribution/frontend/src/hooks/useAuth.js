import { useEffect, useMemo, useState } from 'react';

const AUTH_KEY = 'sfr_user';
const TOKEN_KEY = 'sfr_token';

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY));
  } catch {
    return null;
  }
};

const useAuth = () => {
  const [user, setUser] = useState(getStoredUser());
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || '');

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  const login = (authData) => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(authData.user));
    localStorage.setItem(TOKEN_KEY, authData.token);
    setUser(authData.user);
    setToken(authData.token);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setToken('');
  };

  return useMemo(
    () => ({ user, token, login, logout, isAuthenticated: Boolean(user) }),
    [user, token]
  );
};

export default useAuth;
