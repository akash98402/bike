
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Package, 
  Plus,
  Edit2,
  Trash2,
  X
} from 'lucide-react';
import { Product } from '../types';

interface InventoryProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateStock: (id: string, newStock: number) => void;
  onDeleteProduct: (id: string) => void;
}

const Inventory: React.FC<InventoryProps> = ({ products, onAddProduct, onUpdateStock, onDeleteProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'General',
    price: 0,
    stock: 0,
    minThreshold: 5,
    gstRate: 18
  });

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    onAddProduct({
      ...newProduct as Product,
      id: Math.random().toString(36).substr(2, 9)
    });
    setIsModalOpen(false);
    setNewProduct({ name: '', category: 'General', price: 0, stock: 0, minThreshold: 5, gstRate: 18 });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Stock Management</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold shadow-xl"
        >
          Add New Part
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-black uppercase text-xs">Name</th>
              <th className="px-6 py-4 font-black uppercase text-xs">Stock</th>
              <th className="px-6 py-4 font-black uppercase text-xs">Price</th>
              <th className="px-6 py-4 font-black uppercase text-xs text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredProducts.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-4 font-bold">{p.name}</td>
                <td className={`px-6 py-4 font-black ${p.stock <= p.minThreshold ? 'text-red-500' : 'text-emerald-500'}`}>{p.stock}</td>
                <td className="px-6 py-4">₹{p.price}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => onDeleteProduct(p.id)} className="text-red-300 hover:text-red-600"><Trash2/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-black mb-6">Add Part</h3>
            <input 
              placeholder="Name" 
              className="w-full mb-4 px-4 py-3 border rounded-xl"
              value={newProduct.name}
              onChange={e => setNewProduct({...newProduct, name: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="Price" 
              className="w-full mb-4 px-4 py-3 border rounded-xl"
              value={newProduct.price}
              onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
            />
            <div className="flex gap-4">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-slate-100 rounded-xl font-bold">Cancel</button>
              <button onClick={handleAddProduct} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
