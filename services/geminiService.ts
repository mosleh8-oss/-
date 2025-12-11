import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

export const generateLovePoem = async (name: string): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key not found, returning static poem.");
    return `秋风起兮云飞扬，\n敏慧佳人婉清扬。\n愿得一心人，\n白首不相离。`;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a very short, romantic, 4-line poem in Chinese specifically for a girl named "${name}". 
      Focus on the characters in her name if possible (Autumn/Sensitive/Clever). 
      Make it sweet and touching. Just return the poem text.`,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `遇见你是最美丽的意外，\n秋天的风带不走我的思念，\n敏锐的心只为你跳动，\n爱你，是我做过最好的事。`;
  }
};