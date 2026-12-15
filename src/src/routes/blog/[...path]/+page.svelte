<script lang="ts">
  import { page } from '$app/stores';
  import { marked } from 'marked';
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import hljs from 'highlight.js';
  import Giscus from '$lib/components/Giscus.svelte';
  import { BLOG_BASE_URL, BLOG_INDEX_URL } from '$lib/data/profile';
  import cachedPosts from '$lib/data/blog-index.json';
  import type { BlogPost } from '$lib/types';

  const initialPosts = cachedPosts as BlogPost[];

  function encodeBlogPath(rawPath: string): string {
    return rawPath
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
  }

  let path = $derived(decodeURIComponent($page.params.path ?? ''));
  let content = $state('');
  let loading = $state(true);
  let error = $state('');
  let toc = $state<{ id: string; text: string; level: number }[]>([]);
  let showToc = $state(false);
  let readProgress = $state(0);

  // 所有博客列表
  let allPosts = $state<BlogPost[]>(initialPosts);
  let postsLoading = $state(initialPosts.length === 0);
  let searchQuery = $state('');

  let currentIndex = $derived(allPosts.findIndex((p) => p.path === path));
  let prevPost = $derived(currentIndex > 0 ? allPosts[currentIndex - 1] : null);
  let nextPost = $derived(
    currentIndex >= 0 && currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null
  );

  // 搜索词或博客列表变化时，始终重新计算筛选结果。
  let filteredPosts = $derived.by(() => {
    if (!searchQuery.trim()) {
      return allPosts;
    }
    return allPosts.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  function handleSearch(e: Event) {
    const target = e.target as HTMLInputElement;
    searchQuery = target.value;
  }

  // 处理 markdown 中的图片路径
  function processImageUrls(md: string): string {
    // 匹配 markdown 图片语法: ![alt](url)
    return md.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt, url) => {
      // 如果是绝对路径，直接返回
      if (url.startsWith('http')) return match;

      // 去掉开头的 ./ 或 /, 并把反斜杠转为正斜杠
      let cleanUrl = url.replace(/^[\.\/]+/, '').replace(/\\/g, '/');

      // 获取当前文件所在的目录
      const lastSlashIndex = path.lastIndexOf('/');
      const folderPath = lastSlashIndex > -1 ? path.substring(0, lastSlashIndex + 1) : '';

      const finalUrl = `${BLOG_BASE_URL}/${encodeBlogPath(`${folderPath}${cleanUrl}`)}`;
      return `![${alt}](${finalUrl})`;
    });
  }

  // 提取目录
  function extractToc(md: string): { id: string; text: string; level: number }[] {
    const headings: { id: string; text: string; level: number }[] = [];
    const lines = md.split('\n');

    lines.forEach(line => {
      const match = line.match(/^(#{1,3})\s+(.+)$/);
      if (match) {
        const level = match[1].length;
        const text = match[2].trim();
        const id = text.toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '-');
        headings.push({ id, text, level });
      }
    });

    return headings;
  }

  // 添加ID到标题
  function addIdsToHeadings(html: string): string {
    toc.forEach(heading => {
      // 直接替换标题文本，添加id
      const escapedText = heading.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`<h${heading.level}>(${escapedText})</h${heading.level}>`, 'gi');
      html = html.replace(regex, `<h${heading.level} id="${heading.id}">$1</h${heading.level}>`);
    });
    return html;
  }

  async function loadContent() {
    loading = true;
    error = '';
    try {
      const res = await fetch(`${BLOG_BASE_URL}/${encodeBlogPath(path)}`);
      if (!res.ok) {
        throw new Error('文章不存在');
      }
      let md = await res.text();

      // 提取目录
      toc = extractToc(md);

      // 处理图片路径
      md = processImageUrls(md);

      // 配置 marked 使用自定义渲染器添加复制按钮和语法高亮
      const renderer = new marked.Renderer();
      renderer.code = function({ text, lang }: { text: string; lang?: string }) {
        const langClass = lang ? ` language-${lang}` : '';
        let highlighted: string;
        try {
          if (lang && hljs.getLanguage(lang)) {
            highlighted = hljs.highlight(text, { language: lang }).value;
          } else {
            highlighted = hljs.highlightAuto(text).value;
          }
        } catch {
          highlighted = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }
        return `<pre class="code-block-wrapper"><button class="copy-btn" data-code="${encodeURIComponent(text)}">复制</button><code class="${langClass}">${highlighted}</code></pre>`;
      };
      marked.setOptions({ renderer });

      content = await marked.parse(md);

      // 添加ID到标题
      if (toc.length > 0) {
        content = addIdsToHeadings(content);
      }
    } catch (e) {
      error = e instanceof Error ? e.message : '加载失败';
    }
    loading = false;
  }

  // 复制代码
  function copyCode(btn: HTMLButtonElement) {
    const code = decodeURIComponent(btn.dataset.code || '');
    navigator.clipboard.writeText(code).then(() => {
      btn.textContent = '已复制!';
      setTimeout(() => {
        btn.textContent = '复制';
      }, 2000);
    }).catch(err => {
      console.error('复制失败:', err);
    });
  }

  function scrollToHeading(id: string) {
    window.location.hash = id;
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const rect = element.getBoundingClientRect();
        window.scrollTo({ top: rect.top + window.scrollY - 20, behavior: 'smooth' });
      }
    }, 50);
  }

  // 加载所有博客列表
  async function loadAllPosts() {
    postsLoading = true;
    try {
      const res = await fetch(BLOG_INDEX_URL);
      if (res.ok) {
        allPosts = await res.json();
      }
    } catch (e) {
      console.error('Failed to load posts:', e);
    }
    postsLoading = false;
  }

  // 跳转到其他博客
  function goToPost(postPath: string) {
    goto(`/blog/${postPath}`);
  }

  // 页面加载后绑定复制按钮事件与阅读进度监听
  onMount(() => {
    const handleClick = (e: MouseEvent) => {
      const btn = (e.target as Element).closest('.copy-btn');
      if (btn) {
        copyCode(btn as HTMLButtonElement);
      }
    };

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      readProgress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', updateProgress);
    };
  });

  $effect(() => {
    if (path) {
      loadContent();
    }
    loadAllPosts();
  });
