import { tick } from 'svelte';
import { get, writable } from 'svelte/store';
import { browser } from '$app/environment';
import { prefersReducedMotion } from '$lib/effects/motion';

export type Theme = 'light' | 'dark';

const defaultValue: Theme = 'light';
const initialValue = browser
	? ((window.localStorage.getItem('theme') as Theme | null) ?? defaultValue)
	: defaultValue;

export const theme = writable<Theme>(initialValue);

theme.subscribe((value) => {
	if (browser) {
		window.localStorage.setItem('theme', value);
		document.documentElement.setAttribute('data-theme', value);
	}
});

export function setTheme(next: Theme) {
	theme.set(next);
}

let running: ViewTransition | null = null;

/** 切换主题：深色从顶栏按钮处圆形铺开，切回浅色时再收回去。样式在 app.css。 */
export function toggleTheme() {
	const next: Theme = get(theme) === 'light' ? 'dark' : 'light';
	const reduced = prefersReducedMotion();

	if (!document.startViewTransition || reduced) {
		theme.set(next);
		return;
	}

	const root = document.documentElement;
	const button = document.querySelector('.theme-toggle')?.getBoundingClientRect();
	const x = button ? button.left + button.width / 2 : window.innerWidth;
	const y = button ? button.top + button.height / 2 : 0;
	const radius = Math.hypot(
		Math.max(x, window.innerWidth - x),
		Math.max(y, window.innerHeight - y)
	);

	root.style.setProperty('--theme-x', `${x}px`);
	root.style.setProperty('--theme-y', `${y}px`);
	root.style.setProperty('--theme-end', `${Math.ceil(radius)}px`);
	root.dataset.themeSwitch = next;

	const current = document.startViewTransition(async () => {
		theme.set(next);
		await tick();
	});
	running = current;
	current.finished.finally(() => {
		if (running !== current) return;
		running = null;
		delete root.dataset.themeSwitch;
	});
}
