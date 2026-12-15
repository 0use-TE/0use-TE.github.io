import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outFile = join(dirname(fileURLToPath(import.meta.url)), '../src/lib/data/blog-index.json');

async function fetchViaPages() {
	const res = await fetch('https://0use.net/OuseBlog/index.json', {
		signal: AbortSignal.timeout(8000)
	});
	if (!res.ok) throw new Error(`Pages fetch ${res.status}`);
	return await res.json();
}

async function fetchViaApi() {
	const res = await fetch(
		'https://api.github.com/repos/0use-TE/OuseBlog/contents/index.json?ref=generated',
		{
			headers: {
				Accept: 'application/vnd.github+json',
				'User-Agent': '0use-TE.github.io-build'
			},
			signal: AbortSignal.timeout(8000)
		}
	);
	if (!res.ok) throw new Error(`GitHub API ${res.status}`);
	const data = await res.json();
	const raw = Buffer.from(data.content, 'base64').toString('utf8');
	return JSON.parse(raw);
}

let posts = null;
try {
	posts = await fetchViaPages();
} catch (err) {
	console.warn('fetch-blog-index Pages failed, trying GitHub API:', err.message);
	try {
		posts = await fetchViaApi();
	} catch (apiErr) {
		console.warn('fetch-blog-index API failed:', apiErr.message);
	}
}

mkdirSync(dirname(outFile), { recursive: true });

if (Array.isArray(posts)) {
	writeFileSync(outFile, `${JSON.stringify(posts, null, 2)}\n`);
	console.log(`Wrote blog-index.json (${posts.length} posts)`);
} else if (existsSync(outFile)) {
	console.log('Keeping existing blog-index.json');
} else {
	writeFileSync(outFile, '[]\n');
	console.log('Wrote empty blog-index.json fallback');
}
