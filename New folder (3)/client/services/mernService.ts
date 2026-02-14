
import { Product, Bill } from '../types';

// Standard relative path - Vercel will handle the routing via vercel.json
const API_BASE_URL = '/api';

export const mernService = {
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'API Error: Unable to fetch products');
      }
      return await response.json();
    } catch (error) {
      console.error('MERN Service GetProducts Error:', error);
      throw error;
    }
  },
  
  async saveProduct(product: Partial<Product>): Promise<Product> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to save product');
      }
      return await response.json();
    } catch (error) {
      console.error('MERN Service SaveProduct Error:', error);
      throw error;
    }
  },

  async deleteProduct(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete product');
    } catch (error) {
      console.error('MERN Service DeleteProduct Error:', error);
      throw error;
    }
  },

  async getBills(): Promise<Bill[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/bills`);
      if (!response.ok) throw new Error('API Error: Unable to fetch bills');
      return await response.json();
    } catch (error) {
      console.error('MERN Service GetBills Error:', error);
      throw error;
    }
  },

  async saveBill(bill: Bill): Promise<Bill> {
    try {
      const response = await fetch(`${API_BASE_URL}/bills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bill),
      });
      if (!response.ok) throw new Error('Failed to save bill');
      return await response.json();
    } catch (error) {
      console.error('MERN Service SaveBill Error:', error);
      throw error;
    }
  }
};
