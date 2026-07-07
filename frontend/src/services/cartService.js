import axios from 'axios';
import config from '../config';

const API_URL = `${config.API_URL}/cart`;

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  console.log('Token being sent:', token ? token.substring(0, 30) + '...' : 'NO TOKEN');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

export const cartService = {
  getCart: async () => {
    try {
      const response = await axios.get(API_URL, getAuthHeader());
      console.log('Cart response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching cart:', error);
      if (error.response?.status === 401) {
        return { items: [] };
      }
      throw error;
    }
  },

  addToCart: async (productId, quantity = 1) => {
    const response = await axios.post(`${API_URL}/add`, { productId, quantity }, getAuthHeader());
    return response.data;
  },

  removeFromCart: async (productId) => {
    const response = await axios.post(`${API_URL}/remove`, { productId }, getAuthHeader());
    return response.data;
  },

  updateQuantity: async (productId, quantity) => {
    const response = await axios.put(`${API_URL}/update`, { productId, quantity }, getAuthHeader());
    return response.data;
  },

  clearCart: async () => {
    const response = await axios.delete(`${API_URL}/clear`, getAuthHeader());
    return response.data;
  }
};