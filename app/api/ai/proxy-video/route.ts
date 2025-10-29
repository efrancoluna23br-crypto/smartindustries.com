import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const videoUri = searchParams.get('uri');

    if (!videoUri) {
      return NextResponse.json({ error: 'Video URI is required' }, { status: 400 });
    }
    
    if (!process.env.API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const fetchUrl = `${videoUri}&key=${process.env.API_KEY}`;
    
    const response = await fetch(fetchUrl);
    
    if (!response.ok) {
        throw new Error(`Failed to fetch video: ${response.statusText}`);
    }
    
    const headers = new Headers();
    headers.set('Content-Type', 'video/mp4');
    
    return new Response(response.body, { headers });

  } catch (error) {
    console.error('[PROXY_VIDEO_API]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
