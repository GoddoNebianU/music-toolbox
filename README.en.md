# Music Toolbox

[简体中文](README.md)

[Music Toolbox](https://music.lernu.cc) offers live pitch detection, ear training, recorder fingerings and a D tin whistle chart with sequence playback. Audio stays in your browser. Microphone access requires HTTPS or localhost.

![Pitch, practice and fingering tools](screenshots/home-en.png)

## Local development

Use Bun 1.5.0. From the repository root, run the following commands and open [localhost](http://localhost:43232).

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run check` for type checking, unit tests and the production build. Before the first browser test, install Chromium with `bunx playwright install --only-shell chromium`. After building, run `bun run test:e2e`. Tests use synthetic signals and require no microphone permission.

## Deployment

GitHub Actions checks pull requests. Successful pushes or manual runs on main can deploy with the repository secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` and `VPS_KNOWN_HOSTS`.

The workflow mirrors dist to `/opt/learn-languages/music/` using rsync. Keep only build artifacts there because the sync deletes stale files. Caddy serves the SPA on 127.0.0.1:43222 with an index.html fallback. The workflow verifies revision.txt and the recorder page publicly. To roll back, revert the change on main and push.

[License](LICENSE)
