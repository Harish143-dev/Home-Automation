import { getBackendUrl, proxyBackend } from '@/lib/backend';
import residentialProjectNames from '@/backend/src/config/residentialProjectNames.cjs';

const { getPublicProjectRecord } = residentialProjectNames;

async function handle(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  if (path.some((segment) => !/^[a-zA-Z0-9_-]+$/.test(segment))) {
    return Response.json({ success: false, error: 'Not found' }, { status: 404 });
  }

  const base = getBackendUrl();
  const target = base && new URL(path.join('/'), base);
  if (target) target.search = new URL(request.url).search;
  const response = await proxyBackend(request, target);
  const publicProjectRead = request.method === 'GET' && path[0] === 'projects'
    && (path.length === 1 || (path.length === 2 && /^\d+$/.test(path[1])));
  if (!publicProjectRead || !response.ok) return response;

  const result = await response.json();
  if (!result.success || !result.data) return Response.json(result, { headers: { 'Cache-Control': 'no-store' } });

  const data = Array.isArray(result.data) ? result.data.map(getPublicProjectRecord) : getPublicProjectRecord(result.data);
  return Response.json({ ...result, data }, { headers: { 'Cache-Control': 'no-store' } });
}

export { handle as GET, handle as HEAD, handle as POST, handle as PUT, handle as PATCH, handle as DELETE };
