import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getTintRecommendation = async (vehicleInfo: string, userNeeds: string) => {
  const prompt = `
    You are an expert automotive window tint consultant for "Utah Elite Tint & Detail".
    The user is asking about tinting for their vehicle: ${vehicleInfo}.
    Their specific needs/questions: ${userNeeds}.
    
    Context:
    - Utah Legal Tint Limits: Front side windows must allow at least 43% light. Back side and rear windows can be any darkness (limousine tint allowed).
    - We offer: 
      - Carbon Tint (Standard UV protection, no signal interference)
      - Ceramic Tint (Premium heat rejection, superior clarity, high UV protection)
      - IR Ceramic (Ultimate heat rejection, blocks 99% of infrared rays)
    - We serve Utah (Salt Lake City, Provo, Ogden, etc.).
    - We offer mobile services and in-shop services.
    
    Provide a professional, helpful recommendation. Suggest a specific tint level (e.g., 35% for front to stay safe, 5% or 20% for rear).
    Always encourage them to book a session.
    Keep it concise and premium.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
    });
    return response.text || "I'm sorry, I'm having trouble connecting right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please feel free to call us or use our booking form!";
  }
};

export const chatWithAI = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "You are the AI Assistant for 'Utah Elite Tint & Detail'. You help customers with window tinting, detailing, and ceramic coating questions. You are professional, premium, and focused on converting visitors into bookings. You know Utah tint laws (43% VLT for front windows).",
    },
    history: history.map(h => ({
      role: h.role === 'model' ? 'model' : 'user',
      parts: h.parts
    }))
  });

  try {
    const response = await chat.sendMessage({ message });
    return response.text || "I'm here to help!";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm here to help! What can I tell you about our premium tinting and detailing services?";
  }
};
