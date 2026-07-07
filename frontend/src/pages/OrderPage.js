import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import config from '../config';

const OrderPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchOrder();
  }, [id]);
  
  const fetchOrder = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${config.API_URL}/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(response.data);
    } catch (error) {
      console.error('Failed to fetch order', error);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <div style={styles.loading}>Loading order...</div>;
  if (!order) return <div style={styles.error}>Order not found</div>;
  
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Order #{order._id.slice(-8)}</h1>
      
      <div style={styles.orderContainer}>
        <div style={styles.orderInfo}>
          <div style={styles.section}>
            <h3>Shipping Information</h3>
            <p><strong>Address:</strong> {order.shippingAddress.street}, {order.shippingAddress.city}</p>
            <p><strong>Status:</strong> 
              <span style={{...styles.status, 
                backgroundColor: order.isDelivered ? '#d4edda' : '#fff3cd',
                color: order.isDelivered ? '#155724' : '#856404'
              }}>
                {order.isDelivered ? ' Delivered' : ' Not Delivered'}
              </span>
            </p>
          </div>
          
          <div style={styles.section}>
            <h3>Payment Information</h3>
            <p><strong>Method:</strong> {order.paymentMethod}</p>
            <p><strong>Status:</strong>
              <span style={{...styles.status,
                backgroundColor: order.isPaid ? '#d4edda' : '#fff3cd',
                color: order.isPaid ? '#155724' : '#856404'
              }}>
                {order.isPaid ? ' Paid' : ' Not Paid'}
              </span>
            </p>
          </div>
          
          <div style={styles.section}>
            <h3>Order Items</h3>
            {order.orderItems.map((item, index) => (
              <div key={index} style={styles.orderItem}>
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div style={styles.total}>
              <strong>Total: ${order.totalPrice.toFixed(2)}</strong>
            </div>
          </div>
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
  orderContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '20px'
  },
  orderInfo: {
    background: 'white',
    borderRadius: '10px',
    padding: '20px'
  },
  section: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #eee'
  },
  status: {
    display: 'inline-block',
    padding: '5px 10px',
    borderRadius: '5px',
    marginLeft: '10px'
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0'
  },
  total: {
    textAlign: 'right',
    marginTop: '20px',
    fontSize: '18px'
  },
  loading: {
    textAlign: 'center',
    padding: '50px'
  },
  error: {
    textAlign: 'center',
    padding: '50px',
    color: 'red'
  }
};

export default OrderPage;