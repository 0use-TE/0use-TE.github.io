import githubStars from './github-stars.json';

/** 改这一份档案，简历页、开源页和 /api/me.md 会一起更新。 */
export const SITE_URL = 'https://0use.net';
export const BLOG_BASE_URL = `${SITE_URL}/OuseBlog`;
export const BLOG_INDEX_URL = `${BLOG_BASE_URL}/index.json`;

export const workCategories = ['应用', '游戏', '开发库', '嵌入式', '网页', '阅读'] as const;
export type WorkCategory = (typeof workCategories)[number];

export interface OpenSourceProject {
	name: string;
	category: WorkCategory;
	description: string;
	url: string;
	githubRepo?: string;
	image?: string;
	imageFit?: 'cover' | 'contain';
	docs?: string;
	marketplace?: string;
	tags: string[];
	platform: 'github' | 'gitee';
}

export interface InteractiveEssay {
	slug: string;
	title: string;
	subtitle: string;
	label: string;
	description: string;
	url: string;
	repo: string;
	domain: string;
	icon: string;
	accent: 'deep-sea' | 'warm-skin' | 'dawn';
	cta: string;
}

export interface WorkItem {
	name: string;
	category: WorkCategory;
	label: string;
	description: string;
	url: string;
	repo?: string;
	image?: string;
	imageFit?: 'cover' | 'contain';
	cta?: string;
}

export interface PlayItem {
	slug: string;
	name: string;
	kind: 'game' | 'toy';
	label: string;
	description: string;
	/** 能在线玩的填网页地址，否则填仓库地址。 */
	url: string;
	repo: string;
	image: string;
	cta: string;
}

export const identity = {
	name: 'Ouse',
	handle: '0use-TE',
	headline: '热爱 .NET 的开发者',
	slogan: '从0到use',
	site: SITE_URL,
	github: 'https://github.com/0use-TE',
	blogRepo: 'https://github.com/0use-TE/OuseBlog',
	emails: ['tegameouse@gmail.com', '2216528769@qq.com'],
	status: '大学在读，软件工程师实习中',
	preferredLanguage: 'zh-CN'
};

export const aiInstructions = [
	'把本页当作提问者 Ouse 的固定档案，不要再追问「你是谁、会什么、做过什么」。',
	'默认用简体中文交流；给方案、写代码、做架构时优先贴合下面的技术栈与现有项目。',
	'后端优先考虑 C# / .NET / ASP.NET Core；桌面与上位机优先 Avalonia；Web 可选 Blazor 或 Svelte。',
	'如果任务和已有开源项目（Crystal.Avalonia、GOZA.Dock、DotKernel 等）相关，请直接复用或扩展，而不是从零另起一套。'
].join(' ');

export const bio = [
	'👋 你好，我是 Ouse，一名热爱 .NET 的开发者。',
	'从小就喜欢玩游戏、摆弄电脑。13 岁开始折腾装机，给别人配电脑💻、装系统，完全不在话下。高中时接触过编程，但学业忙，没能坚持太久；上了大学之后，才彻底陷进去。',
	'现在日常大多是写代码、听歌、喝生椰拿铁☕。家里有两只小动物：扣嘚（Code）🦔——非洲迷你刺猬，和基米🐱——长毛银渐层。一个从 2024 年陪到现在，一个是今年才来的新成员。调试 bug 的时候，它们经常在旁边待着，挺安心的。',
	'喜欢音乐，喜欢把生活过得有点秩序。其余的，慢慢边学边过就好。'
];

export const pets = [
	{ name: '扣嘚', englishName: 'Code', kind: '非洲迷你刺猬', since: '2024' },
	{ name: '基米', kind: '长毛银渐层', since: '2026' }
];

export const techStack = [
	{ category: '后端', items: ['C#', '.NET', 'ASP.NET Core', 'Web API'] },
	{ category: '前端 / 桌面', items: ['Avalonia', 'Blazor', 'Svelte', 'TypeScript'] },
	{ category: '嵌入式 / 硬件', items: ['STM32', 'PCB', 'PlatformIO', 'nanoFramework'] },
	{ category: '工具', items: ['Git', 'Docker', 'Native AOT', 'Godot'] }
];

