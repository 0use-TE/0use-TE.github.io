import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: true,
			strict: true
		}),
		prerender: {
			handleUnseenRoutes: 'ignore',
			entries: ['*', '/api', '/api/me.json', '/api/me.md', '/llms.txt', '/rss.xml']
		}
	}
};

export default config;
