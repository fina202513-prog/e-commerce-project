import axios from 'axios';
import config from '../config';

const API_URL = `${config.API_URL}/products`;

export const productService = {
  getAllProducts: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters).toString();
      const url = params ? `${API_URL}?${params}` : API_URL;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  getProductById: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  getTopSelling: async () => {
    const response = await axios.get(`${API_URL}/filter/top-selling`);
    return response.data;
  },

  getOffers: async () => {
    const response = await axios.get(`${API_URL}/filter/offers`);
    return response.data;
  }
};