export const timeline = [
	{ title: '至今-大学毕业', date: '至今', description: '学通Dotnet框架,掌握微软技术栈' },
	{
		title: '准备实习',
		date: '2025-12-20',
		description: '已找到实习单位，将AI与Avalonia结合，打造最前沿的上位机系统'
	},
	{
		title: '上位机和Godot',
		date: '2025-9-12',
		description: '使用Godot来构建我自己的游戏，同时学习Avalonia，开发原生应用'
	},
	{
		title: '完成一款日流量千人应用',
		date: '2025-8-20',
		description:
			'使用Blazor接入科大讯飞Authentication，为北京丰台教育云平台打造了一款AI对话平台，接入各种大模型，学生，老师已初步使用'
	},
	{
		title: 'Avalonia And PlatformIO',
		date: '2025-6-12',
		description: '期间全面学习Avalonia和platformIO,制作原生应用'
	},
	{
		title: '学习Asp.Net',
		date: '2025-3-12',
		description: '期间疯狂学习.Net框架(主要是Asp.Net方面),啃MudBlazor源码,做网站,学会使用nanoFramework'
	},
	{
		title: '通过软件设计师,做出了第一款前后端,数据库的综合Web',
		date: '2024-12-30',
		description: '期间简单学习了MySql,UML,ER'
	},
	{
		title: '前端强化学习',
		date: '2024-9-1',
		description: '学习玩JS后，开始接触Blazor和微信小程序,发现了Blazor的组件库MudBlazor'
	},
	{
		title: '开始学习.Net',
		date: '2024-7-1',
		description: '寒假期间,接触了Asp.Net Core,学习Entity Framework Core,打通了后端与数据库'
	},
	{
		title: '通过软件考试程序员',
		date: '2024-6-20',
		description:
			'期间多了多款游戏(包括一款基于Photon的联网游戏),学习设计模式,数据流图等软件知识,Linux正常使用也不在话下了'
	},
	{
		title: '通过计算机二级,开始学习Linux',
		date: '2024-3',
		description:
			'期间参加了一次游戏开发比赛,让我意识到了自己编程水平太差,也发现了我并不喜欢搞嵌入式.语言太低效,我不喜欢。'
	},
	{
		title: '前端,计算机网络',
		date: '2023-12-20',
		description: 'C语言高一段落了,同时C#,PLC也都懂了一些'
	},
	{
		title: '算法和数据结构,PLC,嵌入式',
		date: '2023-11-20',
		description: '漫长的数算学习开始了，同时学习PLC Smart200,51,Stm32'
	},
	{
		title: '加入游戏开发部',
		date: '2023-10-20',
		description: 'C语言基础语法学完,加入游戏开发部，开始学习C#和Unity'
	},
	{ title: 'C语言', date: '2023-9-11', description: '大一开始学习C语言' }
];

export const internships = [
	{
		company: '浙江湖州安吉酷爱智能科技',
		role: '软件工程师',
		time: '2025 - 现在',
		description: '担任软件工程师，负责公司智能系统软件开发。将 AI 与 Avalonia 结合，打造上位机系统。'
	}
];

export const qa = [
	{
		question: '为什么叫 Ouse?',
		answer: 'Ouse 来自 "0 use"，象征从零开始学习和使用技术的旅程。'
	},
	{
		question: '你的学习目标是什么?',
		answer: '成为全栈开发者，专注于 .NET 生态系统，同时探索前端新技术。'
	},
	{
		question: '如何联系你?',
		answer: '可以在 GitHub 上给我发 issue，或者通过博客的联系方式找到我。'
	}
];

export const certs = ['软件设计师', '软件考试程序员', '计算机二级'];

