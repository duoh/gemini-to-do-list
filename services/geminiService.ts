import { GoogleGenAI, Type } from "@google/genai";

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Defines the expected JSON structure for the API response
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    tasks: {
      type: Type.ARRAY,
      description: "A list of actionable tasks to achieve the user's goal.",
      items: {
        type: Type.STRING,
        description: "A single, concise task."
      },
    },
  },
  required: ["tasks"],
};

/**
 * Generates a to-do list based on a user's goal using the Gemini API.
 * @param goal - The user's goal or objective.
 * @returns A promise that resolves to an array of task strings.
 */
export async function generateTodoList(goal: string): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following goal, create a concise to-do list with actionable steps. Goal: "${goal}"`,
      config: {
        systemInstruction: "You are a world-class productivity assistant. Your task is to break down a user's goal into a clear, actionable to-do list. The tasks should be short and to the point.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);
    
    if (parsedResponse && Array.isArray(parsedResponse.tasks)) {
      // Filter out any empty or non-string tasks
      return parsedResponse.tasks.filter((task: unknown) => typeof task === 'string' && task.trim() !== '');
    } else {
      throw new Error("Invalid response format from Gemini API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes("API key not valid")) {
       throw new Error("Your API key is not valid. Please check your configuration.");
    }
    throw new Error("Failed to generate to-do list. The AI model may be temporarily unavailable.");
  }
}
