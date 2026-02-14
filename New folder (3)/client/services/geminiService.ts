
import { GoogleGenAI, Type } from "@google/genai";
import { Bill, Product, StockLog, User } from "../types";

export interface AiAnalysisResult {
  billingValidation: string;
  stockStatus: string;
  lowStockAlerts: string;
  restockingRecommendations: string;
  salesAnalysis: string;
  salesPrediction: string;
  gstGuidance: string;
  chatbotResponse: string;
  invoiceSummary: string;
  loginValidationStatus: string;
  uiAuditStatus: string;
  registrationStatus: string;
  userDataStorageStatus: string;
  settingsStatus: string;
}

export const getAiAnalysis = async (
  userQuestion: string,
  currentBill: Partial<Bill>,
  products: Product[],
  billingHistory: Bill[],
  stockHistory: StockLog[],
  user: User
): Promise<AiAnalysisResult> => {
  // Use the API key from environment variables
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

  const systemInstruction = `
    You are an expert AI business auditor for "Bike Ledgers", an Indian spare parts billing system.
    Company: ${user.companyName}
    Location: ${user.companyLocation}
    
    Task:
    1. Analyze stock levels (Thresholds vs Current).
    2. Provide GST compliance advice.
    3. Generate sales forecasts based on provided history.
    
    Response format: Must be pure JSON.
  `;

  const context = {
    inventory: products.map(p => ({ name: p.name, stock: p.stock, min: p.minThreshold })),
    historyCount: billingHistory.length,
    recentTotal: billingHistory.slice(0, 5).reduce((sum, b) => sum + b.total, 0)
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Business context: ${JSON.stringify(context)}. User query: ${userQuestion || "General Audit"}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            billingValidation: { type: Type.STRING },
            stockStatus: { type: Type.STRING },
            lowStockAlerts: { type: Type.STRING },
            restockingRecommendations: { type: Type.STRING },
            salesAnalysis: { type: Type.STRING },
            salesPrediction: { type: Type.STRING },
            gstGuidance: { type: Type.STRING },
            chatbotResponse: { type: Type.STRING },
            invoiceSummary: { type: Type.STRING },
            loginValidationStatus: { type: Type.STRING },
            uiAuditStatus: { type: Type.STRING },
            registrationStatus: { type: Type.STRING },
            userDataStorageStatus: { type: Type.STRING },
            settingsStatus: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini AI error:", error);
    throw error;
  }
};
