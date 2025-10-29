import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function runChat(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent(prompt);
    const response = result.response;

    console.log("Gemini reply:", response.text());
    return response.text();
  } catch (err) {
    console.error("Error while calling Gemini API:", err);
    return "⚠️ Something went wrong. Try again.";
  }
}
