import { AnimatePresence, motion } from 'framer-motion';
import type { Todo } from '../lib/db';
import TodoItem from './TodoItem';
import { LeafIcon } from './icons';

interface Props {
  todos: Todo[];
  loading: boolean;
  emptyLabel: string;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (todo: Todo) => void;
}

export default function TodoList({ todos, loading, emptyLabel, onToggle, onEdit, onDelete }: Props) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-11 animate-pulse rounded-xl bg-line/70" />
        ))}
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white/50 py-14 text-center"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <LeafIcon className="h-6 w-6" />
        </div>
        <p className="text-sm font-medium text-ink">{emptyLabel}</p>
        <p className="mt-1 text-xs text-ink-soft">这里空空如也 · 好好享受吧</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence initial={false}>
        {todos.map((t) => (
          <TodoItem key={t.id} todo={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </div>
  );
}
