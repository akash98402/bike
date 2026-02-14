
import React, { useState } from 'react';
import { Building, Save, LogOut, CheckCircle2 } from 'lucide-react';
import { User } from '../types';

interface SettingsProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser, onLogout }) => {
  const [formData, setFormData] = useState<User>({...user});
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl space-y-8 animate-fadeIn">
      <header className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Settings</h2>
        {isSaved && <div className="text-emerald-500 font-bold flex items-center gap-2"><CheckCircle2/> Saved</div>}
      </header>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-8 rounded-3xl border space-y-4">
          <input 
            className="w-full px-5 py-3 border-2 rounded-xl font-bold" 
            value={formData.companyName}
            onChange={e => setFormData({...formData, companyName: e.target.value})}
            placeholder="Company Name"
          />
          <input 
            className="w-full px-5 py-3 border-2 rounded-xl font-bold" 
            value={formData.companyLocation}
            onChange={e => setFormData({...formData, companyLocation: e.target.value})}
            placeholder="Location"
          />
        </div>
        <div className="flex gap-4">
          <button type="submit" className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-lg">Save All</button>
          <button type="button" onClick={onLogout} className="px-8 py-4 bg-red-50 text-red-600 rounded-2xl font-black">Logout</button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
