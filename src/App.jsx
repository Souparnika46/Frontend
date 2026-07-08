import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard'; 
import {  Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import NotFount from './components/NotFount';

const API_BASE_URL = 'http://localhost:5000/api/auth';

function App() {
  

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentScreen('login'); 
  };

  const handleUserNotFound = () => {
    alert("Account not found! Taking you to the Create Account window.");
    setCurrentScreen('signup'); 
  };

  return (
    <>
    <Navbar/>
    <Routes >
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard  />} />
      <Route path="*" element={<NotFount  />} />
    </Routes>
  </>
   
  );
}

const appStyles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#ecfdf5', 
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    boxSizing: 'border-box'
  }
};

export default App;