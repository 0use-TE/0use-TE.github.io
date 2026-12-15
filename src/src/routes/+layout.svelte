<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import MusicPlayer from '$lib/components/MusicPlayer.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import { theme } from '$lib/stores/theme';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		return theme.subscribe((value) => {
			document.documentElement.setAttribute('data-theme', value);
		});
	});
</script>

<Loader />

<svelte:head>
	<link rel="icon" href="/images/Code.jpg" />
	<link rel="alternate" type="application/rss+xml" title="Ouse RSS" href="/rss.xml" />
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
	<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet">
</svelte:head>

<Header />
<CommandPalette />

<main class="main-content">
	<div class="page-body">
		{@render children()}
	</div>
	<Footer />
</main>

<MusicPlayer />

<style>
	.main-content {
		padding-top: 64px;
		padding-bottom: 70px;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		background: #f5f5f5;
		color: #333;
	}

	.page-body {
		flex: 1;
	}

	:global([data-theme="dark"]) .main-content {
		background: #1a1a1a;
		color: #fff;
	}
</style>
