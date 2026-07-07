import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const HomePage = () => {
  const { user, isAuthenticated } = useContext(AuthContext);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to our e-Shop!</h1>
      
      {isAuthenticated ? (
        <div style={styles.welcome}>
          <h2>Hello, {user?.name}! </h2>
          <p>You have successfully logged in</p>
        </div>
      ) : (
        <div style={styles.welcome}>
          <h2>Welcome to our e-commerce store</h2>
          <p>Start shopping by logging in</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '50px 20px',
    textAlign: 'center',
    minHeight: 'calc(100vh - 70px)'
  },
  title: {
    color: '#333',
    marginBottom: '30px'
  },
  welcome: {
    background: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    margin: '0 auto'
  }
};

export default HomePage;