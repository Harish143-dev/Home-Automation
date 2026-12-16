export const siteOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://home-automation-gules.vercel.app',
).origin;
