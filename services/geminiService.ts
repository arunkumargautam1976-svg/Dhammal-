
import { GoogleGenAI } from "@google/genai";
import { NewsArticle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function searchNews(query: string): Promise<{ text: string; sources: any[] }> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for the latest news in Hindi about: ${query}`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: "You are a professional Hindi news reporter. Provide a concise, factual summary of the latest news based on the query. Always write in Hindi.",
      },
    });

    return {
      text: response.text || "क्षमा करें, कोई जानकारी नहीं मिली।",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}

export async function getAiSummary(article: NewsArticle): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize this news article in 3 bullet points in Hindi: ${article.title} - ${article.content}`,
      config: {
        systemInstruction: "You are an expert news editor. Provide sharp, engaging summaries.",
      },
    });
    return response.text || "सारांश उपलब्ध नहीं है।";
  } catch (error) {
    return "सारांश लोड करने में विफल।";
  }
}
