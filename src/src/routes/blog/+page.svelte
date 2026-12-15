<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import type { BlogPost } from '$lib/types';
  import { essays, BLOG_INDEX_URL } from '$lib/data/profile';
  import cachedPosts from '$lib/data/blog-index.json';

  const initialPosts = cachedPosts as BlogPost[];

  let searchContent = $state('');
  let selectedCategory = $state('');
  let allPosts = $state<BlogPost[]>(initialPosts);
  let loading = $state(initialPosts.length === 0);

  // 获取URL查询参数 (b = blog filter) - 仅在浏览器端使用
  let b = $derived(browser ? $page.url.searchParams.get('b') || '' : '');

  let categories = $derived.by(() => {
    const counts = new Map<string, number>();
    for (const post of allPosts) {
      if (post.category) {
        counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  });

  let filteredEssays = $derived.by(() => {
    if (selectedCategory) return [];
    const q = searchContent.trim().toLowerCase();
    if (!q) return essays;
    return essays.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.label.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
    );
  });

  let filteredPosts = $derived.by(() => {
    const q = searchContent.trim().toLowerCase();
    return allPosts.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        (p.category && p.category.toLowerCase().includes(q))
      );
    });
  });

  async function loadPosts() {
    if (allPosts.length === 0) loading = true;
    try {
      const res = await fetch(BLOG_INDEX_URL);
      if (res.ok) {
        const latest = await res.json();
        if (Array.isArray(latest) && latest.length > 0) {
          allPosts = latest;
        }
      }
    } catch (e) {
      console.error('Failed to refresh posts:', e);
    }
    loading = false;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      const url = new URL($page.url);
      if (searchContent.trim()) {
        url.searchParams.set('b', searchContent);
      } else {
        url.searchParams.delete('b');
      }
      goto(url.toString());
    }
  }

  function selectCategory(cat: string) {
    selectedCategory = selectedCategory === cat ? '' : cat;
  }

  function openPost(path: string) {
    const currentUrl = new URL($page.url);
    if (searchContent.trim()) {
      currentUrl.searchParams.set('b', searchContent);
    } else {
      currentUrl.searchParams.delete('b');
    }
    currentUrl.pathname = '/blog';
    goto(currentUrl.toString()).then(() => {
      const targetUrl = searchContent.trim()
        ? `/blog/${path}?b=${encodeURIComponent(searchContent)}`
        : `/blog/${path}`;
      goto(targetUrl);
    });
  }

  $effect(() => {
    if (b) {
      searchContent = decodeURIComponent(b);
    }
  });

  if (browser) {
    loadPosts();
  }
</script>

<svelte:head>
  <title>博客 · Ouse</title>
  <meta name="description" content="Ouse 的博客文章与独立交互专题：技术笔记、开发心得与个人随笔。" />
</svelte:head>