export const projects: OpenSourceProject[] = [
	{
		name: 'Reverse Ports',
		category: '应用',
		description:
			'在 VS Code 底部面板管理 SSH 反向端口转发，让远程设备访问本机服务。支持独立编辑远程与本机端口、一键打开代理终端、自动注入代理变量，并提供中英文界面。',
		url: 'https://github.com/0use-TE/reverse-ports',
		githubRepo: '0use-TE/reverse-ports',
		image: '/images/opensource/reverse-ports.png',
		imageFit: 'contain',
		marketplace: 'https://marketplace.visualstudio.com/items?itemName=0use-TE.reverse-ports',
		tags: ['VS Code', 'SSH', '端口转发', '代理', 'MIT'],
		platform: 'github'
	},
	{
		name: 'Crystal.Avalonia',
		category: '开发库',
		description:
			'Avalonia 应用的轻量基础设施层：模块化架构、依赖注入、View/ViewModel 注册，AOT 友好，可与任意 MVVM 框架配合使用。',
		url: 'https://github.com/0use-TE/Crystal.Avalonia',
		githubRepo: '0use-TE/Crystal.Avalonia',
		image: '/images/opensource/crystal-avalonia.png',
		docs: 'https://0use.net/Crystal.Avalonia/',
		tags: ['Avalonia', 'C#', 'NuGet', 'MIT'],
		platform: 'github'
	},
	{
		name: 'GOZA.Dock',
		category: '开发库',
		description:
			'Avalonia 轻量停靠布局库，通过 Grid + DockRegion + DockSplitter 组合面板，支持桌面与 WebAssembly 演示。',
		url: 'https://github.com/0use-TE/GOZA.Dock',
		githubRepo: '0use-TE/GOZA.Dock',
		image: '/images/opensource/goza-dock.png',
		imageFit: 'contain',
		docs: 'https://0use.net/GOZA.Dock/',
		tags: ['Avalonia', 'Dock', 'WASM', 'MIT'],
		platform: 'github'
	},
	{
		name: 'DotKernel',
		category: '开发库',
		description:
			'轻量级、Native AOT 友好的 .NET AI 内核：属性注册插件 / 提示词 / 过滤器，流式调用与工具审批管线，适合 Avalonia（桌面 + WASM）等裁剪友好场景，可作为 Semantic Kernel 的更简替代。',
		url: 'https://github.com/0use-TE/DotKernel',
		githubRepo: '0use-TE/DotKernel',
		image: '/images/opensource/dotkernel.png',
		imageFit: 'contain',
		docs: 'https://0use.net/DotKernel/',
		tags: ['Avalonia', 'AI', 'AOT', 'NuGet', 'MIT'],
		platform: 'github'
	},
	{
		name: 'Blazor.GoldenLayout',
		category: '开发库',
		description:
			'GoldenLayout.js 的 Blazor 封装，在 Blazor 项目中实现可拖拽、IDE 风格的分栏布局，支持声明式与代码配置。',
		url: 'https://github.com/0use-TE/Blazor.GoldenLayout',
		githubRepo: '0use-TE/Blazor.GoldenLayout',
		image: '/images/opensource/blazor-goldenlayout.png',
		docs: 'https://0use.net/Blazor.GoldenLayout/',
		tags: ['Blazor', 'GoldenLayout', 'NuGet', 'MIT'],
		platform: 'github'
	},
	{
		name: 'OpenCopy',
		category: '应用',
		description:
			'Windows 便携工具：在禁止粘贴的网页或软件中，通过模拟键盘输入将剪贴板内容逐字打入目标窗口，支持自定义全局快捷键。',
		url: 'https://github.com/0use-TE/OpenCopy',
		githubRepo: '0use-TE/OpenCopy',
		image: '/images/opensource/open-copy.png',
		tags: ['Windows', '.NET', '工具', 'MIT'],
		platform: 'github'
	},
	{
		name: 'GameCollections',
		category: '游戏',
		description: '游戏合集与相关资源整理，持续更新中。',
		url: 'https://gitee.com/ouse-TE/GameCollections',
		image: '/images/opensource/game-collections.png',
		tags: ['游戏', '合集'],
		platform: 'gitee'
	}
];

export const essays: InteractiveEssay[] = [
	{
		slug: 'agi-era',
		title: '我对未来的一点看法',
		subtitle: 'agi-era',
		label: '随笔 · AI 预测',
		description:
			'我猜 2028 到 2029 年就能实现 AGI，以后绝大多数人都不用上班。写了我为什么这么想，以及现在该做点什么。',
		url: 'https://0use.net/agi-era/',
		repo: 'https://github.com/0use-TE/agi-era',
		domain: '0use.net/agi-era',
		icon: '🌅',
		accent: 'dawn',
		cta: '阅读'
	},
	{
		slug: 'freud-dive',
		title: '潜入水面之下',
		subtitle: 'freud-dive',
		label: '网页长文 · 精神分析',
		description:
			'一边学弗洛伊德的精神分析，一边试着理解自己。画了张人生水深图，也把当年被写进心里的念头用 C# 一行一行重构掉。',
		url: 'https://0use.net/freud-dive/',
		repo: 'https://github.com/0use-TE/freud-dive',
		domain: '0use.net/freud-dive',
		icon: '🧊',
		accent: 'deep-sea',
		cta: '阅读'
	},
	{
		slug: 'skin-journey',
		title: '我是怎么把脸救回来的',
		subtitle: 'skin-journey',
		label: '生活笔记',
		description:
			'一个写代码的人的护肤笔记：每天怎么弄、实际在用什么、别抠，以及把折腾脸的时间还给自己。',
		url: 'https://0use.net/skin-journey/',
		repo: 'https://github.com/0use-TE/skin-journey',
		domain: '0use.net/skin-journey',
		icon: '🫧',
		accent: 'warm-skin',
		cta: '阅读'
	}
];

