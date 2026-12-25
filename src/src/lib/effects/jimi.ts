/** 基米拉灯绳：从屏幕底部跳出来，咬住小鱼干往下一拽，拽到底时调用 onPull。 */
// 图直接打包进代码，不用等网络，每次点都能出来
import HOP from '$lib/assets/effects/jimi-hop.webp?inline';
import FISH from '$lib/assets/effects/jimi-fish.webp?inline';

const SCALE = 0.6;
const FRAME = { w: 242 * SCALE, h: 231 * SCALE, cols: 8, rows: 2 };
const MOUTH = { x: 181 * SCALE, y: 150 * SCALE };
const PULL = 46;

let playing = false;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function layer(style: Partial<CSSStyleDeclaration>) {
	const el = document.createElement('div');
	el.setAttribute('aria-hidden', 'true');
	Object.assign(el.style, { position: 'fixed', pointerEvents: 'none', zIndex: '90', ...style });
	document.body.append(el);
	return el;
}

export async function jimiPullsLamp(button: Element, onPull: () => void) {
	if (playing) return;
	playing = true;

	let pulled = false;
	const pull = () => {
		if (!pulled) onPull();
		pulled = true;
	};
	const layers: HTMLElement[] = [];

	try {
		const rect = button.getBoundingClientRect();
		const x = Math.round(rect.left + rect.width / 2);
		const floor = document.querySelector('.music-player-bar')?.getBoundingClientRect().top ?? innerHeight;
		const bite = floor - 20 - FRAME.h + MOUTH.y;
		const stand = innerHeight - floor + 20; // 脚踩屏幕底边
		const hidden = innerHeight - (bite - MOUTH.y) + 10;

		const cord = layer({
			left: `${x - 1}px`,
			top: '0',
			width: '2px',
			height: `${bite - 14}px`,
			background: '#a98a5b'
		});
		const fish = document.createElement('div');
		Object.assign(fish.style, {
			position: 'absolute',
			left: '-22px',
			bottom: '-22px',
			width: '46px',
			height: '21px',
			background: `url(${FISH}) center / contain no-repeat`,
			imageRendering: 'pixelated',
			transform: 'rotate(90deg)'
		});
		cord.append(fish);

		const cat = layer({
			zIndex: '10000', // 挡在播放条（9999）前面
			left: `${x - MOUTH.x}px`,
			top: `${bite - MOUTH.y}px`,
			width: `${FRAME.w}px`,
			height: `${FRAME.h}px`,
			background: `url(${HOP}) 0 0 / ${FRAME.w * FRAME.cols}px ${FRAME.h * FRAME.rows}px no-repeat`,
			imageRendering: 'pixelated',
			transformOrigin: `${MOUTH.x}px ${MOUTH.y}px`
		});
		layers.push(cord, cat);

		const frame = (n: number) => {
			cat.style.backgroundPosition = `${-(n % FRAME.cols) * FRAME.w}px ${-Math.floor(n / FRAME.cols) * FRAME.h}px`;
		};
		const move = (el: Element, transforms: string[], duration: number, easing: string) =>
			el.animate(
				transforms.map((transform) => ({ transform })),
				{ duration, easing, fill: 'forwards' }
			).finished;
		const y = (px: number, deg = 0) => `translateY(${px}px) rotate(${deg}deg)`;

		// 灯绳垂下来，基米起跳
		cat.style.transform = y(hidden);
		move(cord, [y(-bite - 30), y(10), y(0)], 320, 'ease-out');
		await wait(200);
		frame(5);
		await move(cat, [y(hidden), y(0)], 360, 'cubic-bezier(0.2, 0.8, 0.4, 1)');

		// 咬住，晃一下，往下拽
		frame(0);
		await move(cat, [y(0), y(0, 9), y(0, -5), y(0)], 260, 'ease-in-out');
		move(cord, [y(0), y(PULL)], 130, 'ease-in');
		await move(cat, [y(0), y(PULL)], 130, 'ease-in');

		// 松口：基米落回屏幕下面，灯绳弹回去
		move(cord, [y(PULL), y(-bite - 30)], 420, 'cubic-bezier(0.5, -0.4, 0.7, 1)');
		await move(cat, [y(PULL), y(hidden)], 170, 'ease-in');
		pull();

		// 上来站一会儿，笑一下再走
		await wait(750);
		frame(10);
		await move(cat, [y(hidden), y(stand)], 220, 'cubic-bezier(0.3, 1.4, 0.6, 1)');
		await wait(650);
		await move(cat, [y(stand), y(hidden)], 200, 'ease-in');
	} finally {
		pull();
		layers.forEach((el) => el.remove());
		playing = false;
	}
}
