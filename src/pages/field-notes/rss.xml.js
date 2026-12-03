import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('field-notes', (n) => !n.data.draft)).sort((a, b) => b.data.date - a.data.date);
  return rss({
    title: 'Field Notes by Jennifer Lee',
    description: 'Essays on teaching, AI, connection, and community college life.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, link: `/field-notes/${p.id}/` })),
  });
}
