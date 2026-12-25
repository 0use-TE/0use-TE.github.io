<script lang="ts">
  import { goto } from '$app/navigation';
  import { onMount, tick } from 'svelte';
  import { allWorks, essays } from '$lib/data/profile';
  import { theme, toggleTheme } from '$lib/stores/theme';
  import { jimiPullsLamp } from '$lib/effects/jimi';
  import cachedPosts from '$lib/data/blog-index.json';
  import type { BlogPost } from '$lib/types';

  interface CommandItem {
    id: string;
    group: string;
    title: string;
    subtitle?: string;
    icon: string;
    keywords?: string;
    action: () => void;
  }

  let open = $state(false);
  let query = $state('');
  let selectedIndex = $state(0);
  let inputEl = $state<HTMLInputElement | null>(null);

  const blogPosts = cachedPosts as BlogPost[];

  const staticItems = $derived.by<CommandItem[]>(() => [
    {
      id: 'nav-home',
      group: '页面',
      title: '主页',
      subtitle: '/',
      icon: '🏠',
      keywords: 'home index',
      action: () => goto('/')
    },
    {
      id: 'nav-blog',
      group: '页面',
      title: '博客',
      subtitle: '文章与独立专题',
      icon: '📝',
      keywords: 'blog posts articles',
      action: () => goto('/blog')
    },
    {
      id: 'nav-works',
      group: '页面',
      title: '作品',
      subtitle: '我做过的全部东西',
      icon: '🌐',
      keywords: 'opensource projects works',
      action: () => goto('/opensource')
    },
    {
      id: 'nav-resume',
      group: '页面',
      title: '我？',
      subtitle: '关于我、技术栈、时间线与留言',
      icon: '👤',
      keywords: 'resume about me contact',
      action: () => goto('/resume')
    },
    {
      id: 'nav-pets',
      group: '页面',
      title: '伙伴',
      subtitle: '扣嘚（刺猬）和基米（猫）',
      icon: '🦔',
      keywords: 'pets code jimi cat hedgehog',
      action: () => goto('/code/code')
    },
    {
      id: 'action-theme',
      group: '操作',
      title: $theme === 'dark' ? '切换到浅色模式' : '切换到深色模式',
      subtitle: '切换网站配色主题',
      icon: $theme === 'dark' ? '☀️' : '🌙',
      keywords: 'theme dark light mode',
      action: () => {
        const button = document.querySelector('.theme-toggle');
        if (button) jimiPullsLamp(button, toggleTheme);
        else toggleTheme();
      }
    },
    {
      id: 'action-ai',
      group: '操作',
      title: '给 AI 的背景卡',
      subtitle: '/resume?tab=ai · /api/me.md',
      icon: '🤖',
      keywords: 'ai llm me.md llms.txt',
      action: () => goto('/resume?tab=ai')
    },
    {
      id: 'action-rss',
      group: '操作',
      title: 'RSS 订阅源',
      subtitle: '/rss.xml',
      icon: '📡',
      keywords: 'rss feed xml subscribe',
      action: () => window.open('/rss.xml', '_blank', 'noopener,noreferrer')
    },
    ...essays.map((e) => ({
      id: `essay-${e.slug}`,
      group: '独立专题',
      title: e.title,
      subtitle: e.label,
      icon: e.icon,
      keywords: `${e.slug} ${e.subtitle} ${e.description}`,
      action: () => window.open(e.url, '_blank', 'noopener,noreferrer')
    })),
    ...allWorks
      .filter((w) => !essays.some((e) => e.url === w.url))
      .map((w) => ({
        id: `work-${w.url}`,
        group: '作品',
        title: w.name,
        subtitle: w.label,
        icon: '✨',
        keywords: `${w.url} ${w.description}`,
        action: () => window.open(w.url, '_blank', 'noopener,noreferrer')
      }))
  ]);

  const results = $derived.by<CommandItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...staticItems.filter((i) => i.group === '独立专题' || i.group === '页面' || i.group === '操作'),
        ...blogPosts.slice(0, 5).map((p) => ({
          id: `post-${p.path}`,
          group: '最近文章',
          title: p.title,
          subtitle: p.category || '博客',
          icon: '📄',
          action: () => goto(`/blog/${p.path}`)
        }))
      ];
    }

    const matchedStatic = staticItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        (item.keywords && item.keywords.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );

    const matchedPosts: CommandItem[] = blogPosts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.category && p.category.toLowerCase().includes(q))
      )
      .slice(0, 12)
      .map((p) => ({
        id: `post-${p.path}`,
        group: '博客文章',
        title: p.title,
        subtitle: p.category || '博客',
        icon: '📄',
        action: () => goto(`/blog/${p.path}`)
      }));

    return [...matchedStatic, ...matchedPosts];
  });

  $effect(() => {
    query;
    selectedIndex = 0;
  });

  async function openPalette() {
    open = true;
    query = '';
    selectedIndex = 0;
    await tick();
    inputEl?.focus();
  }

  function closePalette() {
    open = false;
  }

  function runItem(item: CommandItem) {
    closePalette();
    item.action();
  }

  function handleKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (open) {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    if (!open) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        selectedIndex = (selectedIndex + 1) % results.length;
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        selectedIndex = (selectedIndex - 1 + results.length) % results.length;
      }
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      runItem(results[selectedIndex]);
    }
  }

  onMount(() => {
    const onCustomOpen = () => openPalette();
    window.addEventListener('keydown', handleKeydown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  });
</script>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="cmd-backdrop" onclick={closePalette}>
    <div
      class="cmd-modal"
      role="dialog"
      aria-modal="true"
      aria-label="全站搜索与命令面板"
      onclick={(e) => e.stopPropagation()}
    >
      <div class="cmd-header">
        <span class="cmd-search-icon" aria-hidden="true">⌘</span>
        <input
          bind:this={inputEl}
          bind:value={query}
          type="text"
          class="cmd-input"
          placeholder="搜索文章、作品、专题，或输入命令..."
        />
        <kbd class="cmd-esc">ESC</kbd>
      </div>

      <div class="cmd-list">
        {#if results.length === 0}
          <div class="cmd-empty">没有找到匹配的内容</div>
        {:else}
          {#each results as item, i (item.id)}
            {#if i === 0 || results[i - 1].group !== item.group}
              <div class="cmd-group">{item.group}</div>
            {/if}
            <button
              type="button"
              class="cmd-item"
              class:selected={i === selectedIndex}
              onmouseenter={() => (selectedIndex = i)}
              onclick={() => runItem(item)}
            >
              <span class="cmd-item-icon" aria-hidden="true">{item.icon}</span>
              <span class="cmd-item-main">
                <span class="cmd-item-title">{item.title}</span>
                {#if item.subtitle}
                  <span class="cmd-item-sub">{item.subtitle}</span>
                {/if}
              </span>
              <span class="cmd-item-enter" aria-hidden="true">↵</span>
            </button>
          {/each}
        {/if}
      </div>

      <div class="cmd-footer">
        <span>↑↓ 选择</span>
        <span>↵ 打开</span>
        <span>ESC 关闭</span>
      </div>
    </div>
  </div>
{/if}

<style>
  .cmd-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 15, 20, 0.45);
    backdrop-filter: blur(4px);
    z-index: 2000;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 12vh 1rem 1rem;
  }

  .cmd-modal {
    width: 100%;
    max-width: 580px;
    background: #fff;
    border-radius: 14px;
    border: 1px solid rgba(0, 0, 0, 0.12);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    color: #333;
  }

  :global([data-theme="dark"]) .cmd-modal {
    background: #1f1f24;
    border-color: rgba(255, 255, 255, 0.14);
    color: #f0f0f0;
  }

  .cmd-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }

  :global([data-theme="dark"]) .cmd-header {
    border-bottom-color: rgba(255, 255, 255, 0.08);
  }

  .cmd-search-icon {
    font-size: 1rem;
    color: #6c45a8;
    font-weight: 700;
  }

  :global([data-theme="dark"]) .cmd-search-icon {
    color: #c3afdd;
  }

  .cmd-input {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    font-size: 1rem;
    color: inherit;
  }

  .cmd-esc {
    font-size: 0.7rem;
    padding: 0.2rem 0.45rem;
    border-radius: 6px;
    background: rgba(0, 0, 0, 0.06);
    color: #777;
    font-family: inherit;
  }

  :global([data-theme="dark"]) .cmd-esc {
    background: rgba(255, 255, 255, 0.08);
    color: #aaa;
  }

  .cmd-list {
    max-height: 52vh;
    overflow-y: auto;
    padding: 0.5rem;
  }

  .cmd-group {
    font-size: 0.72rem;
    font-weight: 600;
    color: #888;
    padding: 0.5rem 0.65rem 0.25rem;
  }

  .cmd-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.6rem 0.75rem;
    border: none;
    border-radius: 9px;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
    transition: background 0.12s;
  }

  .cmd-item.selected {
    background: rgba(108, 69, 168, 0.12);
  }

  :global([data-theme="dark"]) .cmd-item.selected {
    background: rgba(157, 133, 202, 0.2);
  }

  .cmd-item-icon {
    font-size: 1.05rem;
    width: 1.4rem;
    text-align: center;
    flex-shrink: 0;
  }

  .cmd-item-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .cmd-item-title {
    font-size: 0.92rem;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cmd-item-sub {
    font-size: 0.76rem;
    color: #777;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :global([data-theme="dark"]) .cmd-item-sub {
    color: #999;
  }

  .cmd-item-enter {
    font-size: 0.8rem;
    color: #6c45a8;
    opacity: 0;
  }

  .cmd-item.selected .cmd-item-enter {
    opacity: 1;
  }

  :global([data-theme="dark"]) .cmd-item-enter {
    color: #c3afdd;
  }

  .cmd-empty {
    padding: 2rem 1rem;
    text-align: center;
    font-size: 0.9rem;
    color: #888;
  }

  .cmd-footer {
    display: flex;
    gap: 1rem;
    padding: 0.55rem 1rem;
    font-size: 0.74rem;
    color: #888;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    background: rgba(0, 0, 0, 0.02);
  }

  :global([data-theme="dark"]) .cmd-footer {
    border-top-color: rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.02);
  }
</style>
