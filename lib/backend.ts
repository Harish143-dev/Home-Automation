import 'server-only';

export function getBackendUrl(): URL | null {
  const value = process.env.INTERNAL_API_URL
    || process.env.NEXT_PUBLIC_API_URL
    || '';

  if (/^https?:\/\//i.test(value)) {
    const url = new URL(value);
    url.pathname = `${url.pathname.replace(/\/+$/, '')}/`;
    return url;
  }

  return process.env.NODE_ENV === 'development'
    ? new URL('http://127.0.0.1:5000/api/')
    : null;
}

export async function proxyBackend(request: Request, target: URL | null) {
  if (!target) {
    return Response.json({ success: false, error: 'The service is temporarily unavailable. Please try again later.' }, { status: 503 });
  }

  const headers = new Headers();
  for (const name of ['authorization', 'content-type', 'accept']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    const init = {
      method: request.method,
      headers,
      body: request.body,
      duplex: 'half',
      cache: 'no-store',
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(15_000)]),
    } satisfies RequestInit & { duplex: 'half' };
    const upstream = await fetch(target, init);
    const responseHeaders = new Headers({ 'Cache-Control': 'no-store' });
    for (const name of ['content-type', 'content-disposition', 'x-content-type-options', 'cross-origin-resource-policy', 'retry-after']) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return Response.json({ success: false, error: 'The service is temporarily unavailable. Please try again later.' }, { status: 503 });
  }
}
