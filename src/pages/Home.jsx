import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to ProductApp</h1>
      <p style={styles.subtitle}>
        
      </p>
      
      <div style={styles.buttonGroup}>
        <Link to="/login" style={styles.loginBtn}>Login</Link>
        <Link to="/signup" style={styles.signupBtn}>Create Account</Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    padding: '100px 20px',
    fontFamily: 'Arial, sans-serif'
  },
  title: { fontSize: '48px', color: '#059669', marginBottom: '10px' },
  subtitle: { fontSize: '18px', color: '#666', marginBottom: '40px' },
  buttonGroup: { display: 'flex', justifyContent: 'center', gap: '20px' },
  loginBtn: { 
    padding: '12px 30px', 
    backgroundColor: '#059669', 
    color: 'white', 
    borderRadius: '8px', 
    textDecoration: 'none', 
    fontWeight: 'bold' 
  },
  signupBtn: { 
    padding: '12px 30px', 
    backgroundColor: '#e2e8f0', 
    color: '#1e293b', 
    borderRadius: '8px', 
    textDecoration: 'none', 
    fontWeight: 'bold' 
  }
};

export default Home;