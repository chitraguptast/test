import { GoogleGenAI } from "@google/genai";

/**
 * This function communicates with the Gemini API to fetch a creative greeting.
 * In a larger application, this file would contain all your backend API calls.
 * @returns A promise that resolves to a string containing the new greeting.
 */
export async function getGreetingFromGemini(): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a creative, friendly, and short 'Hello World' style greeting. It can be in any language, but keep it uplifting.",
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching greeting from Gemini:", error);
    // Re-throw a more user-friendly error to be handled by the UI component.
    throw new Error('Failed to fetch a new greeting. Please check your connection or API key.');
  }
}
