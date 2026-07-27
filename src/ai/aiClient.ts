import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateContent(prompt: string): Promise<string> {
  try {
    const response = ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return (await response).text ?? "";
  } catch (error) {
    console.log("Gemini API Error: ", error);
    throw new Error("Failed to generate AI response.");
  }
}
