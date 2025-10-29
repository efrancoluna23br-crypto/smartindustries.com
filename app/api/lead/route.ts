import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    
    // Simula una validación anti-spam
    if (payload.honeypot) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }
    
    // Simula persistencia y devuelve el payload con un nuevo ID
    const id = crypto.randomUUID();
    console.log("Lead received:", { id, ...payload });
    
    return NextResponse.json({ ok: true, id, ...payload }, { status: 201 });
  } catch (e) {
    if (e instanceof Error) {
        console.error("API Lead Error:", e.message);
    }
    return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
  }
}
