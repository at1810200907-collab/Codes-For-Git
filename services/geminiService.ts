
import { GoogleGenAI, Type } from "@google/genai";
import { NameAura } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeName = async (name: string): Promise<NameAura> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the name "${name}" and provide a creative "Identity Aura". Give it a personality description, a matching hex color code, a symbolic element (e.g. Ether, Solar, Deep Sea), and a short 3-5 word motto.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING },
          color: { type: Type.STRING },
          element: { type: Type.STRING },
          motto: { type: Type.STRING }
        },
        required: ["description", "color", "element", "motto"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return {
      description: "A mysterious and profound presence that defies simple definition.",
      color: "#ffffff",
      element: "Cosmos",
      motto: "Beyond the known."
    };
  }
};
