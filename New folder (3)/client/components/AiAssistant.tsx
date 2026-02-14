
import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Bot, User as UserIcon, Loader2, RefreshCw } from 'lucide-react';
import { getAiAnalysis, AiAnalysisResult } from '../services/geminiService';
import { Bill, Product, StockLog, User } from '../types';

interface AiAssistantProps {
  products: Product[];
  bills: Bill[];
  stockHistory: StockLog[];
  user: User;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ products, bills, stockHistory, user }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AiAnalysisResult | null>(null);

  const runAnalysis = async () => {
    setIsLoading(true);
    try {
      const result = await getAiAnalysis("", {}, products, bills, stockHistory, user);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex justify-between items-center">
        <h2 className="text-3xl font-bold flex items-center gap-3"><Sparkles/> AI Insights</h2>
        <button onClick={runAnalysis} className="p-3 border rounded-xl bg-white hover:bg-slate-50 shadow-sm"><RefreshCw className={isLoading ? 'animate-spin' : ''}/></button>
      </header>

      {analysis ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border">
            <h4 className="font-black mb-2 uppercase text-xs text-indigo-600">Inventory Analysis</h4>
            <p className="font-bold text-slate-700">{analysis.stockStatus}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border">
            <h4 className="font-black mb-2 uppercase text-xs text-emerald-600">Tax & Billing</h4>
            <p className="font-bold text-slate-700">{analysis.billingValidation}</p>
          </div>
        </div>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed rounded-3xl bg-slate-50">
          <button onClick={runAnalysis} className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold">Run Diagnostic</button>
        </div>
      )}
    </div>
  );
};

export default AiAssistant;
