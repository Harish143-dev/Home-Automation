import 'server-only';

import { cache } from 'react';
import { getBackendUrl } from './backend';
import { BLOG_POSTS, FEATURED_POST } from './blogData';
import { transformBackendBlog, type BlogItem } from './blogUtils';

export const builtInPosts: BlogItem[] = [FEATURED_POST, ...BLOG_POSTS].map((post) => ({
  ...post,
  author: post.author || 'ATPL Team',
  keyTakeaways: Array.isArray(post.keyTakeaways) ? post.keyTakeaways.join('\n') : post.keyTakeaways,
}));

export const getPublishedPosts = cache(async (): Promise<BlogItem[]> => {
  const base = getBackendUrl();
  if (!base) return builtInPosts;

  try {
    const response = await fetch(new URL('blogs', base), {
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return builtInPosts;
    const { success, data } = await response.json();
    if (!success || !Array.isArray(data)) return builtInPosts;

    const posts = new Map(builtInPosts.map((post) => [post.slug, post]));
    for (const record of data) {
      const post = transformBackendBlog(record);
      if (!posts.has(post.slug)) posts.set(post.slug, post);
    }
    return [...posts.values()];
  } catch {
    return builtInPosts;
  }
});
