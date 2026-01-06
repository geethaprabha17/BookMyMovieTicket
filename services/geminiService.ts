
import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from "../types";

// Initialize with process.env.API_KEY directly as a named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIRecommendations = async (userPreference: string): Promise<AIRecommendation[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User preference: "${userPreference}". Suggest 3 movie titles that fit this mood. Use standard cinema titles even if they aren't in my specific local list.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              movieTitle: { type: Type.STRING },
              reason: { type: Type.STRING },
              matchPercentage: { type: Type.NUMBER }
            },
            required: ["movieTitle", "reason", "matchPercentage"]
          }
        }
      }
    });

    // Access the text property directly on GenerateContentResponse
    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    return [];
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
};

export const getMovieSummary = async (movieTitle: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Explain why someone would enjoy the movie "${movieTitle}" in 2 short sentences.`,
    });
    // Access the text property directly on GenerateContentResponse
    return response.text || "No summary available.";
  } catch (error) {
    return "Failed to fetch AI insights.";
  }
};