<div class="blog-page">
  <div class="search-box">
    <input
      type="search"
      bind:value={searchContent}
      onkeydown={handleKeydown}
      placeholder="搜索博客标题、分类或独立专题..."
      class="search-input"
    />
  </div>

  {#if categories.length > 0}
    <div class="category-bar" role="tablist" aria-label="按分类筛选">
      <button
        type="button"
        class="cat-pill"
        class:active={selectedCategory === ''}
        onclick={() => (selectedCategory = '')}
      >
        全部 <span class="cat-count">{allPosts.length}</span>
      </button>
      {#each categories as cat}
        <button
          type="button"
          class="cat-pill"
          class:active={selectedCategory === cat.name}
          onclick={() => selectCategory(cat.name)}
        >
          {cat.name} <span class="cat-count">{cat.count}</span>
        </button>
      {/each}
    </div>
  {/if}

  {#if filteredEssays.length > 0}
    <section class="essays-section" aria-labelledby="essays-heading">
      <div class="section-header">
        <h2 id="essays-heading">独立专题</h2>
        <span class="section-hint">用单独网页承载的交互长文与个人笔记</span>
      </div>
      <div class="essays-grid">
        {#each filteredEssays as essay}
          <article class="essay-card" class:deep-sea={essay.accent === 'deep-sea'} class:warm-skin={essay.accent === 'warm-skin'}>
            <div class="essay-top">
              <span class="essay-icon" aria-hidden="true">{essay.icon}</span>
              <span class="essay-label">{essay.label}</span>
            </div>
            <h3 class="essay-title">
              <a href={essay.url} target="_blank" rel="noopener noreferrer">{essay.title}</a>
            </h3>
            <p class="essay-desc">{essay.description}</p>
            <div class="essay-actions">
              <a href={essay.url} target="_blank" rel="noopener noreferrer" class="essay-btn primary">
                {essay.cta} ↗
              </a>
              <a href={essay.repo} target="_blank" rel="noopener noreferrer" class="essay-btn">
                仓库 ↗
              </a>
            </div>
          </article>
        {/each}
      </div>
    </section>
  {/if}

  <section class="posts-section" aria-labelledby="posts-heading">
    <div class="section-header">
      <h2 id="posts-heading">
        {selectedCategory ? `分类：${selectedCategory}` : '全部文章'}
      </h2>
      <span class="section-hint">共 {filteredPosts.length} 篇</span>
    </div>

    <div class="posts-list">
      {#if loading}
        <div class="loading">加载中...</div>
      {:else if filteredPosts.length === 0}
        <div class="no-results">没有找到匹配的博客</div>
      {:else}
        {#each filteredPosts as post}
          <button class="post-item" onclick={() => openPost(post.path)}>
            <div class="post-header">
              <h3>{post.title}</h3>
              {#if post.category}
                <span class="category">{post.category}</span>
              {/if}
            </div>
          </button>
        {/each}
      {/if}
    </div>
  </section>
</div>

<style>
  .blog-page {
    max-width: 840px;
    margin: 0 auto;
    padding: 2rem 1rem 3rem;
  }

  .search-box {
    margin-bottom: 1rem;
  }

  .search-input {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    border: 2px solid #ccc;
    border-radius: 10px;
    background: #fff;
    color: #333;
    transition: border-color 0.2s;
    box-sizing: border-box;
  }

  :global([data-theme="dark"]) .search-input {
    background: #2b2b2b;
    border-color: #444;
    color: #fff;
  }

  .search-input:focus {
    outline: none;
    border-color: #6c45a8;
  }

  .category-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.75rem;
  }

  .cat-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.35rem 0.75rem;
    font-size: 0.82rem;
    border-radius: 999px;
    border: 1px solid rgba(0, 0, 0, 0.12);
    background: #fff;
    color: #555;
    cursor: pointer;
    transition: all 0.15s;
  }

  .cat-pill:hover {
    border-color: #6c45a8;
    color: #6c45a8;
  }

  .cat-pill.active {
    background: #6c45a8;
    border-color: #6c45a8;
    color: #fff;
  }

  .cat-count {
    font-size: 0.72rem;
    opacity: 0.75;
  }

  :global([data-theme="dark"]) .cat-pill {
    background: #282828;
    border-color: rgba(255, 255, 255, 0.12);
    color: #ccc;
  }

  :global([data-theme="dark"]) .cat-pill:hover {
    border-color: #9d85ca;
    color: #c3afdd;
  }

  :global([data-theme="dark"]) .cat-pill.active {
    background: #6c45a8;
    border-color: #6c45a8;
    color: #fff;
  }

  .section-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.85rem;
    flex-wrap: wrap;
  }

  .section-header h2 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 600;
    color: #333;
  }

  :global([data-theme="dark"]) .section-header h2 {
    color: #eee;
  }

  .section-hint {
    font-size: 0.82rem;
    color: #777;
  }

  :global([data-theme="dark"]) .section-hint {
    color: #999;
  }

  .essays-section {
    margin-bottom: 2.25rem;
  }

  .essays-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  @media (max-width: 680px) {
    .essays-grid {
      grid-template-columns: 1fr;
    }
  }

  .essay-card {
    display: flex;
    flex-direction: column;
    padding: 1.25rem;
    border-radius: 14px;
    border: 1px solid rgba(0, 0, 0, 0.08);
    background: #fff;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  }

  .essay-card.deep-sea {
    background: linear-gradient(145deg, #eef5fb 0%, #ffffff 65%);
    border-color: rgba(37, 99, 166, 0.2);
  }

  .essay-card.warm-skin {
    background: linear-gradient(145deg, #fdf5ef 0%, #ffffff 65%);
    border-color: rgba(194, 114, 72, 0.22);
  }

  .essay-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.07);
    border-color: #6c45a8;
  }

  :global([data-theme="dark"]) .essay-card.deep-sea {
    background: linear-gradient(145deg, #1b2838 0%, #242424 70%);
    border-color: rgba(96, 165, 250, 0.25);
  }

  :global([data-theme="dark"]) .essay-card.warm-skin {
    background: linear-gradient(145deg, #322620 0%, #242424 70%);
    border-color: rgba(251, 146, 60, 0.25);
  }

  :global([data-theme="dark"]) .essay-card:hover {
    border-color: #9d85ca;
  }

  .essay-top {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.6rem;
  }

  .essay-icon {
    font-size: 1.15rem;
    line-height: 1;
  }

  .essay-label {
    font-size: 0.75rem;
    font-weight: 500;
    color: #6c45a8;
  }

  :global([data-theme="dark"]) .essay-label {
    color: #c3afdd;
  }

  .essay-title {
    margin: 0 0 0.5rem;
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.35;
  }

  .essay-title a {
    color: inherit;
    text-decoration: none;
  }

  .essay-title a:hover {
    color: #6c45a8;
  }

  :global([data-theme="dark"]) .essay-title a:hover {
    color: #c3afdd;
  }

  .essay-desc {
    margin: 0 0 1rem;
    font-size: 0.88rem;
    line-height: 1.65;
    color: #555;
    flex: 1;
  }

  :global([data-theme="dark"]) .essay-desc {
    color: #bbb;
  }

  .essay-actions {
    display: flex;
    gap: 0.6rem;
    margin-top: auto;
  }

  .essay-btn {
    font-size: 0.82rem;
    padding: 0.38rem 0.85rem;
    border-radius: 8px;
    text-decoration: none;
    border: 1px solid rgba(108, 69, 168, 0.35);
    color: #6c45a8;
    transition: all 0.15s;
  }

  .essay-btn:hover {
    background: rgba(108, 69, 168, 0.08);
  }

  .essay-btn.primary {
    background: #6c45a8;
    border-color: #6c45a8;
    color: #fff;
  }

  .essay-btn.primary:hover {
    background: #5a3a8f;
  }

  :global([data-theme="dark"]) .essay-btn {
    color: #c3afdd;
    border-color: rgba(157, 133, 202, 0.4);
  }

  :global([data-theme="dark"]) .essay-btn.primary {
    background: #6c45a8;
    color: #fff;
  }

  .posts-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .post-item {
    width: 100%;
    padding: 0.95rem 1.1rem;
    text-align: left;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s;
  }

  :global([data-theme="dark"]) .post-item {
    background: #2d2d2d;
    border-color: rgba(255, 255, 255, 0.08);
  }

  .post-item:hover {
    border-color: #6c45a8;
    box-shadow: 0 4px 12px rgba(108, 69, 168, 0.1);
  }

  .post-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
  }

  .post-header h3 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 500;
    color: #333;
  }

  :global([data-theme="dark"]) .post-header h3 {
    color: #fff;
  }

  .category {
    flex-shrink: 0;
    padding: 0.2rem 0.7rem;
    font-size: 0.75rem;
    background: rgba(245, 158, 11, 0.18);
    color: #d97706;
    border-radius: 999px;
  }

  :global([data-theme="dark"]) .category {
    color: #fbbf24;
  }

  .loading, .no-results {
    text-align: center;
    padding: 2rem;
    color: #333;
    opacity: 0.6;
  }

  :global([data-theme="dark"]) .loading,
  :global([data-theme="dark"]) .no-results {
    color: #fff;
  }
</style>
