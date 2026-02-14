
import { Product, Bill } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

export const mernService = {
  async getProducts(): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },
  
  async saveProduct(product: Product): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    return response.json();
  },

  async deleteProduct(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' });
  },

  async getBills(): Promise<Bill[]> {
    const response = await fetch(`${API_BASE_URL}/bills`);
    if (!response.ok) throw new Error('Failed to fetch bills');
    return response.json();
  },

  async saveBill(bill: Bill): Promise<Bill> {
    const response = await fetch(`${API_BASE_URL}/bills`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bill),
    });
    return response.json();
  }
};
