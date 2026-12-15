<script lang="ts">
  import { identity } from '$lib/data/profile';
</script>

<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-left">
      <span class="brand">© {new Date().getFullYear()} {identity.name}</span>
      <span class="sep" aria-hidden="true">·</span>
      <span class="slogan">{identity.slogan}</span>
    </div>

    <nav class="footer-links" aria-label="站点链接">
      <a href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS</a>
      <a href="/llms.txt" target="_blank" rel="noopener noreferrer">llms.txt</a>
      <a href="/resume?tab=ai">给AI</a>
      <a href="/resume">留言</a>
      <a href={identity.github} target="_blank" rel="noopener noreferrer">GitHub</a>
    </nav>
  </div>
</footer>

<style>
  .site-footer {
    margin-top: 3rem;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    padding: 1.25rem 1.5rem;
    font-size: 0.82rem;
    color: #777;
  }

  :global([data-theme="dark"]) .site-footer {
    border-top-color: rgba(255, 255, 255, 0.08);
    color: #999;
  }

  .footer-inner {
    max-width: 960px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
  }

  .footer-left {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .brand {
    font-weight: 500;
    color: #555;
  }

  :global([data-theme="dark"]) .brand {
    color: #ccc;
  }

  .footer-links {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .footer-links a {
    color: inherit;
    text-decoration: none;
    transition: color 0.15s;
  }

  .footer-links a:hover {
    color: #6c45a8;
  }

  :global([data-theme="dark"]) .footer-links a:hover {
    color: #c3afdd;
  }

  @media (max-width: 600px) {
    .footer-inner {
      justify-content: center;
      text-align: center;
    }
  }
</style>
