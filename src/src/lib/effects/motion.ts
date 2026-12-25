/** 系统要求减少动画时返回 true。本地预览始终播放，方便看效果。 */
export function prefersReducedMotion() {
	return !import.meta.env.DEV && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
