import { getBackendUrl, proxyBackend } from '@/lib/backend';

async function handle(request: Request, context: { params: Promise<{ filename: string }> }) {
  const { filename } = await context.params;
  if (!/^image-[\w-]+\.[a-zA-Z0-9]+$/.test(filename)) {
    return new Response(null, { status: 404 });
  }

  const base = getBackendUrl();
  return proxyBackend(request, base && new URL(`../uploads/${filename}`, base));
}

export { handle as GET, handle as HEAD };
