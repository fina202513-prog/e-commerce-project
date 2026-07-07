import axios from 'axios';
import config from '../config';

const API_URL = `${config.API_URL}/checkout`;

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

export const checkoutService = {
  placeOrder: async (shippingAddress) => {
    const response = await axios.post(API_URL, { 
      shippingAddress,
      paymentMethod: 'Cash on Delivery' 
    }, getAuthHeader());
    return response.data;
  },
  
  getCheckoutSummary: async () => {
    const response = await axios.get(`${API_URL}/summary`, getAuthHeader());
    return response.data;
  }
};