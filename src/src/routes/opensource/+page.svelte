<script lang="ts">
  import { allWorks, workCategories, type WorkCategory } from '$lib/data/profile';
  import githubStars from '$lib/data/github-stars.json';

  let selected = $state<WorkCategory | null>(null);
  let works = $derived(selected ? allWorks.filter((w) => w.category === selected) : allWorks);

  function getStars(repo?: string): number | null {
    const key = repo?.replace('https://github.com/', '');
    const count = githubStars[key as keyof typeof githubStars];
    return typeof count === 'number' ? count : null;
  }
</script>

<svelte:head>
  <title>作品 · Ouse</title>
  <meta name="description" content="Ouse 做过的全部东西：桌面软件、安卓应用、网页游戏、小玩具、开源库、嵌入式项目和长文。" />
</svelte:head>

<div class="works-page">
  <h1 class="title">作品</h1>

  <div class="filter-bar" role="group" aria-label="作品分类">
    {#each [null, ...workCategories] as category}
      <button
        type="button"
        class="filter-pill"
        class:active={selected === category}
        aria-pressed={selected === category}
        onclick={() => (selected = category)}
      >
        {category ?? '全部'}
      </button>
    {/each}
  </div>

  <div class="work-grid">
    {#each works as work (work.url)}
      {@const stars = getStars(work.repo)}
      <article class="work-card">
        <a
          class="cover"
          class:contain={work.imageFit === 'contain'}
          class:cover-placeholder={!work.image}
          href={work.url}
          target="_blank"
          rel="noopener noreferrer"
          tabindex="-1"
          aria-hidden="true"
        >
          {#if work.image}
            <img src={work.image} alt="" loading="lazy" />
          {:else}
            {work.name}
          {/if}
        </a>
        <div class="card-body">
          <span class="work-label">{work.label}{stars ? ` · ⭐ ${stars}` : ''}</span>
          <h2 class="work-name">{work.name}</h2>
          <p class="description">{work.description}</p>
          <div class="links">
            {#if work.url !== work.repo}
              <a href={work.url} target="_blank" rel="noopener noreferrer" class="link primary">
                {work.cta ?? '打开'} ↗<span class="sr-only">（{work.name}，在新标签页打开）</span>
              </a>
            {/if}
            {#if work.repo}
              <a href={work.repo} target="_blank" rel="noopener noreferrer" class="link" class:primary={work.url === work.repo}>
                仓库 ↗<span class="sr-only">（{work.name}，在新标签页打开）</span>
              </a>
            {/if}
          </div>
        </div>
      </article>
    {/each}
  </div>
</div>

<style>
  .filter-bar {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1.25rem 0 2rem;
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

  .works-page {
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

  .work-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.25rem;
  }

  .work-card {
    display: flex;
    flex-direction: column;
    border-radius: 12px;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease;
    overflow: hidden;
  }

  :global([data-theme='dark']) .work-card {
    background: #2d2d2d;
    border-color: rgba(255, 255, 255, 0.1);
  }

  .work-card:hover {
    border-color: rgba(108, 69, 168, 0.4);
    box-shadow: 0 4px 16px rgba(108, 69, 168, 0.12);
    transform: translateY(-2px);
  }

  .cover {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #f0f0f0;
  }

  :global([data-theme='dark']) .cover {
    background: #1a1a1a;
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

  .card-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 1.25rem;
  }

  .work-label {
    color: #6c45a8;
    font-size: 0.75rem;
    font-weight: 500;
  }

  :global([data-theme='dark']) .work-label {
    color: #c3afdd;
  }

  .work-name {
    overflow-wrap: anywhere;
    margin: 0.3rem 0 0.5rem;
    font-size: 1.1rem;
    font-weight: 600;
    line-height: 1.3;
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

  .cover-placeholder {
    padding: 1rem;
    box-sizing: border-box;
    text-decoration: none;
    text-align: center;
    font-size: 1.15rem;
    font-weight: 600;
    color: #6c45a8;
    overflow-wrap: anywhere;
  }

  :global([data-theme='dark']) .cover-placeholder {
    background: linear-gradient(135deg, #30253f, #1f2a35);
    color: #c3afdd;
  }
</style>