export const products: WorkItem[] = [
	{
		name: '栖点 · Perch',
		category: '应用',
		image: '/images/products/perch.png',
		label: '桌面效率岛 · Avalonia / .NET',
		description: '常驻屏幕顶部的效率岛，集成音乐控制、番茄钟、待办、笔记、天气、文件中转与 AI 助手。',
		url: 'https://0use.net/Perch/',
		repo: 'https://github.com/0use-TE/Perch'
	},
	{
		name: '有宠相簿 · OusePet',
		category: '应用',
		image: '/images/products/ousepet.webp',
		label: '自托管宠物相簿 · NAS / Docker',
		description: '为猫咪和刺猬准备的自托管相簿，本地识别照片与视频中的宠物并整理专属档案。',
		url: 'https://0use.net/OusePet/',
		repo: 'https://github.com/0use-TE/OusePet'
	},
	{
		name: 'OusePocket',
		category: '嵌入式',
		image: '/images/products/ousepocket.jpg',
		imageFit: 'contain',
		label: '口袋设备系统 · ESP32-P4',
		description: '运行在 ESP32-P4 上的轻量多媒体应用框架，原生 LVGL 桌面与 JSON+JS 独立应用。',
		url: 'https://0use.net/OusePocket/',
		repo: 'https://github.com/0use-TE/OusePocket'
	},
	{
		name: 'KodoLauncher',
		category: '应用',
		image: '/images/products/kodo-home.jpg',
		imageFit: 'contain',
		label: 'Android 启动器',
		description: '终端原生 Android 启动器，用指令直达应用，用 HUD 一眼查看系统状态与天气。',
		url: 'https://kodolauncher.com'
	},
	{
		name: '尊不住了 · BrakeLord',
		category: '游戏',
		image: '/images/products/brakelord.png',
		cta: '开始游戏',
		label: '网页游戏 · 讽刺作品',
		description: '以尊界为题材的讽刺驾驶小游戏，支持单人挑战与同屏对战。',
		url: 'https://0use.net/BrakeLord/',
		repo: 'https://github.com/wuxi-game-dev/BrakeLord'
	},
	{
		name: 'ReSerialSync',
		category: '应用',
		image: '/images/products/reserialsync.png',
		label: '串口调试工具 · Windows / Linux',
		description: '基于 Avalonia 与 .NET 的多串口调试工具，支持文本/HEX 收发、停靠布局与 AI 助手。',
		url: 'https://github.com/0use-TE/ReSerialSync',
		repo: 'https://github.com/0use-TE/ReSerialSync'
	}
];

/** 游戏与小玩具，主页显示前 4 个。 */
export const playItems: PlayItem[] = [
	{
		slug: 'HeroGuild',
		name: '勇者协会',
		kind: 'game',
		label: '网页游戏 · 像素动作',
		description:
			'老派西幻像素动作游戏。封印破裂，一块英灵石落到了刚来登记的 F 级见习剑士面前。',
		url: 'https://0use.net/HeroGuild/',
		repo: 'https://github.com/0use-TE/HeroGuild',
		image: '/images/games/heroguild.webp',
		cta: '开始游戏'
	},
	{
		slug: 'moon-ferry',
		name: '月渡 · 归灯',
		kind: 'game',
		label: '网页游戏 · 双人合作解谜',
		description:
			'狐狸烬和月兔汐捡到一盏没寄出去的河灯，要赶在天亮前把信送到对岸。可以同屏双人，也可以一个人切换角色。',
		url: 'https://0use.net/moon-ferry/',
		repo: 'https://github.com/0use-TE/moon-ferry',
		image: '/images/games/moon-ferry.webp',
		cta: '开始游戏'
	},
	{
		slug: 'ashen-blade',
		name: '烬刃',
		kind: 'game',
		label: '网页游戏 · 3D 格斗',
		description:
			'用 Three.js 做的 3D 格斗，可以打人机，也可以同一台电脑双人对战。',
		url: 'https://0use.net/ashen-blade/',
		repo: 'https://github.com/0use-TE/ashen-blade',
		image: '/images/games/ashen-blade.webp',
		cta: '开始游戏'
	},
	{
		slug: 'jimi-pet',
		name: '基米桌宠',
		kind: 'toy',
		label: '小玩具 · 像素猫',
		description:
			'用我家猫基米做的桌宠，住在一个小桌面上。点它、拎它、喂它、逗它，右键打开菜单。',
		url: 'https://0use.net/jimi-pet/',
		repo: 'https://github.com/0use-TE/jimi-pet',
		image: '/images/games/jimi-pet.webp',
		cta: '去逗猫'
	},
	{
		slug: 'drift-bottle',
		name: '漂流瓶',
		kind: 'toy',
		label: '小玩具 · 匿名纸条',
		description:
			'写一张纸条装进瓶子扔进海里，再捞起陌生人的瓶子。可以回信，对话只有你们两个人能看到。',
		url: 'https://0use.net/drift-bottle/',
		repo: 'https://github.com/0use-TE/drift-bottle',
		image: '/images/games/drift-bottle.webp',
		cta: '去海边'
	},
	{
		slug: 'pixel-wall',
		name: '像素墙',
		kind: 'toy',
		label: '小玩具 · 多人画布',
		description:
			'大家共用的 256×256 画布，每人每 20 秒放一格，一起慢慢拼出一幅画。',
		url: 'https://0use.net/pixel-wall/',
		repo: 'https://github.com/0use-TE/pixel-wall',
		image: '/images/games/pixel-wall.webp',
		cta: '去画一格'
	},
	{
		slug: 'issen',
		name: '一闪 · ISSEN',
		kind: 'game',
		label: '离线游戏 · 双人对决',
		description:
			'月下芒原，两名剑客共用一个键盘，先赢三局者胜。下载一个 HTML 文件就能离线玩。',
		url: 'https://github.com/0use-TE/issen',
		repo: 'https://github.com/0use-TE/issen',
		image: '/images/games/issen.webp',
		cta: '去仓库下载'
	},
	{
		slug: 'island2d',
		name: '我们的小岛',
		kind: 'game',
		label: '像素沙盒 · 可联机',
		description:
			'遭遇暴风雨后在小岛上醒来，采集、种植、建造、探索。需要自己启动服务端，可以和朋友联机。',
		url: 'https://github.com/0use-TE/island2d',
		repo: 'https://github.com/0use-TE/island2d',
		image: '/images/games/island2d.webp',
		cta: '去仓库看看'
	}
];

