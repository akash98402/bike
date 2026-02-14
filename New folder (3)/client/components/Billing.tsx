
import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  User as UserIcon, 
  Phone, 
  ShoppingCart, 
  AlertTriangle,
  FileText,
  Printer,
  ArrowLeft,
  Bike,
  CheckCircle2
} from 'lucide-react';
import { Product, BillItem, Bill, User } from '../types';

interface BillingProps {
  products: Product[];
  onSubmit: (bill: Bill) => void;
  companyInfo: User;
}

const Billing: React.FC<BillingProps> = ({ products, onSubmit, companyInfo }) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [items, setItems] = useState<BillItem[]>([]);
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastBill, setLastBill] = useState<Bill | null>(null);

  const subtotal = useMemo(() => items.reduce((acc, item) => acc + (item.price * item.quantity), 0), [items]);
  const gstAmount = useMemo(() => items.reduce((acc, item) => acc + (item.price * item.quantity * (item.gstRate / 100)), 0), [items]);
  const total = subtotal + gstAmount;

  const addItem = () => {
    const newItem: BillItem = {
      id: Math.random().toString(36).substr(2, 9),
      productId: '',
      name: '',
      quantity: 1,
      price: 0,
      gstRate: companyInfo.defaultGstRate || 0
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, updates: Partial<BillItem>) => {
    setItems(items.map(item => {
      if (item.id === id) {
        if (updates.productId) {
          const product = products.find(p => p.id === updates.productId);
          if (product) {
            return { 
              ...item, 
              ...updates, 
              name: product.name, 
              price: product.price, 
              gstRate: product.gstRate 
            };
          }
        }
        return { ...item, ...updates };
      }
      return item;
    }));
  };

  const handleSave = () => {
    if (!customerName || items.length === 0) return;
    
    const prefix = companyInfo.invoicePrefix || 'BL-';
    const newBill: Bill = {
      id: `${prefix}${Date.now().toString().slice(-6)}`,
      customerName,
      customerPhone,
      date: new Date().toISOString(),
      items,
      subtotal,
      gstAmount,
      total
    };
    setLastBill(newBill);
    onSubmit(newBill);
    setShowInvoice(true);
  };

  const resetForm = () => {
    setCustomerName('');
    setCustomerPhone('');
    setItems([]);
    setShowInvoice(false);
    setLastBill(null);
  };

  if (showInvoice && lastBill) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn mb-20">
        <header className="flex justify-between items-center print:hidden">
          <button onClick={resetForm} className="flex items-center gap-2 text-slate-600 font-bold hover:text-slate-900 transition-all">
            <ArrowLeft className="w-5 h-5" />
            New Bill
          </button>
          <button onClick={() => window.print()} className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 shadow-xl">
            <Printer className="w-5 h-5" />
            Print Invoice
          </button>
        </header>

        <div className="bg-white p-12 border border-slate-200 shadow-xl rounded-3xl print:border-none">
          <div className="flex justify-between items-start mb-12 border-b-4 border-slate-900 pb-8">
            <div className="flex items-center gap-4">
              <Bike className="w-12 h-12 text-slate-900" />
              <div>
                <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">{companyInfo.companyName}</h1>
                <p className="text-sm font-bold text-slate-500">{companyInfo.companyLocation}</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Invoice</h2>
              <p className="text-sm font-black text-slate-500"># {lastBill.id}</p>
            </div>
          </div>

          <table className="w-full mb-12">
            <thead>
              <tr className="bg-slate-50 border-y-2 border-slate-900">
                <th className="px-4 py-4 text-left font-black uppercase tracking-widest text-xs">Part Name</th>
                <th className="px-4 py-4 text-center font-black uppercase tracking-widest text-xs">Qty</th>
                <th className="px-4 py-4 text-right font-black uppercase tracking-widest text-xs">Price</th>
                <th className="px-4 py-4 text-right font-black uppercase tracking-widest text-xs">Total</th>
              </tr>
            </thead>
            <tbody>
              {lastBill.items.map((item, idx) => (
                <tr key={idx} className="border-b">
                  <td className="px-4 py-4 font-bold">{item.name}</td>
                  <td className="px-4 py-4 text-center">{item.quantity}</td>
                  <td className="px-4 py-4 text-right">₹{item.price.toFixed(2)}</td>
                  <td className="px-4 py-4 text-right font-black">₹{(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between font-bold text-slate-500">
                <span>Subtotal:</span>
                <span>₹{lastBill.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-500">
                <span>GST:</span>
                <span>₹{lastBill.gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-black text-2xl border-t-2 border-slate-900 pt-2">
                <span>Total:</span>
                <span>₹{lastBill.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn pb-20">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Generate Billing</h2>
          <p className="text-slate-600">Create professional tax invoices</p>
        </div>
        <button onClick={handleSave} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl">
          Finalize & Save
        </button>
      </header>

      <div className="bg-white p-8 rounded-3xl border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
           <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer Name"
            className="px-5 py-4 border-2 border-slate-100 rounded-2xl font-bold"
          />
          <input
            type="tel"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="Customer Phone"
            className="px-5 py-4 border-2 border-slate-100 rounded-2xl font-bold"
          />
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-4 gap-4 items-center bg-slate-50 p-6 rounded-2xl">
              <select
                value={item.productId}
                onChange={(e) => updateItem(item.id, { productId: e.target.value })}
                className="col-span-2 px-4 py-3 border-2 border-slate-100 rounded-xl font-bold"
              >
                <option value="">Select Part</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => updateItem(item.id, { quantity: parseInt(e.target.value) || 1 })}
                className="px-4 py-3 border-2 border-slate-100 rounded-xl font-bold"
              />
              <button onClick={() => removeItem(item.id)} className="text-red-500 flex justify-center"><Trash2/></button>
            </div>
          ))}
          <button onClick={addItem} className="w-full py-4 border-2 border-dashed border-slate-200 text-slate-400 font-bold rounded-2xl">+ Add Item</button>
        </div>
      </div>
    </div>
  );
};

export default Billing;
