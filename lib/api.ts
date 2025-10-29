import 'server-only';

export type LeadPayload = {
  name: string;
  email?: string;
  phone?: string;
  source?: string;
  note?: string;
  consent?: boolean;
  utm?: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || '/api';

// Esta función está preparada para el futuro, cuando la API mock sea reemplazada.
// Por ahora, el endpoint /api/lead/route.ts es el que responde.
export async function postLead(payload: LeadPayload) {
  try {
    const r = await fetch(`${API_BASE}/lead`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store'
    });
    
    if (!r.ok) {
        console.error("API Error:", await r.text());
        throw new Error('Lead submission failed');
    }
    return r.json();
  } catch (error) {
      console.error("Fetch Error:", error);
      throw error;
  }
}

// --- Fixture Data Fetchers ---

export async function getCases() {
  const data = await import('@/fixtures/cases.json');
  return data.default;
}

export async function getProducts() {
  const data = await import('@/fixtures/products.json');
  return data.default;
}

export async function getPosts() {
  const data = await import('@/fixtures/posts.json');
  return data.default;
}

export async function getKpis() {
    const data = await import('@/fixtures/kpis.json');
    return data.default;
}