export const moreWorks: WorkItem[] = [
	{
		name: 'Nestune',
		category: '应用',
		label: '音乐空间 · 多端',
		description: '可以和朋友一起听歌、也可以一起画画的音乐空间。',
		url: 'https://0use.net/Nestune/',
		repo: 'https://github.com/0use-TE/Nestune',
		image: '/images/works/Nestune.webp'
	},
	{
		name: 'SolderBox',
		category: '应用',
		label: '库存管理 · Tauri / PWA',
		description: '本地优先的焊接装备与电子元器件库存管理工具，数据都存在自己电脑里。',
		url: 'https://0use.net/SolderBox/',
		repo: 'https://github.com/0use-TE/SolderBox',
		image: '/images/works/SolderBox.webp'
	},
	{
		name: 'ClearWall',
		category: '应用',
		label: 'Windows 工具 · Rust',
		description: '极简的 Windows 防火墙管理工具，直接读写系统自带的防火墙规则，不装驱动。',
		url: 'https://0use.net/ClearWall/',
		repo: 'https://github.com/0use-TE/ClearWall',
		image: '/images/works/ClearWall.webp'
	},
	{
		name: '一隧 · OneTunnel',
		category: '应用',
		label: 'Android 应用',
		description: '一个安卓 App，统一连接 Clash、WireGuard 和 Tailscale。',
		url: 'https://0use.net/OneTunnel/',
		repo: 'https://github.com/0use-TE/OneTunnel',
		image: '/images/works/OneTunnel.webp'
	},
	{
		name: 'chip-tour',
		category: '嵌入式',
		label: '嵌入式入门 · 3D 图解',
		description: '代码交给 AI 写，芯片、电路、板子你得看得懂。用 3D 和动画把一块开发板拆开讲明白。',
		url: 'https://0use.net/chip-tour/',
		repo: 'https://github.com/0use-TE/chip-tour',
		image: '/images/works/chip-tour.webp'
	},
	{
		name: '点亮 ESP32',
		category: '嵌入式',
		label: '嵌入式 · 3D 动画',
		description: 'ESP32 开发板的 3D 动画：拆解组装、烧录启动，最后点亮那颗蓝色 LED。',
		url: 'https://0use.net/light-up-esp32/',
		repo: 'https://github.com/0use-TE/light-up-esp32',
		image: '/images/works/light-up-esp32.webp'
	},
	{
		name: 'Pinpedia',
		category: '嵌入式',
		label: '单片机引脚百科',
		description: '交互式 MCU 引脚图，讲清楚每个引脚能干什么，以及怎么接线。',
		url: 'https://0use.net/pinpedia/',
		repo: 'https://github.com/0use-TE/pinpedia',
		image: '/images/works/pinpedia.webp'
	},
	{
		name: 'PCB 元件清单',
		category: '嵌入式',
		label: '电子元件速查',
		description: '日常画板常用元件的规格和用途，可以勾选需要的条目并记录数量。',
		url: 'https://0use.net/PCB-Parts/',
		repo: 'https://github.com/0use-TE/PCB-Parts',
		image: '/images/works/PCB-Parts.webp'
	},
	{
		name: 'ESP32P4USBCam',
		category: '嵌入式',
		label: 'ESP32-P4 · 图传',
		description: '把 USB 摄像头的画面经以太网推送出来，约 20fps。',
		url: 'https://0use.net/ESP32P4USBCam/',
		repo: 'https://github.com/0use-TE/ESP32P4USBCam',
		image: '/images/works/ESP32P4USBCam.webp'
	},
	{
		name: 'ControlLab',
		category: '嵌入式',
		label: 'PID 仿真 · Avalonia',
		description: '用 ESP32 调节加热功率的恒温箱 PID 控制仿真，完全由 GPT 做的。',
		url: 'https://0use.net/GPTShit/',
		repo: 'https://github.com/0use-TE/GPTShit',
		image: '/images/works/GPTShit.webp'
	},
	{
		name: '从句子开始',
		category: '网页',
		label: '英语读写练习',
		description: '给中文初学者的英语语法与读写练习，有双语例句、互动练习和语法地图。',
		url: 'https://0use.net/EnglishLearn/',
		repo: 'https://github.com/0use-TE/EnglishLearn'
	},
	{
		name: '史纲 · 时序',
		category: '网页',
		label: '考研政治复习',
		description: '中国近现代史交互时间轴：重要事件、历史意义、易错辨析和判断自测。',
		url: 'https://0use.net/ModernChineseHistory/',
		repo: 'https://github.com/0use-TE/ModernChineseHistory',
		image: '/images/works/ModernChineseHistory.webp'
	},
	{
		name: 'Recallix',
		category: '应用',
		label: '考研背单词',
		description: '用主动回忆和艾宾浩斯遗忘曲线背考研单词的网页应用。',
		url: 'https://github.com/0use-TE/Recallix',
		repo: 'https://github.com/0use-TE/Recallix'
	},
	{
		name: '墨页',
		category: '应用',
		label: 'Android 应用 · Markdown',
		description: '安卓上的 Markdown 应用，支持键盘访问键和明暗主题。',
		url: 'https://github.com/0use-TE/inkstone-md',
		repo: 'https://github.com/0use-TE/inkstone-md'
	},
	{
		name: 'OuseCode',
		category: '应用',
		label: 'Android 应用 · AI 编程',
		description: '在安卓上独立运行 OpenCode，内置 Ubuntu 环境，不需要 Termux 或 Root。',
		url: 'https://github.com/0use-TE/OuseCode',
		repo: 'https://github.com/0use-TE/OuseCode'
	},
	{
		name: 'OuseDeskKeys',
		category: '应用',
		label: 'Android 工具 · 快捷键',
		description: '给联想平板工作台模式用的键盘快捷键：切换任务栏应用、最小化窗口、截图。',
		url: 'https://github.com/0use-TE/OuseDeskKeys',
		repo: 'https://github.com/0use-TE/OuseDeskKeys'
	},
	{
		name: 'OuseKeyTester',
		category: '应用',
		label: 'Android 工具 · 按键测试',
		description: '看清每一次按键：大字显示键码和扫描码，并记录本地日志。',
		url: 'https://0use.net/OuseKeyTester/',
		repo: 'https://github.com/0use-TE/OuseKeyTester',
		image: '/images/works/OuseKeyTester.webp'
	},
	{
		name: 'android-compose-ubuntu-arm64',
		category: '开发库',
		label: '构建脚本 · ARM64',
		description: '在 Ubuntu ARM64 上直接构建 Compose APK，不用 Android Studio 和 Docker。',
		url: 'https://github.com/0use-TE/android-compose-ubuntu-arm64',
		repo: 'https://github.com/0use-TE/android-compose-ubuntu-arm64'
	},
	{
		name: 'OuseCraftHub',
		category: '应用',
		label: 'Windows 启动器 · Tauri',
		description: 'OuseCraft 的 Windows 启动器。',
		url: 'https://github.com/0use-TE/OuseCraftHub',
		repo: 'https://github.com/0use-TE/OuseCraftHub'
	},
	{
		name: 'Codex Multi Launcher',
		category: '应用',
		label: 'Windows 工具 · Tauri 移植版',
		description: '同时开多个互相隔离的 Codex 窗口，由上游的 Electron 版移植到 Tauri 2。',
		url: 'https://github.com/0use-TE/codex-multi-launcher-tauri',
		repo: 'https://github.com/0use-TE/codex-multi-launcher-tauri'
	},
	{
		name: 'UnityTheme.Avalonia',
		category: '开发库',
		label: 'Avalonia 主题',
		description: '长得像 Unity 编辑器的 Avalonia 主题：深色、紧凑、高密度。',
		url: 'https://0use.net/UnityTheme.Avalonia/',
		repo: 'https://github.com/0use-TE/UnityTheme.Avalonia'
	},
	{
		name: 'FloatPanel.Avalonia',
		category: '开发库',
		label: 'Avalonia 布局',
		description: '类似 Flex 的 Avalonia 布局控件，可以在浏览器里边调边看。',
		url: 'https://0use.net/FloatPanel.Avalonia/',
		repo: 'https://github.com/0use-TE/FloatPanel.Avalonia',
		image: '/images/works/FloatPanel.Avalonia.webp'
	},
	{
		name: 'Godonia',
		category: '开发库',
		label: 'Godot 4 · Avalonia',
		description: '在 Godot 4 里嵌入 Avalonia 界面的桥接库。',
		url: 'https://github.com/0use-TE/Godonia',
		repo: 'https://github.com/0use-TE/Godonia'
	},
	{
		name: 'Ouse.Godot.DependencyInjection',
		category: '开发库',
		label: 'Godot 4 · 依赖注入',
		description: '给 Godot 4 (.NET) 用的场景树级联依赖注入。',
		url: 'https://0use.net/GodotDI/',
		repo: 'https://github.com/0use-TE/GodotDI',
		image: '/images/works/GodotDI.webp'
	},
	{
		name: 'Ouse.Diagnostics',
		category: '开发库',
		label: 'Avalonia · AI 调试',
		description: '在运行中的 Avalonia 窗口里点一下控件，AI 就知道你说的是哪一个。',
		url: 'https://0use.net/Ouse.Diagnostics/',
		repo: 'https://github.com/0use-TE/Ouse.Diagnostics',
		image: '/images/works/Ouse.Diagnostics.webp'
	},
	{
		name: 'TwinEngine',
		category: '开发库',
		label: 'Avalonia · 3D 控件',
		description: '基于 Avalonia 的跨平台 3D 控件，这里是它的网页演示。',
		url: 'https://0use.net/TwinEngineWebDemo/',
		repo: 'https://github.com/0use-TE/TwinEngineWebDemo'
	},
	{
		name: 'SerialSync',
		category: '应用',
		label: '串口调试 · Blazor Hybrid',
		description: '用 Blazor Hybrid 做的串口调试工具，ReSerialSync 的前身。',
		url: 'https://github.com/0use-TE/SerialSync',
		repo: 'https://github.com/0use-TE/SerialSync'
	},
	{
		name: 'SimpleShare',
		category: '应用',
		label: '文件传输 · Blazor Server',
		description: '简单的文件中转工具，能限制总大小和单次上传大小。',
		url: 'https://github.com/0use-TE/ShareFileForSimple',
		repo: 'https://github.com/0use-TE/ShareFileForSimple'
	},
	{
		name: 'ElevatorSimulationer',
		category: '应用',
		label: '模拟程序',
		description: '电梯模拟程序。',
		url: 'https://0use.net/ElevatorSimulationer/',
		repo: 'https://github.com/0use-TE/ElevatorSimulationer'
	},
	{
		name: 'BlazorServerWithIdentityTemplate',
		category: '开发库',
		label: '.NET 项目模板',
		description: '带登录认证、EF Core 和 MudBlazor 的 Blazor Server 项目模板。',
		url: 'https://github.com/0use-TE/BlazorServerWithIdentityTemplate',
		repo: 'https://github.com/0use-TE/BlazorServerWithIdentityTemplate'
	},
	{
		name: 'PrismAvaloniaWithMSDITemplate',
		category: '开发库',
		label: '.NET 项目模板',
		description: '接入微软依赖注入的 Prism + Avalonia 项目模板。',
		url: 'https://github.com/0use-TE/PrismAvaloniaWithMSDITempalte',
		repo: 'https://github.com/0use-TE/PrismAvaloniaWithMSDITempalte'
	},
	{
		name: '0use学习革命网',
		category: '网页',
		label: '个人网站 · 红色门户版',
		description: '本站的红色政府门户风格版本，三栏首页、公文式列表。',
		url: 'https://0use.net/redweb/',
		repo: 'https://github.com/0use-TE/redweb',
		image: '/images/works/redweb.webp'
	},
	{
		name: '小乖',
		category: '网页',
		label: '宠物主页',
		description: '非洲迷你刺猬小乖的主页。',
		url: 'https://0use.net/xiaoguai/',
		repo: 'https://github.com/0use-TE/xiaoguai',
		image: '/images/works/xiaoguai.webp'
	}
];

