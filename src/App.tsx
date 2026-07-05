import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  type Todo,
  addTodo,
  clearCompleted,
  deleteTodo,
  getAllTodos,
  seedIfEmpty,
  toggleTodo,
  updateTodoTitle,
} from './lib/db';
import TodoInput from './components/TodoInput';
import TodoFilters, { type Filter } from './components/TodoFilters';
import TodoList from './components/TodoList';
import ConfirmModal from './components/ConfirmModal';
import { LeafIcon } from './components/icons';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState<Todo | null>(null);

  // IndexedDB only exists on the client — pull data inside useEffect.
  const refresh = async () => setTodos(await getAllTodos());

  useEffect(() => {
    (async () => {
      await seedIfEmpty();
      await refresh();
      setLoading(false);
    })();
  }, []);

  const handleAdd = async (title: string) => {
    await addTodo(title);
    await refresh();
  };

  const handleToggle = async (id: number, completed: boolean) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed } : t)));
    await toggleTodo(id, completed);
    await refresh();
  };

  const handleEdit = async (id: number, title: string) => {
    await updateTodoTitle(id, title);
    await refresh();
  };

  const confirmDelete = async () => {
    if (pendingDelete?.id != null) {
      await deleteTodo(pendingDelete.id);
      await refresh();
    }
    setPendingDelete(null);
  };

  const handleClearCompleted = async () => {
    await clearCompleted();
    await refresh();
  };

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return todos
      .filter((t) => (filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true))
      .filter((t) => (q ? t.title.toLowerCase().includes(q) : true));
  }, [todos, filter, query]);

  const emptyLabel = query
    ? '没有匹配的待办'
    : filter === 'completed'
      ? '还没有已完成的事项'
      : filter === 'active'
        ? '全部完成啦！'
        : '开始添加你的第一条待办';

  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col px-5 py-10 sm:py-16">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <div className="mb-2 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
            <LeafIcon className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium tracking-wide text-ink-soft">local-todo</span>
        </div>
        <h1
          className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          style={{ fontFamily: '"Newsreader", serif' }}
        >
          今天，想完成些什么？
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          纯本地存储 · 数据保存在你的浏览器 IndexedDB 中 · 刷新也不会丢失。
        </p>
      </motion.header>

      {/* Input */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        className="mb-5"
      >
        <TodoInput onAdd={handleAdd} />
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="mb-4"
      >
        <TodoFilters
          filter={filter}
          onFilter={setFilter}
          query={query}
          onQuery={setQuery}
          counts={counts}
        />
      </motion.div>

      {/* List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.24 }}
        className="flex-1"
      >
        <TodoList
          todos={visible}
          loading={loading}
          emptyLabel={emptyLabel}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={setPendingDelete}
        />
      </motion.div>

      {/* Footer */}
      {!loading && counts.all > 0 && (
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-ink-soft">
          <span>
            剩余 <span className="font-medium text-ink">{counts.active}</span> 项未完成
          </span>
          {counts.completed > 0 && (
            <button onClick={handleClearCompleted} className="transition hover:text-ink">
              清除已完成 ({counts.completed})
            </button>
          )}
        </div>
      )}

      <ConfirmModal
        open={pendingDelete !== null}
        title="删除这条待办？"
        message={pendingDelete ? `“${pendingDelete.title}” 将被永久删除，此操作无法撤销。` : ''}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
