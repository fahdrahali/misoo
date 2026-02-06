import { createContext, useContext, useMemo, useState } from 'react';

import api, { setAuthToken } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    setUser(data.user);
    setAccessToken(data.accessToken);
    setAuthToken(data.accessToken);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    setUser(data.user);
    setAccessToken(data.accessToken);
    setAuthToken(data.accessToken);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
    setAccessToken(null);
    setAuthToken(null);
  };

  const value = useMemo(
    () => ({ user, accessToken, login, register, logout, setUser, setAccessToken }),
    [user, accessToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
