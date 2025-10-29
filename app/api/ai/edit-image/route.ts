import { ai } from '@/lib/gemini';
import { Modality } from '@google/genai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { image, mimeType, prompt } = await req.json();

    if (!image || !mimeType || !prompt) {
      return NextResponse.json({ error: 'Image, mimeType, and prompt are required' }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    const part = response.candidates?.[0]?.content?.parts?.[0];

    if (part?.inlineData) {
      const base64ImageBytes: string = part.inlineData.data;
      return NextResponse.json({ image: base64ImageBytes });
    }

    return NextResponse.json({ error: 'Could not edit image' }, { status: 500 });

  } catch (error) {
    console.error('[EDIT_IMAGE_API]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
