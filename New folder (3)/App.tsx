
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Billing from './components/Billing';
import Inventory from './components/Inventory';
import History from './components/History';
import AiAssistant from './components/AiAssistant';
import Login from './components/Login';
import Settings from './components/Settings';
import { ViewType, Product, Bill, StockLog, User } from './types';
import { mernService } from './services/mernService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [stockHistory, setStockHistory] = useState<StockLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data from local MERN backend
  useEffect(() => {
    const fetchData = async () => {
      if (!user) {
        // Just for demo, try to load a cached user from localstorage
        const cachedUser = localStorage.getItem('bl_active_user');
        if (cachedUser) setUser(JSON.parse(cachedUser));
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const [fetchedProducts, fetchedBills] = await Promise.all([
          mernService.getProducts(),
          mernService.getBills()
        ]);
        setProducts(fetchedProducts);
        setBills(fetchedBills);
      } catch (err) {
        console.error("Backend connection failed", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('bl_active_user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('bl_active_user');
    setCurrentView('dashboard');
  };

  const handleAddProduct = async (newProduct: Product) => {
    const saved = await mernService.saveProduct(newProduct);
    setProducts([saved, ...products]);
  };

  const handleDeleteProduct = async (productId: string) => {
    await mernService.deleteProduct(productId);
    setProducts(products.filter(p => p.id !== productId));
  };

  const handleBillSubmit = async (newBill: Bill) => {
    const saved = await mernService.saveBill(newBill);
    setBills([saved, ...bills]);
    
    // Refresh products to show updated stock
    const updatedProducts = await mernService.getProducts();
    setProducts(updatedProducts);
  };

  if (!user) {
    return (
      <Login 
        onLogin={handleLogin} 
        onRegister={(u) => handleLogin(u)} 
        onResetPassword={() => {}} 
        registeredUsers={[]} 
      />
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-slate-900 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
          <p className="font-black text-slate-900 uppercase tracking-widest text-xs">Syncing MERN Ledger...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView} user={user}>
      {currentView === 'dashboard' && <Dashboard bills={bills} products={products} />}
      {currentView === 'billing' && <Billing products={products} onSubmit={handleBillSubmit} companyInfo={user} />}
      {currentView === 'inventory' && <Inventory products={products} onAddProduct={handleAddProduct} onUpdateStock={() => {}} onDeleteProduct={handleDeleteProduct} />}
      {currentView === 'history' && <History bills={bills} onDeleteBill={() => {}} />}
      {currentView === 'ai' && <AiAssistant products={products} bills={bills} stockHistory={stockHistory} user={user} />}
      {currentView === 'settings' && <Settings user={user} onUpdateUser={setUser} onLogout={handleLogout} />}
    </Layout>
  );
};

export default App;
