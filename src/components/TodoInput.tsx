import { useState } from 'react';
import { PlusIcon } from './icons';

interface Props {
  onAdd: (title: string) => void | Promise<void>;
}

export default function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  const submit = async () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    await onAdd(trimmed);
    setValue('');
  };

  return (
    <div
      className={`flex items-center gap-2 rounded-2xl bg-white px-2 py-2 ring-1 transition-all duration-200 ${
        focused ? 'ring-accent/60 shadow-[0_6px_24px_-12px_rgba(47,111,79,0.5)]' : 'ring-line shadow-sm'
      }`}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-ink-soft">
        <PlusIcon className="h-5 w-5" />
      </div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="添加一条待办，回车确认…"
        className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-soft/60 focus:outline-none"
      />
      <button
        onClick={submit}
        disabled={!value.trim()}
        className="shrink-0 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white transition enabled:hover:bg-[#26593f] disabled:cursor-not-allowed disabled:opacity-40"
      >
        添加
      </button>
    </div>
  );
}
