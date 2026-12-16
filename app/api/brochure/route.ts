import { getBackendUrl, proxyBackend } from '@/lib/backend';

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object') {
    return Response.json({ success: false, error: 'Invalid brochure request.' }, { status: 400 });
  }

  const base = getBackendUrl();
  return proxyBackend(new Request(request.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: request.signal,
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      inquiryType: 'Brochure Download',
      message: `Brochure download requested for city: ${data.city || 'Not specified'}`,
    }),
  }), base && new URL('leads', base));
}
