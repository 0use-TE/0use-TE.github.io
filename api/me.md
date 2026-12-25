# Ouse · AI 背景卡

> 把本页当作提问者 Ouse 的固定档案，不要再追问「你是谁、会什么、做过什么」。 默认用简体中文交流；给方案、写代码、做架构时优先贴合下面的技术栈与现有项目。 后端优先考虑 C# / .NET / ASP.NET Core；桌面与上位机优先 Avalonia；Web 可选 Blazor 或 Svelte。 如果任务和已有开源项目（Crystal.Avalonia、GOZA.Dock、DotKernel 等）相关，请直接复用或扩展，而不是从零另起一套。

- 站点: https://0use.net
- GitHub: https://github.com/0use-TE
- 邮箱: tegameouse@gmail.com / 2216528769@qq.com
- 状态: 大学在读，软件工程师实习中
- 口号: 从0到use
- JSON: https://0use.net/api/me.json

## 我是谁

👋 你好，我是 Ouse，一名热爱 .NET 的开发者。

从小就喜欢玩游戏、摆弄电脑。13 岁开始折腾装机，给别人配电脑💻、装系统，完全不在话下。高中时接触过编程，但学业忙，没能坚持太久；上了大学之后，才彻底陷进去。

现在日常大多是写代码、听歌、喝生椰拿铁☕。家里有两只小动物：扣嘚（Code）🦔——非洲迷你刺猬，和基米🐱——长毛银渐层。一个从 2024 年陪到现在，一个是今年才来的新成员。调试 bug 的时候，它们经常在旁边待着，挺安心的。

喜欢音乐，喜欢把生活过得有点秩序。其余的，慢慢边学边过就好。

## 技术栈

### 后端
- C#
- .NET
- ASP.NET Core
- Web API

### 前端 / 桌面
- Avalonia
- Blazor
- Svelte
- TypeScript

### 嵌入式 / 硬件
- STM32
- PCB
- PlatformIO
- nanoFramework

### 工具
- Git
- Docker
- Native AOT
- Godot

## 证书

- 软件设计师
- 软件考试程序员
- 计算机二级

## 开源项目

### Reverse Ports
在 VS Code 底部面板管理 SSH 反向端口转发，让远程设备访问本机服务。支持独立编辑远程与本机端口、一键打开代理终端、自动注入代理变量，并提供中英文界面。
- 仓库: https://github.com/0use-TE/reverse-ports
- 安装扩展: https://marketplace.visualstudio.com/items?itemName=0use-TE.reverse-ports
- 标签: VS Code, SSH, 端口转发, 代理, MIT
- GitHub Stars: 0

### Crystal.Avalonia
Avalonia 应用的轻量基础设施层：模块化架构、依赖注入、View/ViewModel 注册，AOT 友好，可与任意 MVVM 框架配合使用。
- 仓库: https://github.com/0use-TE/Crystal.Avalonia
- 文档: https://0use.net/Crystal.Avalonia/
- 标签: Avalonia, C#, NuGet, MIT
- GitHub Stars: 40

### GOZA.Dock
Avalonia 轻量停靠布局库，通过 Grid + DockRegion + DockSplitter 组合面板，支持桌面与 WebAssembly 演示。
- 仓库: https://github.com/0use-TE/GOZA.Dock
- 文档: https://0use.net/GOZA.Dock/
- 标签: Avalonia, Dock, WASM, MIT
- GitHub Stars: 16

### DotKernel
轻量级、Native AOT 友好的 .NET AI 内核：属性注册插件 / 提示词 / 过滤器，流式调用与工具审批管线，适合 Avalonia（桌面 + WASM）等裁剪友好场景，可作为 Semantic Kernel 的更简替代。
- 仓库: https://github.com/0use-TE/DotKernel
- 文档: https://0use.net/DotKernel/
- 标签: Avalonia, AI, AOT, NuGet, MIT
- GitHub Stars: 0

