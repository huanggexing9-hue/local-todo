/** @type {import('next').NextConfig} */

// 👇 把 REPO_NAME 替换成你的仓库名，例如 'local-todo'
const REPO_NAME = 'local-todo';
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  // 静态导出 —— 生成纯静态 HTML/CSS/JS，可直接托管在 GitHub Pages
  output: 'export',

  // GitHub Pages 不支持 Next.js 图片优化服务，必须关闭
  images: {
    unoptimized: true,
  },

  // GitHub Pages 会把站点部署在 https://<username>.github.io/<REPO_NAME>/
  // 因此需要设置子路径前缀，否则所有静态资源 404
  //basePath: isProd ? `/${REPO_NAME}` : '',
  //assetPrefix: isProd ? `/${REPO_NAME}/` : '',

  // 让导出的每个路由生成 index.html，避免 GitHub Pages 的路径 404
  trailingSlash: true,
};

export default nextConfig;
