// import { GoogleGenAI } from "@google/genai";
// import dotenv from "dotenv";

// dotenv.config();

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY!,
// });

// export async function generateContent(prompt: string): Promise<string> {
//   try {
//     const response = ai.models.generateContent({
//       model: "gemini-2.5-flash",
//       contents: prompt,
//     });

//     return (await response).text ?? "";
//   } catch (error) {
//     console.log("Gemini API Error: ", error);
//     throw new Error("Failed to generate AI response.");
//   }
// }


import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateContent(prompt: string): Promise<string> {

  const maxRetries = 5;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {

    try {

      console.log(
        `\n🤖 Gemini API request - Attempt ${attempt}/${maxRetries}`
      );

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      console.log("✅ Gemini response received.");

      return response.text ?? "";

    } catch (error: any) {

      console.error(
        `❌ Gemini API Error on attempt ${attempt}:`,
        error?.message || error
      );

      const errorMessage = String(
        error?.message || error
      ).toLowerCase();

      const isTemporaryError =
        errorMessage.includes("503") ||
        errorMessage.includes("service unavailable") ||
        errorMessage.includes("high demand") ||
        errorMessage.includes("429") ||
        errorMessage.includes("rate limit") ||
        errorMessage.includes("resource exhausted");

      // If this is not a temporary error, stop immediately.
      if (!isTemporaryError) {
        throw new Error("Failed to generate AI response.");
      }

      // If this was the final attempt, stop.
      if (attempt === maxRetries) {
        console.error(
          "\n❌ Gemini API unavailable after all retry attempts."
        );

        throw new Error(
          "Gemini API unavailable after multiple retry attempts."
        );
      }

      // Exponential backoff:
      // Attempt 1 → 2 seconds
      // Attempt 2 → 4 seconds
      // Attempt 3 → 8 seconds
      // Attempt 4 → 16 seconds
      const delay = 2000 * Math.pow(2, attempt - 1);

      console.log(
        `⏳ Gemini temporarily unavailable. Retrying in ${
          delay / 1000
        } seconds...`
      );

      await new Promise(resolve =>
        setTimeout(resolve, delay)
      );
    }
  }

  throw new Error("Failed to generate AI response.");
}
