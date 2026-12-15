<script lang="ts">
  import { projects, essays } from '$lib/data/profile';
  import githubStars from '$lib/data/github-stars.json';

  type WorkFilter = 'all' | 'products' | 'essays' | 'opensource';
  let activeFilter = $state<WorkFilter>('all');

  const filters: { id: WorkFilter; label: string }[] = [
    { id: 'all', label: '全部' },
    { id: 'products', label: '精选作品' },
    { id: 'essays', label: '专题与随笔' },
    { id: 'opensource', label: '开源项目' }
  ];

  function getStars(repo?: string): number | null {
    if (!repo) return null;
    const count = githubStars[repo as keyof typeof githubStars];
    return typeof count === 'number' ? count : null;
  }
</script>

<svelte:head>
  <title>作品 · Ouse</title>
  <meta name="description" content="Ouse 的精选作品、交互专题与开源项目：Perch、OusePet、OusePocket、KodoLauncher、BrakeLord、ReSerialSync、潜入水面之下、我是怎么把脸救回来的，以及各类开发库和小工具。" />
</svelte:head>

<div class="opensource-page">
  <h1 class="title">Ouse 的作品</h1>
  <p class="subtitle">我做的产品、交互专题、开源项目和有趣的小工具</p>

  <div class="divider"></div>

  <div class="filter-bar" role="tablist" aria-label="筛选作品分类">
    {#each filters as item}
      <button
        type="button"
        role="tab"
        aria-selected={activeFilter === item.id}
        class="filter-pill"
        class:active={activeFilter === item.id}
        onclick={() => (activeFilter = item.id)}
      >
        {item.label}
      </button>
    {/each}
  </div>

  {#if activeFilter === 'all' || activeFilter === 'products'}
  <section class="products-section" aria-labelledby="products-heading">
    <h2 id="products-heading" class="section-title">精选作品</h2>
    <article class="product-feature game-feature">
      <a class="product-preview game-preview" href="https://0use.net/Perch/" target="_blank" rel="noopener noreferrer" aria-label="查看栖点 Perch 主页（在新标签页打开）">
        <img src="/images/products/perch.png" alt="栖点 Perch 效率岛概览：时间、天气、月历、待办与笔记" width="1526" height="560" loading="lazy" />
      </a>
      <div class="product-info">
        <span class="product-label">桌面效率岛 · Avalonia / .NET</span>
        <h3>栖点 · Perch</h3>
        <p>常驻屏幕顶部的效率岛，悬停展开、离开收起。把音乐控制、番茄钟、待办、笔记、天气、文件中转与 AI 助手放在随手可达的位置。</p>
        <span class="product-domain">0use.net/Perch</span>
      </div>
      <div class="game-links">
        <a class="link primary" href="https://0use.net/Perch/" target="_blank" rel="noopener noreferrer">项目主页 ↗<span class="sr-only">（在新标签页打开）</span></a>
        <a class="link" href="https://github.com/0use-TE/Perch" target="_blank" rel="noopener noreferrer">仓库 ↗<span class="sr-only">（在新标签页打开）</span></a>
      </div>
    </article>
    <article class="product-feature game-feature">
      <a class="product-preview game-preview" href="https://0use.net/OusePet/" target="_blank" rel="noopener noreferrer" aria-label="查看有宠相簿 OusePet 主页（在新标签页打开）">
        <img src="/images/products/ousepet.webp" alt="有宠相簿 OusePet 宠物档案：猫咪和刺猬的封面、名称与照片视频数量" width="1440" height="750" loading="lazy" />
      </a>
      <div class="product-info">
        <span class="product-label">自托管宠物相簿 · NAS / Docker</span>
        <h3>有宠相簿 · OusePet</h3>
        <p>为猫咪和刺猬准备的自托管相簿。本地识别照片与视频中的宠物，整理专属档案，按时间浏览日常，并把珍贵片段收进回忆、分享给朋友。</p>
        <span class="product-domain">0use.net/OusePet</span>
      </div>
      <div class="game-links">
        <a class="link primary" href="https://0use.net/OusePet/" target="_blank" rel="noopener noreferrer">项目主页 ↗<span class="sr-only">（在新标签页打开）</span></a>
        <a class="link" href="https://github.com/0use-TE/OusePet" target="_blank" rel="noopener noreferrer">仓库 ↗<span class="sr-only">（在新标签页打开）</span></a>
      </div>
    </article>
    <article class="product-feature game-feature">
      <a class="product-preview game-preview" href="https://0use.net/OusePocket/" target="_blank" rel="noopener noreferrer" aria-label="查看 OusePocket 主页（在新标签页打开）">
        <img src="/images/products/ousepocket.jpg" alt="OusePocket 桌面：状态栏、应用图标与分页" width="320" height="480" loading="lazy" />
      </a>
      <div class="product-info">
        <span class="product-label">口袋设备系统 · ESP32-P4</span>
        <h3>OusePocket</h3>
        <p>运行在 ESP32-P4 上的轻量多媒体应用框架。原生 LVGL 桌面与全面屏手势，独立应用以 JSON＋JavaScript 编写并打包为 BPK，支持应用商店安装、相机、相册与音乐。</p>
        <span class="product-domain">0use.net/OusePocket</span>
      </div>
      <div class="game-links">
        <a class="link primary" href="https://0use.net/OusePocket/" target="_blank" rel="noopener noreferrer">项目主页 ↗<span class="sr-only">（在新标签页打开）</span></a>
        <a class="link" href="https://github.com/0use-TE/OusePocket" target="_blank" rel="noopener noreferrer">仓库 ↗<span class="sr-only">（在新标签页打开）</span></a>
      </div>
    </article>
    <a class="product-feature" href="https://kodolauncher.com" target="_blank" rel="noopener noreferrer">
      <div class="product-preview">
        <img src="/images/products/kodo-home.jpg" alt="KodoLauncher 主屏：系统状态、天气、常用应用和终端" width="886" height="1920" />
        <img src="/images/products/kodo-apps.jpg" alt="KodoLauncher 应用列表" width="886" height="1920" loading="lazy" />
      </div>
      <div class="product-info">
        <span class="product-label">Android 启动器</span>
        <h3>KodoLauncher</h3>
        <p>终端原生 Android 启动器。用指令直达应用，用 HUD 一眼查看系统状态、天气与常用应用，让手机桌面更有秩序。</p>
        <span class="product-domain">kodolauncher.com</span>
      </div>
      <span class="product-cta">了解 KodoLauncher <span aria-hidden="true">↗</span><span class="sr-only">（访问官网，在新标签页打开）</span></span>
    </a>
    <article class="product-feature game-feature">
      <a class="product-preview game-preview" href="https://0use.net/BrakeLord/" target="_blank" rel="noopener noreferrer" aria-label="试玩尊不住了（在新标签页打开）">
        <img src="/images/products/brakelord.png" alt="尊不住了游戏选车界面：夕阳下的公路、尊界 V800 与开始挑战按钮" width="1860" height="984" loading="lazy" />
      </a>
      <div class="product-info">
        <span class="product-label">网页游戏 · 讽刺作品</span>
        <h3>尊不住了 · BrakeLord</h3>
        <p>以尊界为题材的讽刺驾驶小游戏。选一辆车，在夕阳下的公路上开始挑战，或和朋友来一场同屏对战。</p>
        <span class="product-domain">0use.net/BrakeLord</span>
      </div>
      <div class="game-links">
        <a class="link primary" href="https://0use.net/BrakeLord/" target="_blank" rel="noopener noreferrer">开始游戏 ↗<span class="sr-only">（在新标签页打开）</span></a>
        <a class="link" href="https://github.com/wuxi-game-dev/BrakeLord" target="_blank" rel="noopener noreferrer">仓库 ↗<span class="sr-only">（在新标签页打开）</span></a>
      </div>
    </article>
    <article class="product-feature game-feature">
      <a class="product-preview game-preview" href="https://github.com/0use-TE/ReSerialSync" target="_blank" rel="noopener noreferrer" aria-label="查看 ReSerialSync 仓库（在新标签页打开）">
        <img src="/images/products/reserialsync.png" alt="ReSerialSync 串口调试界面：多串口会话、收发面板与 AI 助手实机通信" width="1920" height="1032" loading="lazy" />
      </a>
      <div class="product-info">
        <span class="product-label">串口调试工具 · Windows / Linux</span>
        <h3>ReSerialSync</h3>
        <p>基于 Avalonia 与 .NET 的串口调试工具。支持多串口独立会话、文本/HEX 收发、可停靠布局和 AI 助手，让设备调试更顺手。</p>
        <span class="product-domain">Avalonia 12 · .NET 10 · Native AOT</span>
      </div>
      <div class="game-links">
        <a class="link primary" href="https://github.com/0use-TE/ReSerialSync" target="_blank" rel="noopener noreferrer">仓库 ↗<span class="sr-only">（在新标签页打开）</span></a>
        <a class="link" href="https://github.com/0use-TE/ReSerialSync/blob/main/docs/zh-CN/releases.md" target="_blank" rel="noopener noreferrer">下载说明 ↗<span class="sr-only">（在新标签页打开）</span></a>
      </div>
    </article>
  </section>
  {/if}

  {#if activeFilter === 'all' || activeFilter === 'essays'}
  <section class="essays-section" aria-labelledby="essays-heading">
    <h2 id="essays-heading" class="section-title">专题与随笔</h2>
    <p class="section-description">用独立网页承载的个人故事、交互长文与生活笔记</p>
    <div class="essays-grid">
      {#each essays as essay}
        <article class="essay-card" class:deep-sea={essay.accent === 'deep-sea'} class:warm-skin={essay.accent === 'warm-skin'}>
          <div class="essay-meta">
            <span class="essay-icon" aria-hidden="true">{essay.icon}</span>
            <span class="product-label">{essay.label}</span>
          </div>
          <h3>
            <a href={essay.url} target="_blank" rel="noopener noreferrer">{essay.title}</a>
          </h3>
          <p class="essay-desc">{essay.description}</p>
          <span class="product-domain">{essay.domain}</span>
          <div class="game-links essay-links">
            <a class="link primary" href={essay.url} target="_blank" rel="noopener noreferrer">
              {essay.cta} ↗<span class="sr-only">（在新标签页打开）</span>
            </a>
            <a class="link" href={essay.repo} target="_blank" rel="noopener noreferrer">
              仓库 ↗<span class="sr-only">（在新标签页打开）</span>
            </a>
          </div>
        </article>
      {/each}
    </div>
  </section>
  {/if}

  {#if activeFilter === 'all' || activeFilter === 'opensource'}
  <section aria-labelledby="opensource-heading">
  <h2 id="opensource-heading" class="section-title">开源项目</h2>
  <p class="section-description">如果对你有用，欢迎 Star ⭐</p>
  <div class="project-grid">
    {#each projects as project}
      <article class="project-card">
        {#if project.image}
          <div class="cover" class:contain={project.imageFit === 'contain'}>
            <img src={project.image} alt="{project.name} 预览图" loading="lazy" />
          </div>
        {:else}
          <div class="cover cover-placeholder">
            <span>📋</span>
          </div>
        {/if}

        <div class="card-body">
        <div class="card-top">
          <h2>{project.name}</h2>
          <span class="platform">{project.platform === 'github' ? 'GitHub' : 'Gitee'}</span>
        </div>

        <p class="description">{project.description}</p>

        <div class="tags">
          {#each project.tags as tag}
            <span class="tag">{tag}</span>
          {/each}
          {#if project.githubRepo && getStars(project.githubRepo) !== null}
            <span class="tag stars">
              ⭐ {getStars(project.githubRepo)}
            </span>
          {/if}
        </div>

        <div class="links">
          {#if project.marketplace}
            <a href={project.marketplace} target="_blank" rel="noopener noreferrer" class="link primary">
              安装扩展<span class="sr-only">（VS Code Marketplace，在新标签页打开）</span>
            </a>
          {/if}
          <a href={project.url} target="_blank" rel="noopener noreferrer" class="link" class:primary={!project.marketplace}>
            仓库
          </a>
          {#if project.docs}
            <a href={project.docs} target="_blank" rel="noopener noreferrer" class="link">
              文档
            </a>
          {/if}
        </div>
        </div>
      </article>
    {/each}
  </div>
  </section>
  {/if}
</div>

<style>
  .filter-bar {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 2rem;
  }

  .filter-pill {
    padding: 0.42rem 1rem;
    font-size: 0.88rem;
    font-weight: 500;
    border-radius: 999px;
    border: 1px solid rgba(108, 69, 168, 0.25);
    background: #fff;
    color: #555;
    cursor: pointer;
    transition: all 0.15s;
  }

  .filter-pill:hover {
    border-color: #6c45a8;
    color: #6c45a8;
  }

  .filter-pill.active {
    background: #6c45a8;
    border-color: #6c45a8;
    color: #fff;
  }

  :global([data-theme='dark']) .filter-pill {
    background: #282828;
    border-color: rgba(157, 133, 202, 0.3);
    color: #ccc;
  }

  :global([data-theme='dark']) .filter-pill:hover {
    border-color: #9d85ca;
    color: #c3afdd;
  }

  :global([data-theme='dark']) .filter-pill.active {
    background: #6c45a8;
    border-color: #6c45a8;
    color: #fff;
  }

  .essays-section {
    margin-bottom: 2.5rem;
  }

  .essays-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }

  @media (max-width: 680px) {
    .essays-grid {
      grid-template-columns: 1fr;
    }
  }

  .essay-card {
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    border-radius: 16px;
    border: 1px solid rgba(108, 69, 168, 0.18);
    background: #fff;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  }

  .essay-card.deep-sea {
    background: linear-gradient(145deg, #edf4fb 0%, #ffffff 70%);
    border-color: rgba(37, 99, 166, 0.22);
  }

  .essay-card.warm-skin {
    background: linear-gradient(145deg, #fdf4ed 0%, #ffffff 70%);
    border-color: rgba(194, 114, 72, 0.24);
  }

  .essay-card:hover {
    border-color: #6c45a8;
    box-shadow: 0 6px 18px rgba(108, 69, 168, 0.1);
    transform: translateY(-2px);
  }

  :global([data-theme='dark']) .essay-card.deep-sea {
    background: linear-gradient(145deg, #1b2838 0%, #242424 72%);
    border-color: rgba(96, 165, 250, 0.28);
  }

  :global([data-theme='dark']) .essay-card.warm-skin {
    background: linear-gradient(145deg, #322620 0%, #242424 72%);
    border-color: rgba(251, 146, 60, 0.28);
  }

  :global([data-theme='dark']) .essay-card:hover {
    border-color: #9d85ca;
  }

  .essay-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.45rem;
  }

  .essay-icon {
    font-size: 1.25rem;
    line-height: 1;
  }

  .essay-card h3 {
    margin: 0.2rem 0 0.6rem;
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1.35;
  }

  .essay-card h3 a {
    color: inherit;
    text-decoration: none;
  }

  .essay-card h3 a:hover {
    color: #6c45a8;
  }

  :global([data-theme='dark']) .essay-card h3 a:hover {
    color: #c3afdd;
  }

  .essay-desc {
    margin: 0 0 0.85rem;
    color: #555;
    font-size: 0.92rem;
    line-height: 1.65;
    flex: 1;
  }

  :global([data-theme='dark']) .essay-desc {
    color: #ccc;
  }

  .essay-links {
    margin-top: 1rem;
  }

  .section-title {
    margin: 0 0 1rem;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .section-description {
    margin: -0.5rem 0 1.25rem;
    color: #666;
    font-size: 0.9rem;
  }

  .products-section {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2.5rem;
  }

  .products-section > .section-title {
    margin-bottom: 0;
  }

  .product-feature {
    display: grid;
    grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
    align-items: center;
    gap: 1.5rem;
    padding: 2rem;
    border: 1px solid rgba(108, 69, 168, 0.2);
    border-radius: 16px;
    background: linear-gradient(135deg, #f4effb, #fff);
    color: inherit;
    text-decoration: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .product-feature:hover {
    border-color: #6c45a8;
    box-shadow: 0 4px 16px rgba(108, 69, 168, 0.12);
  }

  .product-preview.game-preview {
    padding: 0;
    overflow: hidden;
  }

  .product-preview.game-preview img {
    width: 100%;
    border: 0;
    border-radius: 0;
  }

  .game-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .game-links a:focus-visible,
  .game-preview:focus-visible {
    outline: 3px solid #6c45a8;
    outline-offset: 4px;
  }

  .product-feature:focus-visible {
    outline: 3px solid #6c45a8;
    outline-offset: 4px;
  }

  .product-preview {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    grid-row: span 2;
    padding: 1rem;
    border-radius: 12px;
    background: #141419;
  }

  .product-preview img {
    width: calc((100% - 0.75rem) / 2);
    height: auto;
    display: block;
    border-radius: 6px;
    border: 1px solid #333;
  }

  .product-info {
    flex: 1;
    min-width: 0;
  }

  .product-label {
    color: #6c45a8;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .product-info h3 {
    margin: 0.3rem 0 0.5rem;
    font-size: 1.5rem;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .product-info p {
    margin: 0 0 0.75rem;
    color: #555;
    font-size: 0.95rem;
    line-height: 1.65;
  }

  .product-domain {
    color: #666;
    font-size: 0.8rem;
  }

  .product-cta {
    justify-self: start;
    flex-shrink: 0;
    padding: 0.7rem 1rem;
    border-radius: 8px;
    background: #6c45a8;
    color: #fff;
    font-size: 0.9rem;
    font-weight: 500;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  :global([data-theme='dark']) .product-feature {
    background: linear-gradient(135deg, #30253f, #242424);
    border-color: rgba(157, 133, 202, 0.35);
  }

  :global([data-theme='dark']) .product-feature:hover {
    border-color: #9d85ca;
  }

  :global([data-theme='dark']) .product-label {
    color: #c3afdd;
  }

  :global([data-theme='dark']) .product-info p {
    color: #ccc;
  }

  :global([data-theme='dark']) .product-domain,
  :global([data-theme='dark']) .section-description {
    color: #aaa;
  }

  @media (max-width: 600px) {
    .product-feature {
      grid-template-columns: minmax(0, 1fr);
      gap: 1rem;
      padding: 1.25rem;
    }

    .product-preview {
      grid-row: auto;
      width: 100%;
      max-width: 300px;
      box-sizing: border-box;
      justify-self: center;
    }

    .product-info h3 {
      font-size: 1.25rem;
    }

    .product-cta {
      width: 100%;
      box-sizing: border-box;
      text-align: center;
    }
  }

  .opensource-page {
    max-width: 960px;
    margin: 0 auto;
    padding: 2rem 1rem 3rem;
  }

  .title {
    font-size: 1.75rem;
    font-weight: 600;
    color: #333;
    text-align: center;
    margin: 0;
  }

  :global([data-theme='dark']) .title {
    color: #fff;
  }

  .subtitle {
    text-align: center;
    color: #666;
    margin: 0.5rem 0 0;
    font-size: 0.95rem;
  }

  :global([data-theme='dark']) .subtitle {
    color: #aaa;
  }

  .divider {
    width: 50%;
    max-width: 320px;
    height: 1px;
    background: rgba(0, 0, 0, 0.15);
    margin: 1.5rem auto 2rem;
  }

  :global([data-theme='dark']) .divider {
    background: rgba(255, 255, 255, 0.15);
  }

  .project-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.25rem;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    border-radius: 12px;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease;
    overflow: hidden;
  }

  .cover {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #f0f0f0;
  }

  .cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .cover.contain img {
    object-fit: contain;
    padding: 0.75rem;
    box-sizing: border-box;
  }

  .cover-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, rgba(108, 69, 168, 0.12), rgba(79, 172, 254, 0.12));
  }

  .cover-placeholder span {
    font-size: 2.5rem;
    opacity: 0.6;
  }

  .card-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 1.25rem;
  }

  :global([data-theme='dark']) .cover {
    background: #1a1a1a;
  }

  :global([data-theme='dark']) .project-card {
    background: #2d2d2d;
    border-color: rgba(255, 255, 255, 0.1);
  }

  .project-card:hover {
    border-color: rgba(108, 69, 168, 0.4);
    box-shadow: 0 4px 16px rgba(108, 69, 168, 0.12);
    transform: translateY(-2px);
  }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .card-top h2 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: #6c45a8;
    line-height: 1.3;
  }

  :global([data-theme='dark']) .card-top h2 {
    color: #9d85ca;
  }

  .platform {
    flex-shrink: 0;
    font-size: 0.7rem;
    padding: 0.2rem 0.5rem;
    border-radius: 999px;
    background: rgba(108, 69, 168, 0.1);
    color: #6c45a8;
  }

  :global([data-theme='dark']) .platform {
    background: rgba(157, 133, 202, 0.15);
    color: #9d85ca;
  }

  .description {
    flex: 1;
    margin: 0 0 1rem;
    font-size: 0.9rem;
    line-height: 1.65;
    color: #555;
  }

  :global([data-theme='dark']) .description {
    color: #ccc;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 1rem;
  }

  .tag {
    font-size: 0.72rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: rgba(245, 158, 11, 0.15);
    color: #d97706;
  }

  :global([data-theme='dark']) .tag {
    background: rgba(245, 158, 11, 0.2);
    color: #fbbf24;
  }

  .tag.stars {
    background: rgba(108, 69, 168, 0.12);
    color: #6c45a8;
  }

  :global([data-theme='dark']) .tag.stars {
    background: rgba(157, 133, 202, 0.15);
    color: #9d85ca;
  }

  .links {
    display: flex;
    gap: 0.75rem;
    margin-top: auto;
  }

  .link {
    font-size: 0.85rem;
    padding: 0.4rem 0.9rem;
    border-radius: 8px;
    text-decoration: none;
    border: 1px solid rgba(108, 69, 168, 0.35);
    color: #6c45a8;
    transition: all 0.15s;
  }

  .link:hover {
    background: rgba(108, 69, 168, 0.08);
  }

  .link.primary {
    background: #6c45a8;
    border-color: #6c45a8;
    color: #fff;
  }

  .link.primary:hover {
    background: #5a3a8f;
    border-color: #5a3a8f;
  }

  :global([data-theme='dark']) .link {
    color: #9d85ca;
    border-color: rgba(157, 133, 202, 0.4);
  }

  :global([data-theme='dark']) .link.primary {
    background: #6c45a8;
    color: #fff;
  }
</style>
