import React from 'react'
import Navbar from './components/Navbar.jsx';

import HomePage from './pages/HomePage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

import { Routes,Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore.js';
import { useThemeStore } from './store/useThemeStore.js';
import{useEffect} from "react";
import { Loader } from 'lucide-react';
import {Toaster} from "react-hot-toast"


const App = () => {
  const {authUser,checkAuth , isCheckingAuth ,onlineUsers} = useAuthStore();
  const {theme} = useThemeStore();

  console.log("Online users:", onlineUsers);
  

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  console.log("Current theme:", theme);
  console.log("Auth user:", authUser);

  if(isCheckingAuth && !authUser){
    return (
      <div className='flex justify-center items-center h-screen'>
        <Loader className='size-10 animate-spin'/>
      </div>
    )
  }


  return (
    <div data-theme={theme} className="min-h-screen bg-base-100">
      <Navbar />
      <Routes>
        <Route path="/" element={authUser?<HomePage />:<Navigate to="/login" />} />
        <Route path="/signup" element={!authUser?<SignupPage />:<Navigate to="/" />} />
        <Route path="/login" element={!authUser?<LoginPage />:<Navigate to="/" />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={authUser?<ProfilePage />:<Navigate to="/login" />} />
      </Routes>

      <Toaster/>
    </div>
  );
}

export default App;