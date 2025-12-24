
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async explainConcept(concept: string, language: 'de' | 'ka'): Promise<string> {
    const prompt = `Explain the following German traffic rule/concept: "${concept}". 
    Provide the explanation in ${language === 'de' ? 'German' : 'Georgian'}. 
    Focus on practical driving exam requirements in Germany. Keep it concise and friendly.`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "Sorry, I couldn't generate an explanation right now.";
    } catch (error) {
      console.error("AI Explanation error:", error);
      return "An error occurred while contacting the AI tutor.";
    }
  }

  async translateAndAnalyze(text: string): Promise<{ translation: string; tips: string }> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Translate this German traffic question to Georgian and provide a tip for the exam: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            translation: { type: Type.STRING },
            tips: { type: Type.STRING }
          },
          required: ["translation", "tips"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  }
}

export const gemini = new GeminiService();
