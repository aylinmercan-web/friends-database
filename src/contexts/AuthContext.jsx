import React, { createContext } from 'react';
import axios from 'axios';
import useLocalStorage from '../hooks/useLocalStorage';

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [authUserInfo, setAuthUserInfo] = useLocalStorage('s11d2', null);

  const isLoggedIn = !!authUserInfo?.token;

  const login = (credentials) => {
    return axios
      .post('https://nextgen-project.onrender.com/api/s11d2/login', credentials)
      .then((res) => {
        setAuthUserInfo(res.data);
        return res.data;
      });
  };

  const logout = () => {
    setAuthUserInfo(null);
  };

  return (
    <AuthContext.Provider value={{ authUserInfo, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
