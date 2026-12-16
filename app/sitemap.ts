import { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/publishedBlogs';
import { PROJECTS_DATA } from '@/lib/projectsData';
import { siteOrigin } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();

  const coreRoutes = [
    '',
    '/about',
    '/projects',
    '/blog',
    '/contact',
    '/experience-center',
    '/careers',
    '/calculator',
    '/terms',
    '/privacy',
  ];

  const residentialRoutes = [
    '/residential',
    '/residential/lighting-automation',
    '/residential/curtain-automation',
    '/residential/mdu-automation',
    '/residential/audio-video-automation',
    '/residential/security-automation',
    '/residential/wifi-networking',
    '/residential/brochure-download',
  ];

  const hospitalityRoutes = [
    '/hospitality',
    '/hospitality/public-area-automation',
    '/hospitality/boardroom-automation',
    '/hospitality/banquet-hall-automation',
    '/hospitality/restaurant-automation',
    '/hospitality/spa-and-wellness',
    '/hospitality/guest-room-automation',
  ];

  const commercialRoutes = [
    '/commercial',
    '/commercial/restaurant-automation',
    '/commercial/office-automation',
    '/commercial/institutes',
    '/commercial/exhibitions',
    '/commercial/retail-automation',
    '/commercial/multiplexes',
    '/commercial/airport-lounges',
  ];

  const disciplineRoutes = [
    '/disciplines/lighting-automation',
    '/disciplines/audio-video',
    '/disciplines/shade-automation',
    '/disciplines/hvac-automation',
    '/disciplines/security-automation',
    '/disciplines/wifi-automation',
    '/disciplines/amc',
  ];

  const projectSlugs = [
    'apartment-mumbai',
    'villa-delhi',
    'farmhouse-delhi',
  ];

  const allStaticRoutes = [
    ...coreRoutes.map(path => ({ path, priority: path === '' ? 1.0 : 0.8, changeFrequency: 'weekly' as const })),
    ...residentialRoutes.map(path => ({ path, priority: 0.9, changeFrequency: 'monthly' as const })),
    ...hospitalityRoutes.map(path => ({ path, priority: 0.85, changeFrequency: 'monthly' as const })),
    ...commercialRoutes.map(path => ({ path, priority: 0.85, changeFrequency: 'monthly' as const })),
    ...disciplineRoutes.map(path => ({ path, priority: 0.8, changeFrequency: 'monthly' as const })),
    ...[...new Set([...projectSlugs, ...PROJECTS_DATA.map(({ slug }) => slug)])].map(slug => ({ path: `/projects/${slug}`, priority: 0.75, changeFrequency: 'monthly' as const })),
    ...posts.map(({ slug }) => ({ path: `/blog/${slug}`, priority: 0.7, changeFrequency: 'monthly' as const })),
  ];

  return allStaticRoutes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteOrigin}${path}/`,
    changeFrequency,
    priority,
  }));
}
