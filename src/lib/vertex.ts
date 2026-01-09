import { getVertexAI, getGenerativeModel } from "firebase/vertexai-preview";
import { app } from "./firebase";
import { SYSTEM_PROMPT } from "./prompts";

// Fallback for demo mode if config is missing (specifically project ID)
const isDemoMode = !import.meta.env.VITE_FIREBASE_PROJECT_ID;

let model: any = null;

try {
  if (!isDemoMode && app) {
    console.log("Initializing Vertex AI from shared app...");
    const vertexAI = getVertexAI(app);
    model = getGenerativeModel(vertexAI, { model: "gemini-2.0-flash-exp" });
    console.log("Model initialized successfully.");
  }
} catch (error) {
  console.error("CRITICAL: Failed to initialize Firebase/Vertex AI. Falling back to Demo Mode.", error);
}

export async function generateTranscript(shorthand: string): Promise<string> {
  // Demo Mode or Fallback
  if (isDemoMode || !model) {
    console.warn("Generating transcript in DEMO MODE (Mock Response)");
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    return `[DEMO TRANSCRIPT for: "${shorthand}"]\n\n` +
      `IN THE HIGH COURT OF JUDICATURE AT BOMBAY\n` +
      `CRIMINAL APPELLATE JURISDICTION\n\n` +
      `The accused was present. The advocate argued for the bail application. The court heard the matter.\n\n` +
      `I hereby declare that this transcript is an accurate conversion of the shorthand notes provided, to the best of my ability and professional judgment.`;
  }

  try {
    console.log("Generating transcript using Vertex AI...");
    const prompt = `
      ${SYSTEM_PROMPT}
      
      Input Shorthand:
      ${shorthand}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log("Transcript generated successfully.");
    return text;
  } catch (error) {
    console.error("Vertex AI Error:", error);
    throw new Error("Failed to generate transcript. Please check console.");
  }
}
