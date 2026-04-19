import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const geminiService = {
  async generateReply(customerMessage: string, context: string) {
    try {
      if (!process.env.GEMINI_API_KEY) return "AI key not configured for real suggestions.";
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a helpful AI customer support agent for Zenith SaaS. 
        Context: ${context}
        Customer: ${customerMessage}
        Generate a professional, concise, and empathetic reply.`,
        config: {
          temperature: 0.7,
        }
      });
      return response.text || "I'm sorry, I couldn't generate a reply right now.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm seeing some issues generating a reply. Please try again.";
    }
  },
  
  async summarizeConversation(messages: { role: string, text: string }[]) {
    try {
      if (!process.env.GEMINI_API_KEY) return "Simulation mode: Key missing.";
      
      const history = messages.map(m => `${m.role}: ${m.text}`).join('\n');
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Summarize this customer support conversation in 2-3 bullet points:
        ${history}`,
      });
      return response.text || "No summary available.";
    } catch (error) {
      return "Summary failed.";
    }
  }
};