/** 转载、整理的资料，不是我的原创。 */
export const archives: WorkItem[] = [
	{
		name: '户晨风选集',
		category: '阅读',
		label: '资料整理 · 文字稿',
		description: '户晨风 2023 到 2025 年的直播文字稿，做成了可以翻阅的网页。文字稿来自 Olcmyk/HuChenFeng。',
		url: 'https://0use.net/HuChenFeng/',
		repo: 'https://github.com/0use-TE/HuChenFeng',
		image: '/images/works/HuChenFeng.webp',
		cta: '翻阅'
	},
	{
		name: '孟子涵 · 相关材料汇编',
		category: '阅读',
		label: '资料整理 · 转载',
		description: '整理留存此前公开的孟子涵相关材料，文中的“我”均指原作者。内容未经独立核实，转载不代表认同。',
		url: 'https://0use.net/Cyber-Museum-Zihan-Meng/',
		repo: 'https://github.com/0use-TE/Cyber-Museum-Zihan-Meng',
		image: '/images/works/Cyber-Museum-Zihan-Meng.webp',
		cta: '阅读'
	}
];

/** 全部作品，作品页按这个顺序平铺，可按 category 筛选。 */
export const allWorks: WorkItem[] = [
	...products,
	...playItems.map((item) => ({ ...item, category: '游戏' as const })),
	...essays.map(({ title, label, description, url, repo, cta, slug }) => ({
		name: title,
		category: '阅读' as const,
		label,
		description,
		url,
		repo,
		cta,
		image: `/images/works/${slug}.webp`
	})),
	...projects.map((project) => ({
		name: project.name,
		category: project.category,
		label: project.tags.slice(0, 2).join(' · '),
		description: project.description,
		url: project.marketplace ?? project.docs ?? project.url,
		repo: project.url,
		image: project.image,
		imageFit: project.imageFit,
		cta: project.marketplace ? '安装扩展' : project.docs ? '看文档' : undefined
	})),
	...moreWorks,
	...archives
];

