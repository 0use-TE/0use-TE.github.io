import { SITE_URL, essays, identity } from '$lib/data/profile';
import cachedPosts from '$lib/data/blog-index.json';
import type { BlogPost } from '$lib/types';

export const prerender = true;

function escapeXml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export function GET() {
	const posts = cachedPosts as BlogPost[];
	const now = new Date().toUTCString();

	const essayItems = essays
		.map(
			(e) => `    <item>
      <title>${escapeXml(`${e.title}（独立专题）`)}</title>
      <link>${escapeXml(e.url)}</link>
      <guid isPermaLink="true">${escapeXml(e.url)}</guid>
      <category>${escapeXml(e.label)}</category>
      <description>${escapeXml(e.description)}</description>
    </item>`
		)
		.join('\n');

	const postItems = posts
		.slice(0, 50)
		.map((p) => {
			const encodedPath = p.path
				.split('/')
				.map((seg) => encodeURIComponent(seg))
				.join('/');
			const link = `${SITE_URL}/blog/${encodedPath}`;
			return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      ${p.category ? `<category>${escapeXml(p.category)}</category>` : ''}
      <description>${escapeXml(p.category ? `${p.category} · ${p.title}` : p.title)}</description>
    </item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${identity.name} · ${identity.slogan}`)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(`${identity.headline}，分享编程笔记、开源作品与独立交互专题。`)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${essayItems}
${postItems}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
}
