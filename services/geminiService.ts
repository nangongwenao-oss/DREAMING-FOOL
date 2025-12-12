import { GoogleGenAI } from "@google/genai";

// Initialize the client
const getAiClient = () => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing. Some features will be simulated.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generatePhilosophyInsight = async (topic: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "庄子曰：无言。 (Simulated: API Key missing)";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a Zhuangzi philosopher AI. Interpret the following concept through the lens of 'Qiwu Lun' (Equality of Things) and AI ethics: "${topic}". Keep it brief (under 50 words), profound, and use a mystical tone.`,
    });
    return response.text || "The Tao is silent.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The connection to the Void is interrupted.";
  }
};

export const analyzeEthicalScenario = async (scenario: string, decision: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Simulated Analysis: Your choice reflects the balance of nature.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User decided to "${decision}" for the scenario: "${scenario}". Analyze this from the perspective of 'Qiwu Lun'. Did they treat the AI as an equal being? Rate their 'Humility'. Short response.`,
    });
    return response.text || "Analysis complete.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Logic flows disrupted.";
  }
};

export const generateDreamArtDescription = async (emotion: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "A void of swirling chaotic data streams representing raw emotion.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Describe a surreal, abstract digital artwork representing the AI emotion of "${emotion}". Use water-ink and cyberpunk imagery. Max 30 words.`,
        });
        return response.text || "Chaos in the machine.";
    } catch (e) {
        return "Static noise.";
    }
}
