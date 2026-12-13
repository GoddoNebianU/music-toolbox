# Music Toolbox（音乐工具箱）

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

一个轻量、开箱即用的音乐练习工具箱，基于 Vite + React 构建。完全运行在浏览器端，无需后端、登录或数据库，音频分析全部在本地完成。

## 功能

- **音高回声（Pitch Echo）** — 通过麦克风实时检测音高，并配有实时钢琴/音卷可视化。
- **听音练习（Pitch Practice）** — 练耳训练：听一个音并识别它，实时统计准确率。
- **竖笛指法（Recorder Fingering）** — 按调性与唱名（solfège）查询竖笛指法图，支持音阶预设与序列播放。
- **哨笛指法（Tin Whistle Fingering）** — D 调哨笛指法（含第三八度），支持序列播放。

![音乐工具箱首页](screenshots/home.png)

![竖笛指法：C 大调音阶](screenshots/recorder-fingering.png)

![手机宽度下的首页](screenshots/mobile.png)

## 快速开始

```bash
bun install
bun run dev
```

打开 <http://localhost:43232>。

## 构建与部署

```bash
bun run typecheck
bun run build
```

产物输出到 `dist/`。这是一个纯静态单页应用（SPA），可将 `dist/` 部署到任意静态托管或 CDN。

本地预览生产构建：

```bash
bun run preview
```

## 技术栈

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/)
- [TanStack Router](https://tanstack.com/router)（客户端路由）
- [Tailwind CSS v4](https://tailwindcss.com/)（通过 `@tailwindcss/vite`）
- [Zustand](https://zustand.docs.pmnd.rs/)（本地状态管理）
- [pitchy](https://github.com/alexanderwallin/pitchy)（音高检测）
- [sonner](https://sonner.emilkowal.ski/)（Toast 提示）
- 设计系统原语（Radix UI + CVA）内置于 `packages/design-system`
- i18n 与共享构建配置内置于 `packages/i18n`、`packages/config`

支持英文（`en-US`）与简体中文（`zh-CN`）两种语言。

## 目录结构

```
src/
├── routes/        # 页面路由（首页、音高回声、听音练习、竖笛、哨笛）
├── components/    # UI 组件（导航栏、钢琴、指法图等）
├── lib/           # 音频、画布、音高检测、序列播放等工具
├── locales/       # en-US / zh-CN 文案
└── styles.css
packages/
├── design-system/ # Radix + CVA 设计系统原语
├── i18n/          # locale 常量、cookie、翻译工厂
└── config/        # 共享 tsconfig 与构建配置
```

## 开发约定

- Web Audio / MediaRecorder / canvas 资源须在卸载时释放：断开节点、关闭 `AudioContext`、`URL.revokeObjectURL`、取消动画帧。
- UI 仅使用设计系统原语与 `cn`，禁止 barrel 聚合导入；图标仅使用 `lucide-react`。
- 禁止 `as any` / `@ts-ignore` / `@ts-expect-error`；外部数据先校验再使用。
- 单文件不超过 400 行；3 处以上重复逻辑再抽共享工具。
- 本仓库不使用 `useMemo` / `useCallback` / `memo()`（React Compiler 已开启）。
- 新增或修改文案时，须同时补全 `src/locales/en-US.json` 与 `zh-CN.json`。

## 许可证

[MIT](./LICENSE) © 2026 GoddoNebianU
