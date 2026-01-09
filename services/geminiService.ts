
import { GoogleGenAI } from "@google/genai";

export async function askCareerAssistant(prompt: string, history: { role: string, content: string }[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `
    You are a professional Career Mentor specializing in MCA (Master of Computer Applications) roadmaps for 2026.
    Your focus is on Machine Learning, Deep Learning, Generative AI, and software engineering foundations.
    Provide concise, actionable advice. If asked about the roadmap, refer to standard 4-semester structures.
    Always encourage the user and suggest specific projects or resources.
    Format your responses in Markdown for readability.
  `;

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    // Note: sendMessage only accepts message string
    const response = await chat.sendMessage({ 
      message: prompt 
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error communicating with AI. Please check your API configuration.";
  }
}
