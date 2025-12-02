import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize specific model for quick text tasks
const getAiClient = () => {
    if (!apiKey) {
        console.warn("API Key is missing. Smart features will be disabled.");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

/**
 * Generates 3 simple, polite, short reply suggestions based on the last message.
 * This helps elderly users communicate without typing.
 */
export const generateSmartReplies = async (incomingMessage: string): Promise<string[]> => {
    const ai = getAiClient();
    if (!ai) return ["了解です", "ありがとう", "後で連絡します"];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `
                You are a helpful assistant for an elderly Japanese person.
                Based on the received message: "${incomingMessage}",
                Generate 3 short, polite, and natural Japanese reply options.
                Each reply should be 10 characters or less.
                Return ONLY the 3 replies separated by commas, no other text.
                Example output: 了解です,ありがとう,元気です
            `,
        });

        const text = response.text || "";
        const replies = text.split(',').map(s => s.trim()).filter(s => s.length > 0);
        
        return replies.length > 0 ? replies.slice(0, 3) : ["了解です", "ありがとう", "電話します"];
    } catch (error) {
        console.error("Gemini Error:", error);
        return ["了解です", "ありがとう", "後で連絡します"];
    }
};
