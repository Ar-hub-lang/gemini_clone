import { GoogleGenAI } from "@google/genai";

// 1. Setup your API Key
const apiKey = "AIzaSyCAlgfqo8W43Wd8FKCsAeW-NV0zPqgu6FI";
const ai = new GoogleGenAI({ apiKey });

/**
 * Main function to get AI response.
 * Uses the latest stable model 'gemini-2.0-flash'.
 */
async function getAIResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      // We use the full model path to prevent 404 errors
      model: "gemini-2.0-flash", 
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    // Extracting response text
    return response.text;

  } catch (error) {
    // If you get a 404 again, this block will print your available models
    console.error("API Error:", error.message);
    
    if (error.message.includes("404")) {
      console.log("--- TROUBLESHOOTING: Checking available models for your key ---");
      try {
        const models = await ai.models.list();
        console.log("Your key can access these models:");
        for await (const m of models) {
          console.log(` - ${m.name}`);
        }
      } catch (listError) {
        console.error("Could not list models:", listError.message);
      }
    }
    
    return "Failed to get response from AI.";
  }
}

// Example usage
const result = await getAIResponse("Explain AI in 5 words.");
console.log("Result:", result);

export default getAIResponse;