
import React, { useState } from 'react';
import { Bike, Mail, Lock, Building, MapPin, ArrowRight, ShieldCheck, UserPlus, LogIn, KeyRound, AlertCircle } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onRegister: (user: User) => void;
  onResetPassword: (email: string) => void;
  registeredUsers: User[];
}

const Login: React.FC<LoginProps> = ({ onLogin, onRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDemoLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ 
      email, 
      companyName: 'Moto Workshop', 
      companyLocation: 'Bangalore, KA',
      defaultGstRate: 18,
      invoicePrefix: 'INV-'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border">
        <div className="text-center mb-8">
          <Bike className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
          <h1 className="text-2xl font-black uppercase tracking-tighter">Bike Ledgers</h1>
        </div>
        <form onSubmit={handleDemoLogin} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full px-5 py-4 border-2 rounded-2xl font-bold"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full px-5 py-4 border-2 rounded-2xl font-bold"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs">Login to Ledger</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
