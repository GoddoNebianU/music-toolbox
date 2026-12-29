# 音乐工具箱

[English](README.en.md)

[音乐站](https://music.lernu.cc)提供实时音高检测、听音自测、竖笛和 D 调哨笛指法查询。音频在浏览器内处理。麦克风需要 HTTPS 或 localhost。

![音乐工具箱首页](screenshots/home-zh.png)

## 本地运行

使用 Bun 1.5.0。在仓库根目录执行以下命令，打开 http://localhost:43232 。

```sh
bun install --frozen-lockfile
bun run dev
```

`bun run check` 执行类型检查、单元测试和生产构建。首次运行浏览器测试前执行 `bunx playwright install --only-shell chromium`，然后在构建后执行 `bun run test:e2e`。测试使用本地合成信号，无需麦克风授权。

## 发布

GitHub Actions 检查拉取请求。推送到 main 或在 main 手动运行工作流时，检查通过后才发布。仓库 Secrets 需要配置 VPS_HOST、VPS_USER、VPS_SSH_KEY 和 VPS_KNOWN_HOSTS。

工作流通过 rsync 同步 dist 到 VPS 的 /opt/learn-languages/music/。同步会删除目录内旧文件，该目录只存放构建产物。系统 Caddy 在 127.0.0.1:43222 提供静态文件，未命中文件的页面路径回退到 index.html。发布后从公网校验 revision.txt 和竖笛页面。回滚时在 main 撤销有问题的提交并推送。
