<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import type { BlogPost } from '$lib/types';
  import {
    BLOG_INDEX_URL,
    allWorks,
    essays,
    identity,
    pets,
    playItems,
    products,
    techStack
  } from '$lib/data/profile';
  import cachedPosts from '$lib/data/blog-index.json';
  import githubStars from '$lib/data/github-stars.json';

  const initialPosts = cachedPosts as BlogPost[];
  const allowedPaths = ['/', '/blog', '/opensource', '/resume', '/code', '/api'];

  const totalStars = Object.values(githubStars).reduce(
    (sum, n) => sum + (typeof n === 'number' ? n : 0),
    0
  );

  const highlightTech = techStack.flatMap((g) => g.items).slice(0, 10);

  onMount(() => {
    const path = $page.url.pathname;
    if (!allowedPaths.includes(path)) {
      const pathParts = path.split('/').filter(Boolean);
      if (pathParts.length === 1) {
        goto(`/blog?b=${encodeURIComponent(pathParts[0])}`);
      } else {
        goto('/blog');
      }
    }
    loadPosts();
  });

  let searchText = $state('');
  let allPosts = $state<BlogPost[]>(initialPosts);
  let filteredPosts = $state<BlogPost[]>(initialPosts.slice(0, 5));
  let showResults = $state(false);
  let selectedPost = $state<BlogPost | null>(null);

  let recentPosts = $derived(allPosts.slice(0, 8));

  async function loadPosts() {
    try {
      const res = await fetch(BLOG_INDEX_URL);
      if (res.ok) {
        const latest = await res.json();
        if (Array.isArray(latest) && latest.length > 0) {
          allPosts = latest;
          if (!searchText.trim()) {
            filteredPosts = allPosts.slice(0, 5);
          }
        }
      }
    } catch (e) {
      console.error('Failed to load posts:', e);
    }
  }

  function handleSearch() {
    if (!searchText.trim()) {
      filteredPosts = allPosts.slice(0, 5);
      showResults = false;
      return;
    }
    const q = searchText.toLowerCase();
    filteredPosts = allPosts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.category && p.category.toLowerCase().includes(q))
      )
      .slice(0, 6);
    selectedPost = filteredPosts[0] || null;
    showResults = true;
  }

  function selectPost(post: BlogPost) {
    selectedPost = post;
    searchText = post.title;
    showResults = false;
    goto(`/blog/${post.path}`);
  }

  function openPost() {
    if (selectedPost?.path) {
      goto(`/blog/${selectedPost.path}`);
    } else if (searchText.trim()) {
      goto(`/blog?b=${encodeURIComponent(searchText.trim())}`);
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    if (!showResults || filteredPosts.length === 0) {
      if (e.key === 'Enter' && searchText.trim()) {
        e.preventDefault();
        openPost();
      }
      return;
    }
    const currentIndex = selectedPost ? filteredPosts.indexOf(selectedPost) : -1;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentIndex < filteredPosts.length - 1) {
        selectedPost = filteredPosts[currentIndex + 1];
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentIndex > 0) {
        selectedPost = filteredPosts[currentIndex - 1];
      }
    } else if (e.key === 'Enter' && selectedPost) {
      e.preventDefault();
      selectPost(selectedPost);
    } else if (e.key === 'Escape') {
      showResults = false;
    }
  }

  let debounceTimer: ReturnType<typeof setTimeout>;
  function handleInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(handleSearch, 80);
  }
</script>

<svelte:head>
  <title>Ouse · 从0到use</title>
</svelte:head>

