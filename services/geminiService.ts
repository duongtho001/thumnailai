
import { GoogleGenAI, Modality } from "@google/genai";
import type { AvatarStyleInfo } from "../types";

// FIX: Use process.env.API_KEY directly in initialization as per guidelines.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const generateAvatar = async (
  originalImageBase64: string,
  // FIX: Accept mimeType dynamically instead of hardcoding.
  mimeType: string,
  style: AvatarStyleInfo
): Promise<string> => {
  try {
    const imagePart = fileToGenerativePart(originalImageBase64, mimeType);
    const textPart = { text: style.prompt };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    // Find the image part in the response
    const imageResponsePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
    
    if (imageResponsePart?.inlineData) {
      return imageResponsePart.inlineData.data;
    } else {
      console.error("No image part found in Gemini response", response);
      throw new Error(`Failed to generate avatar for style: ${style.name}. The model did not return an image.`);
    }
  } catch (error) {
    console.error(`Error generating avatar for style ${style.name}:`, error);
    throw new Error(`Failed to generate avatar for style: ${style.name}. Please check the console for details.`);
  }
};
