import 'server-only';

export function getBackendUrl(): URL | null {
  const internalUrl = process.env.INTERNAL_API_URL?.trim();
  const publicUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  const value = internalUrl || (publicUrl && !publicUrl.startsWith('/') ? publicUrl : undefined);
  if (!value) return process.env.NODE_ENV === 'development' ? new URL('http://127.0.0.1:5000/api/') : null;

  try {
    const url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) return null;
    url.pathname = `${url.pathname.replace(/\/+$/, '') || '/api'}/`;
    return url;
  } catch {
    return null;
  }
}

const unavailableMessage = 'The service is temporarily unavailable. Please try again later.';

export async function proxyBackend(request: Request, target: URL | null) {
  if (!target || target.origin === new URL(request.url).origin) {
    console.error('[API proxy] Configure INTERNAL_API_URL with a separate Express API origin.');
    return Response.json({ success: false, error: unavailableMessage }, { status: 503 });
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
  } catch (error) {
    if (!request.signal.aborted) {
      console.error('[API proxy] Express request failed.', { method: request.method, type: error instanceof Error ? error.name : 'Unknown' });
    }
    return Response.json({ success: false, error: unavailableMessage }, { status: 503 });
  }
}