### Blazor.GoldenLayout
GoldenLayout.js 的 Blazor 封装，在 Blazor 项目中实现可拖拽、IDE 风格的分栏布局，支持声明式与代码配置。
- 仓库: https://github.com/0use-TE/Blazor.GoldenLayout
- 文档: https://0use.net/Blazor.GoldenLayout/
- 标签: Blazor, GoldenLayout, NuGet, MIT
- GitHub Stars: 8

### OpenCopy
Windows 便携工具：在禁止粘贴的网页或软件中，通过模拟键盘输入将剪贴板内容逐字打入目标窗口，支持自定义全局快捷键。
- 仓库: https://github.com/0use-TE/OpenCopy
- 标签: Windows, .NET, 工具, MIT
- GitHub Stars: 7

### GameCollections
游戏合集与相关资源整理，持续更新中。
- 仓库: https://gitee.com/ouse-TE/GameCollections
- 标签: 游戏, 合集

## 全部作品

- [栖点 · Perch](https://0use.net/Perch/)（桌面效率岛 · Avalonia / .NET）：常驻屏幕顶部的效率岛，集成音乐控制、番茄钟、待办、笔记、天气、文件中转与 AI 助手。
- [有宠相簿 · OusePet](https://0use.net/OusePet/)（自托管宠物相簿 · NAS / Docker）：为猫咪和刺猬准备的自托管相簿，本地识别照片与视频中的宠物并整理专属档案。
- [OusePocket](https://0use.net/OusePocket/)（口袋设备系统 · ESP32-P4）：运行在 ESP32-P4 上的轻量多媒体应用框架，原生 LVGL 桌面与 JSON+JS 独立应用。
- [KodoLauncher](https://kodolauncher.com)（Android 启动器）：终端原生 Android 启动器，用指令直达应用，用 HUD 一眼查看系统状态与天气。
- [尊不住了 · BrakeLord](https://0use.net/BrakeLord/)（网页游戏 · 讽刺作品）：以尊界为题材的讽刺驾驶小游戏，支持单人挑战与同屏对战。
- [ReSerialSync](https://github.com/0use-TE/ReSerialSync)（串口调试工具 · Windows / Linux）：基于 Avalonia 与 .NET 的多串口调试工具，支持文本/HEX 收发、停靠布局与 AI 助手。
- [勇者协会](https://0use.net/HeroGuild/)（网页游戏 · 像素动作）：老派西幻像素动作游戏。封印破裂，一块英灵石落到了刚来登记的 F 级见习剑士面前。
- [月渡 · 归灯](https://0use.net/moon-ferry/)（网页游戏 · 双人合作解谜）：狐狸烬和月兔汐捡到一盏没寄出去的河灯，要赶在天亮前把信送到对岸。可以同屏双人，也可以一个人切换角色。
- [烬刃](https://0use.net/ashen-blade/)（网页游戏 · 3D 格斗）：用 Three.js 做的 3D 格斗，可以打人机，也可以同一台电脑双人对战。
- [基米桌宠](https://0use.net/jimi-pet/)（小玩具 · 像素猫）：用我家猫基米做的桌宠，住在一个小桌面上。点它、拎它、喂它、逗它，右键打开菜单。
- [漂流瓶](https://0use.net/drift-bottle/)（小玩具 · 匿名纸条）：写一张纸条装进瓶子扔进海里，再捞起陌生人的瓶子。可以回信，对话只有你们两个人能看到。
- [像素墙](https://0use.net/pixel-wall/)（小玩具 · 多人画布）：大家共用的 256×256 画布，每人每 20 秒放一格，一起慢慢拼出一幅画。
- [一闪 · ISSEN](https://github.com/0use-TE/issen)（离线游戏 · 双人对决）：月下芒原，两名剑客共用一个键盘，先赢三局者胜。下载一个 HTML 文件就能离线玩。
- [我们的小岛](https://github.com/0use-TE/island2d)（像素沙盒 · 可联机）：遭遇暴风雨后在小岛上醒来，采集、种植、建造、探索。需要自己启动服务端，可以和朋友联机。
- [我对未来的一点看法](https://0use.net/agi-era/)（随笔 · AI 预测）：我猜 2028 到 2029 年就能实现 AGI，以后绝大多数人都不用上班。写了我为什么这么想，以及现在该做点什么。
- [潜入水面之下](https://0use.net/freud-dive/)（网页长文 · 精神分析）：一边学弗洛伊德的精神分析，一边试着理解自己。画了张人生水深图，也把当年被写进心里的念头用 C# 一行一行重构掉。
- [我是怎么把脸救回来的](https://0use.net/skin-journey/)（生活笔记）：一个写代码的人的护肤笔记：每天怎么弄、实际在用什么、别抠，以及把折腾脸的时间还给自己。
- [Reverse Ports](https://marketplace.visualstudio.com/items?itemName=0use-TE.reverse-ports)（VS Code · SSH）：在 VS Code 底部面板管理 SSH 反向端口转发，让远程设备访问本机服务。支持独立编辑远程与本机端口、一键打开代理终端、自动注入代理变量，并提供中英文界面。
- [Crystal.Avalonia](https://0use.net/Crystal.Avalonia/)（Avalonia · C#）：Avalonia 应用的轻量基础设施层：模块化架构、依赖注入、View/ViewModel 注册，AOT 友好，可与任意 MVVM 框架配合使用。
- [GOZA.Dock](https://0use.net/GOZA.Dock/)（Avalonia · Dock）：Avalonia 轻量停靠布局库，通过 Grid + DockRegion + DockSplitter 组合面板，支持桌面与 WebAssembly 演示。
- [DotKernel](https://0use.net/DotKernel/)（Avalonia · AI）：轻量级、Native AOT 友好的 .NET AI 内核：属性注册插件 / 提示词 / 过滤器，流式调用与工具审批管线，适合 Avalonia（桌面 + WASM）等裁剪友好场景，可作为 Semantic Kernel 的更简替代。
- [Blazor.GoldenLayout](https://0use.net/Blazor.GoldenLayout/)（Blazor · GoldenLayout）：GoldenLayout.js 的 Blazor 封装，在 Blazor 项目中实现可拖拽、IDE 风格的分栏布局，支持声明式与代码配置。
- [OpenCopy](https://github.com/0use-TE/OpenCopy)（Windows · .NET）：Windows 便携工具：在禁止粘贴的网页或软件中，通过模拟键盘输入将剪贴板内容逐字打入目标窗口，支持自定义全局快捷键。
- [GameCollections](https://gitee.com/ouse-TE/GameCollections)（游戏 · 合集）：游戏合集与相关资源整理，持续更新中。
- [Nestune](https://0use.net/Nestune/)（音乐空间 · 多端）：可以和朋友一起听歌、也可以一起画画的音乐空间。
- [SolderBox](https://0use.net/SolderBox/)（库存管理 · Tauri / PWA）：本地优先的焊接装备与电子元器件库存管理工具，数据都存在自己电脑里。
- [ClearWall](https://0use.net/ClearWall/)（Windows 工具 · Rust）：极简的 Windows 防火墙管理工具，直接读写系统自带的防火墙规则，不装驱动。
- [一隧 · OneTunnel](https://0use.net/OneTunnel/)（Android 应用）：一个安卓 App，统一连接 Clash、WireGuard 和 Tailscale。
- [chip-tour](https://0use.net/chip-tour/)（嵌入式入门 · 3D 图解）：代码交给 AI 写，芯片、电路、板子你得看得懂。用 3D 和动画把一块开发板拆开讲明白。
- [点亮 ESP32](https://0use.net/light-up-esp32/)（嵌入式 · 3D 动画）：ESP32 开发板的 3D 动画：拆解组装、烧录启动，最后点亮那颗蓝色 LED。
- [Pinpedia](https://0use.net/pinpedia/)（单片机引脚百科）：交互式 MCU 引脚图，讲清楚每个引脚能干什么，以及怎么接线。
- [PCB 元件清单](https://0use.net/PCB-Parts/)（电子元件速查）：日常画板常用元件的规格和用途，可以勾选需要的条目并记录数量。
- [ESP32P4USBCam](https://0use.net/ESP32P4USBCam/)（ESP32-P4 · 图传）：把 USB 摄像头的画面经以太网推送出来，约 20fps。
- [ControlLab](https://0use.net/GPTShit/)（PID 仿真 · Avalonia）：用 ESP32 调节加热功率的恒温箱 PID 控制仿真，完全由 GPT 做的。
- [从句子开始](https://0use.net/EnglishLearn/)（英语读写练习）：给中文初学者的英语语法与读写练习，有双语例句、互动练习和语法地图。
- [史纲 · 时序](https://0use.net/ModernChineseHistory/)（考研政治复习）：中国近现代史交互时间轴：重要事件、历史意义、易错辨析和判断自测。
- [Recallix](https://github.com/0use-TE/Recallix)（考研背单词）：用主动回忆和艾宾浩斯遗忘曲线背考研单词的网页应用。
- [墨页](https://github.com/0use-TE/inkstone-md)（Android 应用 · Markdown）：安卓上的 Markdown 应用，支持键盘访问键和明暗主题。
- [OuseCode](https://github.com/0use-TE/OuseCode)（Android 应用 · AI 编程）：在安卓上独立运行 OpenCode，内置 Ubuntu 环境，不需要 Termux 或 Root。
- [OuseDeskKeys](https://github.com/0use-TE/OuseDeskKeys)（Android 工具 · 快捷键）：给联想平板工作台模式用的键盘快捷键：切换任务栏应用、最小化窗口、截图。
- [OuseKeyTester](https://0use.net/OuseKeyTester/)（Android 工具 · 按键测试）：看清每一次按键：大字显示键码和扫描码，并记录本地日志。
- [android-compose-ubuntu-arm64](https://github.com/0use-TE/android-compose-ubuntu-arm64)（构建脚本 · ARM64）：在 Ubuntu ARM64 上直接构建 Compose APK，不用 Android Studio 和 Docker。
- [OuseCraftHub](https://github.com/0use-TE/OuseCraftHub)（Windows 启动器 · Tauri）：OuseCraft 的 Windows 启动器。
- [Codex Multi Launcher](https://github.com/0use-TE/codex-multi-launcher-tauri)（Windows 工具 · Tauri 移植版）：同时开多个互相隔离的 Codex 窗口，由上游的 Electron 版移植到 Tauri 2。
- [UnityTheme.Avalonia](https://0use.net/UnityTheme.Avalonia/)（Avalonia 主题）：长得像 Unity 编辑器的 Avalonia 主题：深色、紧凑、高密度。
- [FloatPanel.Avalonia](https://0use.net/FloatPanel.Avalonia/)（Avalonia 布局）：类似 Flex 的 Avalonia 布局控件，可以在浏览器里边调边看。
- [Godonia](https://github.com/0use-TE/Godonia)（Godot 4 · Avalonia）：在 Godot 4 里嵌入 Avalonia 界面的桥接库。
- [Ouse.Godot.DependencyInjection](https://0use.net/GodotDI/)（Godot 4 · 依赖注入）：给 Godot 4 (.NET) 用的场景树级联依赖注入。
- [Ouse.Diagnostics](https://0use.net/Ouse.Diagnostics/)（Avalonia · AI 调试）：在运行中的 Avalonia 窗口里点一下控件，AI 就知道你说的是哪一个。
- [TwinEngine](https://0use.net/TwinEngineWebDemo/)（Avalonia · 3D 控件）：基于 Avalonia 的跨平台 3D 控件，这里是它的网页演示。
- [SerialSync](https://github.com/0use-TE/SerialSync)（串口调试 · Blazor Hybrid）：用 Blazor Hybrid 做的串口调试工具，ReSerialSync 的前身。
- [SimpleShare](https://github.com/0use-TE/ShareFileForSimple)（文件传输 · Blazor Server）：简单的文件中转工具，能限制总大小和单次上传大小。
- [ElevatorSimulationer](https://0use.net/ElevatorSimulationer/)（模拟程序）：电梯模拟程序。
- [BlazorServerWithIdentityTemplate](https://github.com/0use-TE/BlazorServerWithIdentityTemplate)（.NET 项目模板）：带登录认证、EF Core 和 MudBlazor 的 Blazor Server 项目模板。
- [PrismAvaloniaWithMSDITemplate](https://github.com/0use-TE/PrismAvaloniaWithMSDITempalte)（.NET 项目模板）：接入微软依赖注入的 Prism + Avalonia 项目模板。
- [0use学习革命网](https://0use.net/redweb/)（个人网站 · 红色门户版）：本站的红色政府门户风格版本，三栏首页、公文式列表。
- [小乖](https://0use.net/xiaoguai/)（宠物主页）：非洲迷你刺猬小乖的主页。
- [户晨风选集](https://0use.net/HuChenFeng/)（资料整理 · 文字稿）：户晨风 2023 到 2025 年的直播文字稿，做成了可以翻阅的网页。文字稿来自 Olcmyk/HuChenFeng。
- [孟子涵 · 相关材料汇编](https://0use.net/Cyber-Museum-Zihan-Meng/)（资料整理 · 转载）：整理留存此前公开的孟子涵相关材料，文中的“我”均指原作者。内容未经独立核实，转载不代表认同。

## 实习

### 浙江湖州安吉酷爱智能科技
- 职位: 软件工程师
- 时间: 2025 - 现在
- 担任软件工程师，负责公司智能系统软件开发。将 AI 与 Avalonia 结合，打造上位机系统。

## 学习时间线

- **至今** · 至今-大学毕业 — 学通Dotnet框架,掌握微软技术栈
- **2025-12-20** · 准备实习 — 已找到实习单位，将AI与Avalonia结合，打造最前沿的上位机系统
- **2025-9-12** · 上位机和Godot — 使用Godot来构建我自己的游戏，同时学习Avalonia，开发原生应用
- **2025-8-20** · 完成一款日流量千人应用 — 使用Blazor接入科大讯飞Authentication，为北京丰台教育云平台打造了一款AI对话平台，接入各种大模型，学生，老师已初步使用
- **2025-6-12** · Avalonia And PlatformIO — 期间全面学习Avalonia和platformIO,制作原生应用
- **2025-3-12** · 学习Asp.Net — 期间疯狂学习.Net框架(主要是Asp.Net方面),啃MudBlazor源码,做网站,学会使用nanoFramework
- **2024-12-30** · 通过软件设计师,做出了第一款前后端,数据库的综合Web — 期间简单学习了MySql,UML,ER
- **2024-9-1** · 前端强化学习 — 学习玩JS后，开始接触Blazor和微信小程序,发现了Blazor的组件库MudBlazor
- **2024-7-1** · 开始学习.Net — 寒假期间,接触了Asp.Net Core,学习Entity Framework Core,打通了后端与数据库
- **2024-6-20** · 通过软件考试程序员 — 期间多了多款游戏(包括一款基于Photon的联网游戏),学习设计模式,数据流图等软件知识,Linux正常使用也不在话下了
- **2024-3** · 通过计算机二级,开始学习Linux — 期间参加了一次游戏开发比赛,让我意识到了自己编程水平太差,也发现了我并不喜欢搞嵌入式.语言太低效,我不喜欢。
- **2023-12-20** · 前端,计算机网络 — C语言高一段落了,同时C#,PLC也都懂了一些
- **2023-11-20** · 算法和数据结构,PLC,嵌入式 — 漫长的数算学习开始了，同时学习PLC Smart200,51,Stm32
- **2023-10-20** · 加入游戏开发部 — C语言基础语法学完,加入游戏开发部，开始学习C#和Unity
- **2023-9-11** · C语言 — 大一开始学习C语言

## Q&A

**Q: 为什么叫 Ouse?**
A: Ouse 来自 "0 use"，象征从零开始学习和使用技术的旅程。

**Q: 你的学习目标是什么?**
A: 成为全栈开发者，专注于 .NET 生态系统，同时探索前端新技术。

**Q: 如何联系你?**
A: 可以在 GitHub 上给我发 issue，或者通过博客的联系方式找到我。

## 本站

个人网站 https://0use.net，技术栈：SvelteKit, Svelte 5, TypeScript, Tailwind CSS, GitHub Pages。博客内容来自 https://github.com/0use-TE/OuseBlog。
