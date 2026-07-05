import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { Todo } from '../lib/db';
import { CheckIcon, PencilIcon, TrashIcon } from './icons';

interface Props {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (todo: Todo) => void;
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    const t = draft.trim();
    if (t && t !== todo.title) onEdit(todo.id!, t);
    else setDraft(todo.title);
    setEditing(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -12, height: 0, marginBottom: 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      className="group flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-line transition hover:ring-line/80 hover:shadow-[0_4px_18px_-14px_rgba(55,53,47,0.6)]"
    >
      <button
        onClick={() => onToggle(todo.id!, !todo.completed)}
        aria-label={todo.completed ? '标记为未完成' : '标记为完成'}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
          todo.completed
            ? 'border-accent bg-accent text-white'
            : 'border-ink-soft/40 text-transparent hover:border-accent'
        }`}
      >
        {todo.completed && <CheckIcon className="h-3.5 w-3.5" />}
      </button>

      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') {
              setDraft(todo.title);
              setEditing(false);
            }
          }}
          className="min-w-0 flex-1 rounded-md bg-accent-soft/60 px-2 py-1 text-[15px] text-ink focus:outline-none focus:ring-1 focus:ring-accent"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className={`min-w-0 flex-1 cursor-text truncate text-[15px] transition ${
            todo.completed ? 'text-ink-soft/60 line-through' : 'text-ink'
          }`}
          title={todo.title}
        >
          {todo.title}
        </span>
      )}

      <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition group-hover:opacity-100">
        <button
          onClick={() => setEditing(true)}
          aria-label="编辑"
          className="rounded-md p-1.5 text-ink-soft transition hover:bg-line hover:text-ink"
        >
          <PencilIcon className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(todo)}
          aria-label="删除"
          className="rounded-md p-1.5 text-ink-soft transition hover:bg-red-50 hover:text-red-500"
        >
          <TrashIcon className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
