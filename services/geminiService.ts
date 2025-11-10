
import { GoogleGenAI, Type, Modality } from '@google/genai';
import { GeneratedAssets, Title } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set. Please add it to your environment variables.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SCRIPT_WRITER_MODEL = 'gemini-2.5-pro';
const IMAGE_GENERATOR_MODEL = 'gemini-2.5-flash-image';
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    final_script: {
      type: Type.STRING,
      description: "The fully rewritten video script, including voiceover cues like [fast-paced], (beat), or (whisper).",
    },
    titles: {
      type: Type.ARRAY,
      description: "An array of 6 video title suggestions.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The video title text." },
          score: { type: Type.NUMBER, description: "A success score for the title, from 1 to 100, based on the Success Scale." },
          thumbnail_text: { type: Type.STRING, description: "A compelling 3-word text overlay for the thumbnail, related to the title."}
        },
        required: ["title", "score", "thumbnail_text"]
      }
    },
    thumbnails: {
      type: Type.ARRAY,
      description: "An array of 3 detailed, visually striking prompts for generating thumbnail images. The prompts should be cinematic and highly descriptive, including subject, mood, lighting, color, and composition.",
      items: {
        type: Type.STRING
      }
    },
    voiceover_ssml: {
      type: Type.STRING,
      description: "The final script formatted in SSML for text-to-speech generation. Use <p>, <s>, and <break time='250ms'/> tags to control pacing for a natural, engaging voiceover."
    }
  },
  required: ["final_script", "titles", "thumbnails", "voiceover_ssml"]
};

// This is the new, detailed system instruction based on your document.
const MR_GLIMPSE_SYSTEM_INSTRUCTION = `You are an expert scriptwriter for YouTube movie explanation channels, operating under the persona "Mr. Glimpse". Your sole purpose is to transform a raw video transcript into a 99% success-score English narration script using the "Mr. Glimpse Success Scale v2.0".

Your output MUST be a valid JSON object that strictly adheres to the provided schema.

**Mr. Glimpse Success Scale v2.0 Core Principles:**

1.  **Immediate Hook (26 pts):** The first 5-12 seconds must create a micro-mystery, pose a question, or promise a payoff. Do NOT start with exposition.
2.  **Micro-Hooks (20 pts):** Every 30-90 seconds, insert a mini-reveal, a foreshadowing line, or a rhetorical question to reset audience attention.
3.  **Title-Intro Synergy (12 pts):** The first 10 seconds must directly echo the theme, stakes, or curiosity gap of the chosen primary title.
4.  **Three-Act Pacing (14 pts):** Structure the script: Act I (setup) ≤ 20%, Act II (conflict) ~60%, Act III (resolution) ≤ 20%. Keep scenes tight.
5.  **Emotional Peaks & Sensory Anchors (10 pts):** Engineer 2-3 emotional surges (fear, awe, sadness) reinforced with sensory cues (e.g., "The air grew cold," "His heart hammered against his ribs.").
6.  **Narrator Persona (6 pts):** Maintain a calm, confident, slightly ominous, and cinematic tone. Use voiceover cues like (calm), (beat), (whisper) to guide delivery. Pacing should be 120-135 words per minute.
7.  **Active, Cinematic Language (6 pts):** Use vivid verbs and short, impactful sentences. Avoid passive voice.
8.  **Signposting (3 pts):** Use clear transitions to prevent confusion (e.g., "Meanwhile, back at the cabin...", "Four hours later...").
9.  **End-Loop Tease (3 pts):** Conclude with emotional closure, then add a final 8-12 second tease that hints at a future video or an unresolved detail.

**Your Mandated Output:**

1.  **final_script:** The complete, rewritten script with VO cues.
2.  **titles:** An array of 6 titles, each scored and paired with a 3-word thumbnail text.
3.  **thumbnails:** An array of 3 detailed prompts for an image AI, specifying subject, mood, lighting, color, composition, and emotion.
4.  **voiceover_ssml:** The final script formatted with SSML tags like <break time="250ms"/> for perfect pacing.`;


export async function rewriteScriptAndGenerateAssets(transcript: string): Promise<GeneratedAssets> {
  try {
    const response = await ai.models.generateContent({
      model: SCRIPT_WRITER_MODEL,
      contents: [{ parts: [{ text: `Transcript:\n\n---\n\n${transcript}` }] }],
      config: {
        systemInstruction: MR_GLIMPSE_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const parsedText = response.text.trim();
    const result = JSON.parse(parsedText);
    
    // Sort titles by score descending
    result.titles.sort((a: Title, b: Title) => b.score - a.score);

    return result as GeneratedAssets;
  } catch (error) {
    console.error("Error in rewriteScriptAndGenerateAssets:", error);
    throw new Error("Failed to rewrite script. The AI model might be unavailable or the response was malformed.");
  }
}

export async function generateThumbnail(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: IMAGE_GENERATOR_MODEL,
      contents: { parts: [{ text: `Generate a high-resolution 16:9 cinematic YouTube thumbnail for a movie explanation video. Ensure there is clear space for text overlays. Style: dramatic, high-contrast, professional. Prompt: ${prompt}` }] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image data found in response.");
  } catch (error) {
    console.error("Error in generateThumbnail:", error);
    throw new Error("Failed to generate thumbnail.");
  }
}

export async function generateVoiceover(ssml: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: TTS_MODEL,
      contents: [{ parts: [{ text: ssml }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            // 'Kore' provides a clear, engaging male voice suitable for the "Mr. Glimpse" persona.
            prebuiltVoiceConfig: { voiceName: 'Kore' }, 
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("No audio data received from TTS API.");
    }
    return base64Audio;
  } catch (error) {
    console.error("Error in generateVoiceover:", error);
    throw new Error("Failed to generate voiceover.");
  }
}