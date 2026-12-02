# Music Toolbox

Vite 8 + React 19 + TanStack Router 的纯前端音乐练习工具集：音高回声、听音练习、竖笛指法、哨笛指法。无后端、无认证、无数据库；音频分析全部在浏览器完成。

## 结构

```
src/
├── routes/{index,pitch-echo,pitch-practice,recorder,tin-whistle}.tsx
├── components/{navbar,piano,recorder-fingering,tin-whistle-fingering,...}.tsx
├── lib/{audio,canvas,piano,use-mic-pitch,use-audio-file-pitch,...}.ts
├── locales/{en-US,zh-CN}.json
└── styles.css
packages/
├── design-system/   # Radix + CVA 展示原语（Tailwind 源码扫描）
├── i18n/            # locale 常量、cookie、翻译工厂
└── config/          # 共享 tsconfig
```

## 约束

- Web Audio / MediaRecorder / canvas 资源必须在卸载时释放：断开节点、关闭 AudioContext、`URL.revokeObjectURL`、取消动画帧。
- UI 只用设计系统原语（`@goddonebianu/design-system/<name>`）与 `cn`；禁止 barrel 聚合导入。
- 图标只用 `lucide-react`；禁止内联 SVG。
- 禁止 `as any` / `@ts-ignore` / `@ts-expect-error`；外部数据先校验再使用。
- 文件 ≤ 400 行；3 处以上重复逻辑再抽共享工具。
- 本仓库不使用 `useMemo` / `useCallback` / `memo()`（React Compiler 已开启）。

## i18n

- 仅 `en-US` / `zh-CN`；locale 存 cookie，默认 `en-US`。
- 文案在 `src/locales/{en-US,zh-CN}.json`，新增/修改 key 必须同时补全两个 locale。
- 调用：`useTranslation()` → `t("namespace.key", { value })`。

## 命令

```bash
bun install
bun run dev        # http://localhost:43232
bun run typecheck
bun run build      # tsc --noEmit && vite build
bun run preview
```

## 维护

| 改了        | 同步更新                                  |
| ----------- | ----------------------------------------- |
| 路由 / 页面 | 本文件「结构」                            |
| i18n key    | `src/locales/en-US.json` + `zh-CN.json`   |
| 构建配置    | `vite.config.ts` / `tsconfig.json`        |