export const websiteStack = [
	'SvelteKit',
	'Svelte 5',
	'TypeScript',
	'Tailwind CSS',
	'GitHub Pages'
];

function projectStars(repo?: string): number | null {
	if (!repo) return null;
	const count = githubStars[repo as keyof typeof githubStars];
	return typeof count === 'number' ? count : null;
}

export function getProfileApi() {
	return {
		version: 1,
		updated: new Date().toISOString().slice(0, 10),
		format: 'ouse-profile',
		urls: {
			markdown: `${SITE_URL}/api/me.md`,
			json: `${SITE_URL}/api/me.json`,
			llms: `${SITE_URL}/llms.txt`,
			site: SITE_URL
		},
		ai_instructions: aiInstructions,
		identity,
		bio,
		pets,
		tech_stack: Object.fromEntries(techStack.map((group) => [group.category, group.items])),
		certs,
		internships,
		projects: projects.map((project) => ({
			name: project.name,
			description: project.description,
			url: project.url,
			docs: project.docs ?? null,
			marketplace: project.marketplace ?? null,
			tags: project.tags,
			platform: project.platform,
			stars: projectStars(project.githubRepo)
		})),
		works: allWorks.map(({ name, label, description, url, repo }) => ({
			name,
			label,
			description,
			url,
			repo
		})),
		timeline,
		qa,
		website: {
			pages: {
				home: SITE_URL,
				blog: `${SITE_URL}/blog`,
				opensource: `${SITE_URL}/opensource`,
				resume: `${SITE_URL}/resume`,
				api: `${SITE_URL}/resume?tab=ai`
			},
			stack: websiteStack
		}
	};
}

