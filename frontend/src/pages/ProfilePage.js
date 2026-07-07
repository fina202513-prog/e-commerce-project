import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import config from '../config';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  
  useEffect(() => {
    fetchOrders();
  }, []);
  
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${config.API_URL}/orders/my/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Profile</h1>
      
      <div style={styles.profileContainer}>
        <div style={styles.profileInfo}>
          <h3>Account Information</h3>
          <p><strong>Name:</strong> {profileData.name}</p>
          <p><strong>Email:</strong> {profileData.email}</p>
          <p><strong>Member since:</strong> {new Date(user?.createdAt).toLocaleDateString()}</p>
        </div>
        
        <div style={styles.ordersSection}>
          <h3>My Orders</h3>
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p>No orders yet. <Link to="/products">Start Shopping</Link></p>
          ) : (
            <div style={styles.ordersList}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order._id}>
                      <td>{order._id.slice(-8)}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>${order.totalPrice.toFixed(2)}</td>
                      <td>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '3px',
                          backgroundColor: order.isPaid ? '#d4edda' : '#fff3cd',
                          color: order.isPaid ? '#155724' : '#856404'
                        }}>
                          {order.isPaid ? 'Paid' : 'Pending'}
                        </span>
                      </td>
                      <td>
                        <Link to={`/order/${order._id}`} style={styles.viewBtn}>
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px'
  },
  title: {
    fontSize: '32px',
    marginBottom: '30px'
  },
  profileContainer: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '30px'
  },
  profileInfo: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    height: 'fit-content'
  },
  ordersSection: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px'
  },
  ordersList: {
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  viewBtn: {
    display: 'inline-block',
    padding: '5px 15px',
    background: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '3px',
    fontSize: '14px'
  }
};

export default ProfilePage;