</script>

<div class="reading-progress" style="width: {readProgress}%" aria-hidden="true"></div>

<div class="blog-container" class:has-toc={toc.length > 0} class:has-left-list={allPosts.length > 0}>
  <!-- 左侧博客列表 -->
  {#if allPosts.length > 0}
    <!-- 固定搜索框 -->
    <div class="post-search-fixed">
      <input
        type="search"
        class="post-search-input"
        placeholder="搜索博客..."
        value={searchQuery}
        oninput={handleSearch}
      />
    </div>

    <aside class="post-list-sidebar">
      <div class="post-list-title">博客列表</div>
      <div class="post-list">
        {#each filteredPosts as post}
          <button
            class="post-list-item"
            class:active={post.path === path}
            onclick={() => goToPost(post.path)}
          >
            <span class="post-title">{post.title}</span>
            {#if post.category}
              <span class="post-category">{post.category}</span>
            {/if}
          </button>
        {/each}
      </div>
    </aside>
  {/if}

  <!-- 右侧文章目录 -->
  {#if toc.length > 0}
    <button class="toc-toggle" onclick={() => showToc = !showToc}>
      📑 目录
    </button>

    {#if showToc}
      <nav class="toc-sidebar">
        <div class="toc-title">目录</div>
        <ul class="toc-list">
          {#each toc as heading}
            <li class="toc-item" style="padding-left: {(heading.level - 1) * 1}rem">
              <button onclick={() => scrollToHeading(heading.id)}>
                {heading.text}
              </button>
            </li>
          {/each}
        </ul>
      </nav>
    {/if}
  {/if}

  <div class="blog-content">
    {#if loading}
      <div class="loading">加载中...</div>
    {:else if error}
      <div class="error">{error}</div>
    {:else}
      <article class="prose">
        {@html content}
      </article>
      {#if prevPost || nextPost}
        <nav class="post-nav" aria-label="文章导航">
          {#if prevPost}
            <button type="button" class="post-nav-card prev" onclick={() => goToPost(prevPost.path)}>
              <span class="post-nav-label">← 上一篇</span>
              <span class="post-nav-title">{prevPost.title}</span>
            </button>
          {:else}
            <div></div>
          {/if}
          {#if nextPost}
            <button type="button" class="post-nav-card next" onclick={() => goToPost(nextPost.path)}>
              <span class="post-nav-label">下一篇 →</span>
              <span class="post-nav-title">{nextPost.title}</span>
            </button>
          {/if}
        </nav>
      {/if}
      <Giscus />
    {/if}
  </div>
</div>

<style>
  .reading-progress {
    position: fixed;
    top: 64px;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #6c45a8, #ff3399);
    z-index: 950;
    transition: width 0.08s linear;
    pointer-events: none;
  }

  .post-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin: 2.5rem 0 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  :global([data-theme="dark"]) .post-nav {
    border-top-color: rgba(255, 255, 255, 0.1);
  }

  .post-nav-card {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.9rem 1rem;
    border-radius: 10px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    background: #fff;
    color: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .post-nav-card.next {
    text-align: right;
  }

  .post-nav-card:hover {
    border-color: #6c45a8;
    box-shadow: 0 4px 12px rgba(108, 69, 168, 0.1);
  }

  :global([data-theme="dark"]) .post-nav-card {
    background: #252525;
    border-color: rgba(255, 255, 255, 0.1);
  }

  :global([data-theme="dark"]) .post-nav-card:hover {
    border-color: #9d85ca;
  }

  .post-nav-label {
    font-size: 0.78rem;
    color: #6c45a8;
    font-weight: 500;
  }

  :global([data-theme="dark"]) .post-nav-label {
    color: #c3afdd;
  }

  .post-nav-title {
    font-size: 0.92rem;
    font-weight: 500;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  @media (max-width: 600px) {
    .post-nav {
      grid-template-columns: 1fr;
    }

    .post-nav-card.next {
      text-align: left;
    }
  }

  .blog-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem 1rem;
    display: flex;
    position: relative;
  }

  .blog-content {
    max-width: 100%;
    flex: 1;
  }

  .blog-container.has-left-list {
    margin-left: 260px;
    max-width: calc(100% - 260px);
  }

  .blog-container.has-toc {
    margin-right: 240px;
  }

  @media (max-width: 1024px) {
    .blog-container.has-left-list {
      margin-left: 0;
      max-width: 800px;
    }
  }

  @media (max-width: 768px) {
    .blog-container.has-toc {
      margin-right: 0;
    }
  }

  /* 左侧博客列表 */
  .post-search-fixed {
    position: fixed;
    left: 1rem;
    top: 80px;
    width: 240px;
    z-index: 101;
    background: transparent;
    padding: 0.5rem;
  }

  .post-list-sidebar {
    position: fixed;
    left: 1rem;
    top: 135px;
    width: 240px;
    max-height: calc(100vh - 155px);
    overflow-y: auto;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
  }

  :global([data-theme="dark"]) .post-list-sidebar {
    background: #2d2d2d;
    border-color: #444;
  }

  .post-search-input {
    width: 100%;
    padding: 0.5rem 0.75rem;
    font-size: 0.85rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    background: #fff;
    color: #333;
    box-sizing: border-box;
  }

  :global([data-theme="dark"]) .post-search-input {
    background: #333;
    border-color: #444;
    color: #fff;
  }

  .post-search-input:focus {
    outline: none;
    border-color: #6c45a8;
  }

  .post-list-title {
    font-weight: 600;
    margin-bottom: 0.75rem;
    color: #6c45a8;
    font-size: 0.95rem;
  }

  :global([data-theme="dark"]) .post-list-title {
    color: #9d85ca;
  }

  .post-list {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    max-height: calc(100vh - 220px);
    overflow-y: auto;
  }

  .post-list-item {
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    padding: 0.5rem;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .post-list-item:hover {
    background: rgba(108, 69, 168, 0.1);
  }

  .post-list-item.active {
    background: rgba(108, 69, 168, 0.15);
  }

  .post-list-item.active .post-title {
    color: #6c45a8;
    font-weight: 600;
  }

  :global([data-theme="dark"]) .post-list-item:hover {
    background: rgba(157, 133, 202, 0.1);
  }

  :global([data-theme="dark"]) .post-list-item.active .post-title {
    color: #9d85ca;
  }

  .post-title {
    font-size: 0.85rem;
    color: #333;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :global([data-theme="dark"]) .post-title {
    color: #fff;
  }

  .post-category {
    font-size: 0.7rem;
    color: #f59e0b;
    background: rgba(245, 158, 11, 0.15);
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    width: fit-content;
  }

  @media (max-width: 1024px) {
    .post-list-sidebar {
      display: none;
    }
    .post-search-fixed {
      display: none;
    }
  }

  .loading, .error {
    text-align: center;
    padding: 2rem;
    color: #333;
  }

  :global([data-theme="dark"]) .loading,
  :global([data-theme="dark"]) .error {
    color: #fff;
  }

  .error {
    color: #ef4444;
  }

  .prose {
    color: #333;
    line-height: 1.8;
  }

  :global([data-theme="dark"]) .prose {
    color: #fff;
  }

  .prose :global(h1) {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #6c45a8;
  }

  .prose :global(h2) {
    font-size: 1.5rem;
    font-weight: 600;
    margin-top: 2rem;
    margin-bottom: 1rem;
  }

  .prose :global(h3) {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
  }

  .prose :global(p) {
    margin-bottom: 1rem;
  }

  .prose :global(pre) {
    background: #f6f8fa;
    color: #24292e;
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
    margin: 1rem 0;
    position: relative;
    border: 1px solid #e1e4e8;
  }

  :global([data-theme="dark"]) .prose :global(pre) {
    background: #1e1e1e;
    color: #d4d4d4;
    border-color: #333;
  }

  .prose :global(pre code) {
    background: none !important;
    padding: 0 !important;
    color: inherit !important;
  }

  /* 代码块复制按钮 */
  .prose :global(.code-block-wrapper) {
    position: relative;
  }

  .prose :global(.copy-btn) {
    position: absolute;
    top: 8px;
    right: 8px;
    padding: 4px 12px;
    background: #6c45a8;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    z-index: 10;
    transition: background 0.2s;
  }

  .prose :global(.copy-btn:hover) {
    background: #5a3a8f;
  }

  /* 行内代码 - 已在 app.css 中全局设置 */

  /* highlight.js 主题支持 */
  .prose :global(.hljs-keyword) { color: #d73a49; }
  .prose :global(.hljs-string) { color: #032f62; }
  .prose :global(.hljs-number) { color: #005cc5; }
  .prose :global(.hljs-comment) { color: #6a737d; }
  .prose :global(.hljs-function) { color: #6f42c1; }
  .prose :global(.hljs-class) { color: #22863a; }
  .prose :global(.hljs-variable) { color: #e36209; }
  .prose :global(.hljs-attr) { color: #005cc5; }
  .prose :global(.hljs-tag) { color: #22863a; }
  .prose :global(.hljs-name) { color: #22863a; }
  .prose :global(.hljs-attribute) { color: #6f42c1; }
  .prose :global(.hljs-template-tag) { color: #e36209; }
  .prose :global(.hljs-template-variable) { color: #e36209; }
  .prose :global(.hljs-type) { color: #6f42c1; }
  .prose :global(.hljs-built_in) { color: #005cc5; }
  .prose :global(.hljs-meta) { color: #6a737d; }
  .prose :global(.hljs-symbol) { color: #005cc5; }
  .prose :global(.hljs-params) { color: #24292e; }
  .prose :global(.hljs-literal) { color: #005cc5; }
  .prose :global(.hljs-title) { color: #6f42c1; }
  .prose :global(.hljs-section) { color: #005cc5; }
  .prose :global(.hljs-selector-class) { color: #22863a; }
  .prose :global(.hljs-selector-id) { color: #005cc5; }
  .prose :global(.hljs-selector-tag) { color: #22863a; }
  .prose :global(.hljs-property) { color: #005cc5; }
  .prose :global(.hljs-regexp) { color: #032f62; }
  .prose :global(.hljs-deletion) { color: #b31d28; background: #ffeef0; }
  .prose :global(.hljs-addition) { color: #22863a; background: #f0fff4; }

  :global([data-theme="dark"]) .prose :global(.hljs-keyword) { color: #f97583; }
  :global([data-theme="dark"]) .prose :global(.hljs-string) { color: #9ecbff; }
  :global([data-theme="dark"]) .prose :global(.hljs-number) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-comment) { color: #8b949e; }
  :global([data-theme="dark"]) .prose :global(.hljs-function) { color: #b392f0; }
  :global([data-theme="dark"]) .prose :global(.hljs-class) { color: #85e89d; }
  :global([data-theme="dark"]) .prose :global(.hljs-variable) { color: #ffab70; }
  :global([data-theme="dark"]) .prose :global(.hljs-attr) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-tag) { color: #85e89d; }
  :global([data-theme="dark"]) .prose :global(.hljs-name) { color: #85e89d; }
  :global([data-theme="dark"]) .prose :global(.hljs-attribute) { color: #b392f0; }
  :global([data-theme="dark"]) .prose :global(.hljs-template-tag) { color: #ffab70; }
  :global([data-theme="dark"]) .prose :global(.hljs-template-variable) { color: #ffab70; }
  :global([data-theme="dark"]) .prose :global(.hljs-type) { color: #b392f0; }
  :global([data-theme="dark"]) .prose :global(.hljs-built_in) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-meta) { color: #8b949e; }
  :global([data-theme="dark"]) .prose :global(.hljs-symbol) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-params) { color: #e1e4e8; }
  :global([data-theme="dark"]) .prose :global(.hljs-literal) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-title) { color: #b392f0; }
  :global([data-theme="dark"]) .prose :global(.hljs-section) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-selector-class) { color: #85e89d; }
  :global([data-theme="dark"]) .prose :global(.hljs-selector-id) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-selector-tag) { color: #85e89d; }
  :global([data-theme="dark"]) .prose :global(.hljs-property) { color: #79b8ff; }
  :global([data-theme="dark"]) .prose :global(.hljs-regexp) { color: #9ecbff; }
  :global([data-theme="dark"]) .prose :global(.hljs-deletion) { color: #f97583; background: rgba(248,81,73,0.2); }
  :global([data-theme="dark"]) .prose :global(.hljs-addition) { color: #85e89d; background: rgba(56,245,139,0.2); }

  .prose :global(.copy-btn:active) {
    background: #4a2a7f;
  }

  .prose :global(a) {
    color: #6c45a8;
    text-decoration: underline;
  }

  .prose :global(ul), .prose :global(ol) {
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }

  .prose :global(li) {
    margin-bottom: 0.5rem;
  }

  .prose :global(blockquote) {
    border-left: 4px solid #6c45a8;
    padding-left: 1rem;
    margin: 1rem 0;
    opacity: 0.8;
  }

  .prose :global(img) {
    max-width: 100%;
    border-radius: 8px;
    margin: 1rem 0;
  }

  /* 目录样式 */
  .toc-toggle {
    position: fixed;
    right: 1rem;
    top: 80px;
    background: #fff;
    border: 1px solid #ddd;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    z-index: 100;
    font-size: 0.9rem;
    color: #6c45a8;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  :global([data-theme="dark"]) .toc-toggle {
    background: #2d2d2d;
    border-color: #444;
    color: #9d85ca;
  }

  .toc-sidebar {
    position: fixed;
    right: 1rem;
    top: 130px;
    width: 200px;
    max-height: 60vh;
    overflow-y: auto;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  :global([data-theme="dark"]) .toc-sidebar {
    background: #2d2d2d;
    border-color: #444;
  }

  .toc-title {
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #6c45a8;
    font-size: 0.95rem;
  }

  :global([data-theme="dark"]) .toc-title {
    color: #9d85ca;
  }

  .toc-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .toc-item {
    margin: 0.3rem 0;
  }

  .toc-item button {
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    color: #666;
    font-size: 0.85rem;
    padding: 0.25rem 0;
    width: 100%;
    transition: color 0.2s;
  }

  .toc-item button:hover {
    color: #6c45a8;
  }

  :global([data-theme="dark"]) .toc-item button {
    color: #aaa;
  }

  :global([data-theme="dark"]) .toc-item button:hover {
    color: #9d85ca;
  }

  @media (max-width: 768px) {
    .toc-sidebar {
      right: 0.5rem;
      width: 180px;
    }
  }
</style>