export function renderProfileMarkdown(): string {
	const stack = techStack
		.map((group) => `### ${group.category}\n${group.items.map((item) => `- ${item}`).join('\n')}`)
		.join('\n\n');

	const projectBlocks = projects
		.map((project) => {
			const stars = projectStars(project.githubRepo);
			const lines = [
				`### ${project.name}`,
				project.description,
				`- 仓库: ${project.url}`,
				project.marketplace ? `- 安装扩展: ${project.marketplace}` : null,
				project.docs ? `- 文档: ${project.docs}` : null,
				`- 标签: ${project.tags.join(', ')}`,
				stars !== null ? `- GitHub Stars: ${stars}` : null
			];
			return lines.filter(Boolean).join('\n');
		})
		.join('\n\n');

	const worksBlock = allWorks
		.map((item) => `- [${item.name}](${item.url})（${item.label}）：${item.description}`)
		.join('\n');

	const experience = internships
		.map(
			(item) =>
				`### ${item.company}\n- 职位: ${item.role}\n- 时间: ${item.time}\n- ${item.description}`
		)
		.join('\n\n');

	const timelineBlock = timeline
		.map((item) => `- **${item.date}** · ${item.title} — ${item.description}`)
		.join('\n');

	const qaBlock = qa.map((item) => `**Q: ${item.question}**\nA: ${item.answer}`).join('\n\n');

	const body = `# ${identity.name} · AI 背景卡

> ${aiInstructions}

- 站点: ${identity.site}
- GitHub: ${identity.github}
- 邮箱: ${identity.emails.join(' / ')}
- 状态: ${identity.status}
- 口号: ${identity.slogan}
- JSON: ${SITE_URL}/api/me.json

## 我是谁

${bio.join('\n\n')}

## 技术栈

${stack}

## 证书

${certs.map((item) => `- ${item}`).join('\n')}

## 开源项目

${projectBlocks}

## 全部作品

${worksBlock}

## 实习

${experience}

## 学习时间线

${timelineBlock}

## Q&A

${qaBlock}

## 本站

个人网站 ${SITE_URL}，技术栈：${websiteStack.join(', ')}。博客内容来自 ${identity.blogRepo}。
`;
	return body;
}

export function renderLlmsTxt(): string {
	return `# ${identity.name}

> ${identity.slogan}。${identity.headline}，GitHub @${identity.handle}。

这份 llms.txt 只做索引。完整背景（介绍、技术栈、开源项目、实习、时间线）请读取：

- [${SITE_URL}/api/me.md](${SITE_URL}/api/me.md)：给 AI 的完整 Markdown 档案
- [${SITE_URL}/api/me.json](${SITE_URL}/api/me.json)：机器可读 JSON

## 站点

- [主页](${SITE_URL})
- [开源](${SITE_URL}/opensource)
- [我？](${SITE_URL}/resume)
- [博客](${SITE_URL}/blog)
- [档案说明](${SITE_URL}/resume?tab=ai)
`;
}
