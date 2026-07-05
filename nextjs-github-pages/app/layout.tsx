import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'local-todo — 纯本地待办',
  description: '数据保存在浏览器 IndexedDB 中的纯本地 Todo 应用。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="font-sans">{children}</body>
    </html>
  );
}
