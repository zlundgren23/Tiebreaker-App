import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  title: string;
  summary: string;
  pros?: string[];
  cons?: string[];
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  comparison?: {
    headers: string[];
    rows: { label: string; values: string[] }[];
  };
}

export type AnalysisType = 'pros-cons' | 'swot' | 'comparison' | 'all';

export async function analyzeDecision(decision: string, type: AnalysisType = 'all'): Promise<AnalysisResult> {
  const typePrompts = {
    'pros-cons': 'Provide ONLY a detailed list of pros and cons. Do not include SWOT or comparison tables.',
    'swot': 'Provide ONLY a SWOT analysis (Strengths, Weaknesses, Opportunities, Threats). Do not include pros/cons lists or comparison tables.',
    'comparison': 'Provide ONLY a comparison table. Do not include pros/cons lists or SWOT analysis.',
    'all': 'Provide a full analysis including pros and cons, SWOT analysis, and a comparison table.'
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following decision: "${decision}". 
    
    Instructions:
    1. Provide a clear title for the decision.
    2. Provide a brief summary of the situation.
    3. ${typePrompts[type]}
    
    Strictly follow the requested analysis type. If a specific type is requested (not 'all'), omit the fields for other types from the JSON response.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } },
          swot: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
              threats: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["strengths", "weaknesses", "opportunities", "threats"],
          },
          comparison: {
            type: Type.OBJECT,
            properties: {
              headers: { type: Type.ARRAY, items: { type: Type.STRING } },
              rows: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    values: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["label", "values"],
                },
              },
            },
            required: ["headers", "rows"],
          },
        },
        required: ["title", "summary"],
      },
    },
  });

  return JSON.parse(response.text);
}
