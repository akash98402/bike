
import React from 'react';
import { FileText, Trash2, Calendar, User } from 'lucide-react';
import { Bill } from '../types';

interface HistoryProps {
  bills: Bill[];
  onDeleteBill: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ bills, onDeleteBill }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <h2 className="text-3xl font-bold">Billing History</h2>
      <div className="space-y-4">
        {bills.map(bill => (
          <div key={bill.id} className="bg-white p-6 rounded-2xl border flex justify-between items-center shadow-sm">
            <div>
              <p className="font-black text-slate-900">{bill.id}</p>
              <div className="flex gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><User size={14}/> {bill.customerName}</span>
                <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(bill.date).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="text-right flex items-center gap-6">
              <p className="text-xl font-black text-indigo-600">₹{bill.total.toFixed(2)}</p>
              <button className="text-slate-300 hover:text-red-500"><Trash2/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
