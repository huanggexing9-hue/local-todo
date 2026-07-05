# local-todo (Next.js + GitHub Pages)

纯本地存储的 Todo 应用，使用 IndexedDB (Dexie.js)，无后端依赖，支持静态导出并部署到 GitHub Pages。

## 部署到 GitHub Pages

1. 打开 `next.config.mjs`，把 `const REPO_NAME = 'local-todo'` 改成你的**仓库名**。
2. 把代码推送到 GitHub 仓库的 `main` 分支。
3. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 每次推送到 `main`，`.github/workflows/deploy.yml` 会自动构建静态文件并部署。
5. 访问 `https://<username>.github.io/<REPO_NAME>/`。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 生成 out/ 静态文件
```

## 关键要点

- `output: 'export'` — 静态导出。
- `images: { unoptimized: true }` — 关闭图片优化（GitHub Pages 无优化服务）。
- `basePath` / `assetPrefix` — 适配子路径 `/${REPO_NAME}`。
- 访问 IndexedDB 的组件必须标记 `'use client'`，并在 `useEffect` 中拉取数据以避免水合错误。
