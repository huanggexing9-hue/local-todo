'use client';

// 完整交互逻辑与组件请参考本项目已部署的 Vite 版本（src/App.tsx 及 src/components/*）。
// 该文件展示 Next.js App Router 下必须使用 'use client' 才能访问 IndexedDB 的要点。
import { useEffect, useState } from 'react';
import { type Todo, addTodo, deleteTodo, getAllTodos, toggleTodo } from '@/lib/db';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [value, setValue] = useState('');

  // IndexedDB 只在客户端可用，因此在 useEffect 中拉取，避免水合(Hydration)错误。
  const refresh = async () => setTodos(await getAllTodos());

  useEffect(() => {
    (async () => {
      await refresh();
      setLoading(false);
    })();
  }, []);

  const add = async () => {
    if (!value.trim()) return;
    await addTodo(value);
    setValue('');
    await refresh();
  };

  if (loading) return <main className="p-10">加载中…</main>;

  return (
    <main className="mx-auto max-w-xl p-10">
      <h1 className="mb-6 text-3xl font-semibold">local-todo</h1>
      <div className="mb-4 flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="添加待办…"
          className="flex-1 rounded-lg border border-line px-3 py-2"
        />
        <button onClick={add} className="rounded-lg bg-accent px-4 py-2 text-white">
          添加
        </button>
      </div>
      <ul className="space-y-2">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2">
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTodo(t.id!, !t.completed).then(refresh)}
            />
            <span className={t.completed ? 'flex-1 line-through text-ink-soft' : 'flex-1'}>{t.title}</span>
            <button onClick={() => deleteTodo(t.id!).then(refresh)} className="text-red-500">
              删除
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