<div class="dashboard">
  <!-- Row 1: Identity Hero + Live Stats -->
  <section class="bento-grid">
    <!-- Hero / 个人状态卡片 -->
    <div class="widget hero-widget span-8">
      <div class="hero-top">
        <img src="/images/Code.jpg" alt="Ouse" class="hero-avatar" />
        <div class="hero-meta">
          <div class="hero-title-row">
            <h1><span class="accent">0</span>use</h1>
            <span class="status-badge">
              <span class="status-dot" aria-hidden="true"></span>
              {identity.status}
            </span>
          </div>
          <p class="hero-sub">
            <span class="slogan-tag">{identity.slogan}</span>
            · {identity.headline}
          </p>
        </div>
      </div>

      <!-- 搜索框 -->
      <div class="search-wrap">
        <div class="search-box">
          <input
            type="text"
            bind:value={searchText}
            oninput={handleInput}
            onkeydown={handleKeydown}
            placeholder="搜点什么..."
            class="search-input"
          />
          <button type="button" class="search-btn" onclick={openPost}>前往</button>
        </div>

        {#if showResults && filteredPosts.length > 0}
          <div class="search-results">
            {#each filteredPosts as post}
              <button
                type="button"
                class="result-item"
                class:selected={selectedPost === post}
                onclick={() => selectPost(post)}
              >
                <span class="result-title">{post.title}</span>
                {#if post.category}
                  <span class="result-cat">{post.category}</span>
                {/if}
              </button>
            {/each}
          </div>
        {:else if showResults && filteredPosts.length === 0 && searchText.trim()}
          <div class="search-results">
            <div class="result-item no-result">未找到匹配结果</div>
          </div>
        {/if}
      </div>

      <!-- 快捷链接 -->
      <div class="quick-links">
        <a href={identity.github} target="_blank" rel="noopener noreferrer" class="q-chip">GitHub</a>
        <a href={`mailto:${identity.emails[0]}`} class="q-chip">Gmail</a>
        <a href={`mailto:${identity.emails[1]}`} class="q-chip">QQ 邮箱</a>
        <a href="/resume?tab=ai" class="q-chip">给AI</a>
        <a href="/rss.xml" target="_blank" rel="noopener noreferrer" class="q-chip">RSS</a>
        <a href="/llms.txt" target="_blank" rel="noopener noreferrer" class="q-chip">llms.txt</a>
      </div>
    </div>

    <!-- 2x2 数据概览卡片 -->
    <div class="stats-grid span-4">
      <a href="/blog" class="stat-tile">
        <span class="stat-num">{allPosts.length}</span>
        <span class="stat-label">篇博客</span>
      </a>
      <a href="/opensource" class="stat-tile">
        <span class="stat-num">{allWorks.length}</span>
        <span class="stat-label">个作品</span>
      </a>
      <a href="/opensource" class="stat-tile">
        <span class="stat-num">{totalStars}</span>
        <span class="stat-label">Stars</span>
      </a>
      <a href="/code/code" class="stat-tile">
        <span class="stat-num">{pets.length}</span>
        <span class="stat-label">只伙伴 🦔🐱</span>
      </a>
    </div>

    <!-- Row 2: 最近文章 + 独立专题 -->
    <div class="widget span-7">
      <div class="widget-head">
        <h2>最近写的</h2>
        <a href="/blog" class="widget-more">全部 →</a>
      </div>
      <div class="post-list">
        {#each recentPosts as post}
          <a href={`/blog/${post.path}`} class="post-row">
            <span class="post-row-title">{post.title}</span>
            {#if post.category}
              <span class="post-row-cat">{post.category}</span>
            {/if}
          </a>
        {/each}
      </div>
    </div>

    <div class="widget span-5">
      <div class="widget-head">
        <h2>长文专题</h2>
        <a href="/opensource" class="widget-more">更多 →</a>
      </div>
      <div class="essay-stack">
        {#each essays as essay}
          <a
            href={essay.url}
            target="_blank"
            rel="noopener noreferrer"
            class="essay-mini"
            class:deep-sea={essay.accent === 'deep-sea'}
            class:warm-skin={essay.accent === 'warm-skin'}
            class:dawn={essay.accent === 'dawn'}
          >
            <div class="essay-mini-top">
              <span class="essay-mini-icon" aria-hidden="true">{essay.icon}</span>
              <span class="essay-mini-label">{essay.label}</span>
              <span class="essay-mini-arrow" aria-hidden="true">↗</span>
            </div>
            <h3>{essay.title}</h3>
            <p>{essay.description}</p>
          </a>
        {/each}
      </div>
    </div>

    <!-- Row 3: 作品 + 技术栈与伙伴 -->
    <div class="widget span-8">
      <div class="widget-head">
        <h2>作品</h2>
        <a href="/opensource" class="widget-more">全部 →</a>
      </div>
      <div class="works-mini-grid">
        {#each products.slice(0, 4) as work}
          <a href={work.url} target="_blank" rel="noopener noreferrer" class="work-mini">
            {#if work.image}
              <img src={work.image} alt={work.name} class="work-thumb" loading="lazy" />
            {/if}
            <div class="work-mini-body">
              <span class="work-mini-label">{work.label}</span>
              <h3>{work.name}</h3>
            </div>
          </a>
        {/each}
      </div>
    </div>

    <div class="widget side-stack span-4">
      <div class="side-block">
        <div class="widget-head">
          <h2>平时用这些</h2>
          <a href="/resume?tab=stack" class="widget-more">更多 →</a>
        </div>
        <div class="tech-pills">
          {#each highlightTech as tech}
            <span class="tech-pill">{tech}</span>
          {/each}
        </div>
      </div>

      <div class="side-divider"></div>

      <a href="/code/code" class="pet-banner">
        <div class="pet-banner-text">
          <span class="pet-banner-title">扣嘚 &amp; 基米</span>
          <span class="pet-banner-sub">刺猬 &amp; 银渐层</span>
        </div>
        <span class="pet-banner-arrow">相册 →</span>
      </a>
    </div>

    <!-- Row 4: 游戏与小玩具 -->
    <div class="widget span-12">
      <div class="widget-head">
        <h2>玩一会儿</h2>
        <a href="/opensource" class="widget-more">全部 →</a>
      </div>
      <div class="play-grid">
        {#each playItems.slice(0, 4) as item}
          <a href={item.url} target="_blank" rel="noopener noreferrer" class="play-mini">
            <img src={item.image} alt="" width="800" height="450" loading="lazy" />
            <div class="play-mini-body">
              <span class="work-mini-label">{item.label}</span>
              <h3>{item.name}</h3>
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>
</div>

<style>
  .dashboard {
    max-width: 1120px;
    margin: 0 auto;
    padding: 1.5rem 1.25rem 2.5rem;
  }

  .bento-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.15rem;
  }

  .span-12 { grid-column: span 12; }
  .span-8 { grid-column: span 8; }
  .span-7 { grid-column: span 7; }
  .span-5 { grid-column: span 5; }
  .span-4 { grid-column: span 4; }

  @media (max-width: 900px) {
    .span-8, .span-7, .span-5, .span-4 {
      grid-column: span 12;
    }
  }

  /* 通用仪表盘卡片 */
  .widget {
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 16px;
    padding: 1.35rem;
    display: flex;
    flex-direction: column;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  :global([data-theme="dark"]) .widget {
    background: #242424;
    border-color: rgba(255, 255, 255, 0.08);
  }

  .widget-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.9rem;
  }

  .widget-head h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    color: #222;
  }

  :global([data-theme="dark"]) .widget-head h2 {
    color: #f0f0f0;
  }

  .widget-more {
    font-size: 0.8rem;
    color: #6c45a8;
    text-decoration: none;
    font-weight: 500;
  }

  .widget-more:hover {
    text-decoration: underline;
  }

  :global([data-theme="dark"]) .widget-more {
    color: #b49be0;
  }

  /* Hero 卡片 */
  .hero-widget {
    gap: 1.1rem;
    background: linear-gradient(135deg, #f8f5fc 0%, #ffffff 65%);
    border-color: rgba(108, 69, 168, 0.16);
  }

  :global([data-theme="dark"]) .hero-widget {
    background: linear-gradient(135deg, #2b2338 0%, #242424 65%);
    border-color: rgba(157, 133, 202, 0.22);
  }

  .hero-top {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .hero-avatar {
    width: 60px;
    height: 60px;
    border-radius: 16px;
    object-fit: cover;
    flex-shrink: 0;
    border: 2px solid rgba(108, 69, 168, 0.25);
  }

  .hero-meta {
    min-width: 0;
    flex: 1;
  }

  .hero-title-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .hero-title-row h1 {
    margin: 0;
    font-size: 1.75rem;
    font-weight: 900;
    letter-spacing: -0.02em;
    color: #222;
    line-height: 1.1;
  }

  :global([data-theme="dark"]) .hero-title-row h1 {
    color: #fff;
  }

  .accent {
    color: #6c45a8;
  }

  :global([data-theme="dark"]) .accent {
    color: #b49be0;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.76rem;
    padding: 0.22rem 0.65rem;
    border-radius: 999px;
    background: rgba(16, 185, 129, 0.12);
    color: #059669;
    font-weight: 500;
  }

  :global([data-theme="dark"]) .status-badge {
    background: rgba(16, 185, 129, 0.16);
    color: #34d399;
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }

  .hero-sub {
    margin: 0.35rem 0 0;
    font-size: 0.9rem;
    color: #555;
  }

  :global([data-theme="dark"]) .hero-sub {
    color: #bbb;
  }

  .slogan-tag {
    color: #ff3399;
    font-weight: 700;
  }

  /* 搜索框 */
  .search-wrap {
    position: relative;
  }

  .search-box {
    display: flex;
    gap: 0.5rem;
  }

  .search-input {
    flex: 1;
    padding: 0.65rem 0.95rem;
    font-size: 0.92rem;
    border: 1.5px solid rgba(0, 0, 0, 0.14);
    border-radius: 10px;
    background: #fff;
    color: #333;
    transition: border-color 0.2s;
  }

  :global([data-theme="dark"]) .search-input {
    background: #1a1a1a;
    border-color: rgba(255, 255, 255, 0.14);
    color: #fff;
  }

  .search-input:focus {
    outline: none;
    border-color: #6c45a8;
  }

  .search-btn {
    padding: 0.65rem 1.25rem;
    font-size: 0.9rem;
    font-weight: 600;
    border: none;
    border-radius: 10px;
    background: #6c45a8;
    color: #fff;
    cursor: pointer;
    transition: background 0.15s;
  }

  .search-btn:hover {
    background: #5a3890;
  }

  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 10px;
    margin-top: 0.35rem;
    max-height: 220px;
    overflow-y: auto;
    z-index: 100;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  }

  :global([data-theme="dark"]) .search-results {
    background: #2b2b2b;
    border-color: rgba(255, 255, 255, 0.12);
  }

  .result-item {
    width: 100%;
    padding: 0.65rem 0.9rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    text-align: left;
    background: none;
    border: none;
    color: inherit;
    font-size: 0.88rem;
    cursor: pointer;
  }

  .result-item:hover,
  .result-item.selected {
    background: rgba(108, 69, 168, 0.12);
  }

  .result-cat {
    font-size: 0.72rem;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    background: rgba(245, 158, 11, 0.18);
    color: #d97706;
    flex-shrink: 0;
  }

  :global([data-theme="dark"]) .result-cat {
    color: #fbbf24;
  }

  .result-item.no-result {
    color: #ef4444;
    cursor: default;
  }

  /* 快捷入口 */
  .quick-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .q-chip {
    font-size: 0.78rem;
    padding: 0.3rem 0.7rem;
    border-radius: 8px;
    text-decoration: none;
    color: #555;
    background: rgba(0, 0, 0, 0.045);
    border: 1px solid rgba(0, 0, 0, 0.06);
    transition: all 0.15s;
  }

  .q-chip:hover {
    color: #6c45a8;
    border-color: rgba(108, 69, 168, 0.35);
    background: rgba(108, 69, 168, 0.08);
  }

  :global([data-theme="dark"]) .q-chip {
    color: #ccc;
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.08);
  }

  :global([data-theme="dark"]) .q-chip:hover {
    color: #c3afdd;
    border-color: rgba(157, 133, 202, 0.4);
  }

  /* 2x2 数据概览 */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
  }

  .stat-tile {
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 16px;
    padding: 1.1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.25rem;
    text-decoration: none;
    color: inherit;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .stat-tile:hover {
    transform: translateY(-2px);
    border-color: rgba(108, 69, 168, 0.4);
    box-shadow: 0 6px 16px rgba(108, 69, 168, 0.1);
  }

  :global([data-theme="dark"]) .stat-tile {
    background: #242424;
    border-color: rgba(255, 255, 255, 0.08);
  }

  :global([data-theme="dark"]) .stat-tile:hover {
    border-color: rgba(157, 133, 202, 0.45);
  }

  .stat-num {
    font-size: 1.7rem;
    font-weight: 800;
    color: #6c45a8;
    line-height: 1.1;
  }

  :global([data-theme="dark"]) .stat-num {
    color: #b49be0;
  }

  .stat-label {
    font-size: 0.8rem;
    color: #666;
  }

  :global([data-theme="dark"]) .stat-label {
    color: #aaa;
  }

  /* 最近文章列表 */
  .post-list {
    flex: 1;
    justify-content: space-between;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .post-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.65rem 0.8rem;
    border-radius: 10px;
    text-decoration: none;
    color: inherit;
    transition: background 0.15s;
  }

  .post-row:hover {
    background: rgba(108, 69, 168, 0.08);
  }

  .post-row-title {
    font-size: 0.92rem;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .post-row-cat {
    flex-shrink: 0;
    font-size: 0.72rem;
    padding: 0.16rem 0.55rem;
    border-radius: 999px;
    background: rgba(245, 158, 11, 0.16);
    color: #d97706;
  }

  :global([data-theme="dark"]) .post-row-cat {
    color: #fbbf24;
  }

  /* 独立专题卡片 */
  .essay-stack {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    flex: 1;
  }

  .essay-mini {
    display: flex;
    flex-direction: column;
    padding: 0.95rem 1.05rem;
    border-radius: 12px;
    text-decoration: none;
    color: inherit;
    border: 1px solid rgba(0, 0, 0, 0.08);
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .essay-mini.deep-sea {
    background: linear-gradient(145deg, #eef5fb 0%, #ffffff 75%);
    border-color: rgba(37, 99, 166, 0.2);
  }

  .essay-mini.warm-skin {
    background: linear-gradient(145deg, #fdf5ef 0%, #ffffff 75%);
    border-color: rgba(194, 114, 72, 0.22);
  }

  .essay-mini.dawn {
    background: linear-gradient(145deg, #f5f0fd 0%, #ffffff 75%);
    border-color: rgba(108, 69, 168, 0.22);
  }

  :global([data-theme="dark"]) .essay-mini.dawn {
    background: linear-gradient(145deg, #2b2338 0%, #242424 75%);
    border-color: rgba(157, 133, 202, 0.3);
  }

  :global([data-theme="dark"]) .essay-mini.deep-sea {
    background: linear-gradient(145deg, #1b2838 0%, #242424 75%);
    border-color: rgba(96, 165, 250, 0.24);
  }

  :global([data-theme="dark"]) .essay-mini.warm-skin {
    background: linear-gradient(145deg, #322620 0%, #242424 75%);
    border-color: rgba(251, 146, 60, 0.24);
  }

  .essay-mini:hover {
    transform: translateY(-2px);
    border-color: #6c45a8;
  }

  .essay-mini-top {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    margin-bottom: 0.3rem;
  }

  .essay-mini-label {
    font-size: 0.73rem;
    color: #6c45a8;
    font-weight: 500;
  }

  :global([data-theme="dark"]) .essay-mini-label {
    color: #c3afdd;
  }

  .essay-mini-arrow {
    margin-left: auto;
    font-size: 0.85rem;
    opacity: 0.6;
  }

  .essay-mini h3 {
    margin: 0 0 0.25rem;
    font-size: 1rem;
    font-weight: 600;
  }

  .essay-mini p {
    margin: 0;
    font-size: 0.82rem;
    line-height: 1.5;
    color: #666;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :global([data-theme="dark"]) .essay-mini p {
    color: #aaa;
  }

  /* 作品 2x2 */
  .works-mini-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
  }

  @media (max-width: 560px) {
    .works-mini-grid {
      grid-template-columns: 1fr;
    }
  }

  .work-mini {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.7rem;
    border-radius: 12px;
    border: 1px solid rgba(0, 0, 0, 0.08);
    background: rgba(0, 0, 0, 0.02);
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s, transform 0.2s;
  }

  .work-mini:hover {
    border-color: #6c45a8;
    transform: translateY(-2px);
  }

  :global([data-theme="dark"]) .work-mini {
    background: rgba(255, 255, 255, 0.03);
    border-color: rgba(255, 255, 255, 0.08);
  }

  :global([data-theme="dark"]) .work-mini:hover {
    border-color: #9d85ca;
  }

  .work-thumb {
    width: 64px;
    height: 48px;
    border-radius: 8px;
    object-fit: cover;
    flex-shrink: 0;
    background: #141419;
  }

  .work-mini-body {
    min-width: 0;
  }

  .work-mini-label {
    display: block;
    font-size: 0.7rem;
    color: #6c45a8;
    font-weight: 500;
    margin-bottom: 0.15rem;
  }

  :global([data-theme="dark"]) .work-mini-label {
    color: #c3afdd;
  }

  .work-mini-body h3 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 游戏与小玩具 */
  .play-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.85rem;
  }

  @media (max-width: 760px) {
    .play-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .play-mini {
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid rgba(0, 0, 0, 0.08);
    background: rgba(0, 0, 0, 0.02);
    color: inherit;
    text-decoration: none;
    transition: border-color 0.2s, transform 0.2s;
  }

  .play-mini:hover {
    border-color: #6c45a8;
    transform: translateY(-2px);
  }

  :global([data-theme="dark"]) .play-mini {
    background: rgba(255, 255, 255, 0.03);
    border-color: rgba(255, 255, 255, 0.08);
  }

  :global([data-theme="dark"]) .play-mini:hover {
    border-color: #9d85ca;
  }

  .play-mini img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  .play-mini-body {
    padding: 0.7rem 0.8rem 0.8rem;
  }

  .play-mini-body h3 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 600;
  }

  /* 右下侧：技术栈 + 伙伴 */
  .side-stack {
    justify-content: space-between;
    gap: 1rem;
  }

  .tech-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tech-pill {
    font-size: 0.76rem;
    padding: 0.25rem 0.6rem;
    border-radius: 8px;
    background: rgba(108, 69, 168, 0.1);
    color: #6c45a8;
    font-weight: 500;
  }

  :global([data-theme="dark"]) .tech-pill {
    background: rgba(157, 133, 202, 0.16);
    color: #c3afdd;
  }

  .side-divider {
    height: 1px;
    background: rgba(0, 0, 0, 0.08);
  }

  :global([data-theme="dark"]) .side-divider {
    background: rgba(255, 255, 255, 0.08);
  }

  .pet-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.75rem 0.9rem;
    border-radius: 12px;
    background: rgba(108, 69, 168, 0.08);
    text-decoration: none;
    color: inherit;
    transition: background 0.15s;
  }

  .pet-banner:hover {
    background: rgba(108, 69, 168, 0.14);
  }

  .pet-banner-text {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .pet-banner-title {
    font-size: 0.9rem;
    font-weight: 600;
  }

  .pet-banner-sub {
    font-size: 0.75rem;
    color: #666;
  }

  :global([data-theme="dark"]) .pet-banner-sub {
    color: #aaa;
  }

  .pet-banner-arrow {
    font-size: 0.8rem;
    color: #6c45a8;
    font-weight: 600;
    flex-shrink: 0;
  }

  :global([data-theme="dark"]) .pet-banner-arrow {
    color: #c3afdd;
  }
</style>
