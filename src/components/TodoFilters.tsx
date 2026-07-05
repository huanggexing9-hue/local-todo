import { SearchIcon, XIcon } from './icons';

export type Filter = 'all' | 'active' | 'completed';

interface Props {
  filter: Filter;
  onFilter: (f: Filter) => void;
  query: string;
  onQuery: (q: string) => void;
  counts: { all: number; active: number; completed: number };
}

const TABS: { key: Filter; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '未完成' },
  { key: 'completed', label: '已完成' },
];

export default function TodoFilters({ filter, onFilter, query, onQuery, counts }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-1 rounded-xl bg-line/60 p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => onFilter(t.key)}
            className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              filter === t.key ? 'bg-white text-ink shadow-sm' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {t.label}
            <span className="ml-1.5 text-xs text-ink-soft/70">{counts[t.key]}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 ring-1 ring-line sm:w-64">
        <SearchIcon className="h-4 w-4 shrink-0 text-ink-soft" />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="搜索待办…"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none"
        />
        {query && (
          <button onClick={() => onQuery('')} className="text-ink-soft transition hover:text-ink">
            <XIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
