import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { image, mimeType, prompt, aspectRatio } = await req.json();

    if (!image || !mimeType || !aspectRatio) {
      return NextResponse.json({ error: 'Image, mimeType, and aspectRatio are required' }, { status: 400 });
    }
    
    if (!process.env.API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    // Create a new instance for each call as per Veo guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt,
      image: {
        imageBytes: image,
        mimeType: mimeType,
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio,
      },
    });

    return NextResponse.json(operation);

  } catch (error) {
    console.error('[GENERATE_VIDEO_API]', error);
    // Check for specific API key error for Veo
    if (error instanceof Error && error.message.includes("Requested entity was not found.")) {
        return NextResponse.json({ 
            error: 'API key not found or invalid. Please select a valid key.',
            isApiKeyError: true 
        }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
