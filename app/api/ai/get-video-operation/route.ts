import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { operation: operationData } = await req.json();
        
        if (!operationData) {
            return NextResponse.json({ error: 'Operation data is required' }, { status: 400 });
        }
        
        if (!process.env.API_KEY) {
            return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
        }

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const operation = await ai.operations.getVideosOperation({ operation: operationData });
        
        return NextResponse.json(operation);

    } catch (error) {
        console.error('[GET_VIDEO_OPERATION_API]', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
