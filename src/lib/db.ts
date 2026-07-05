import Dexie, { type Table } from 'dexie';

export interface Todo {
  id?: number;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

/**
 * LocalTodoDB — a thin Dexie (IndexedDB) wrapper.
 * All data lives entirely in the browser. No backend, no network.
 */
class LocalTodoDB extends Dexie {
  todos!: Table<Todo, number>;

  constructor() {
    super('local-todo');
    this.version(1).stores({
      // Primary key ++id (auto-increment), plus indexes for querying.
      todos: '++id, completed, createdAt, updatedAt',
    });
  }
}

export const db = new LocalTodoDB();

/* ------------------------------ CRUD helpers ------------------------------ */

export async function getAllTodos(): Promise<Todo[]> {
  return db.todos.orderBy('createdAt').reverse().toArray();
}

export async function addTodo(title: string): Promise<number> {
  const now = Date.now();
  return db.todos.add({
    title: title.trim(),
    completed: false,
    createdAt: now,
    updatedAt: now,
  });
}

export async function updateTodoTitle(id: number, title: string): Promise<void> {
  await db.todos.update(id, { title: title.trim(), updatedAt: Date.now() });
}

export async function toggleTodo(id: number, completed: boolean): Promise<void> {
  await db.todos.update(id, { completed, updatedAt: Date.now() });
}

export async function deleteTodo(id: number): Promise<void> {
  await db.todos.delete(id);
}

export async function clearCompleted(): Promise<void> {
  const ids = (await db.todos.toArray()).filter((t) => t.completed).map((t) => t.id!);
  if (ids.length) await db.todos.bulkDelete(ids);
}

/** Seed a few starter items on the very first run so the app isn't empty. */
export async function seedIfEmpty(): Promise<void> {
  const count = await db.todos.count();
  if (count > 0) return;
  const now = Date.now();
  await db.todos.bulkAdd([
    { title: '欢迎使用 local-todo — 数据只存在你的浏览器里', completed: false, createdAt: now - 3000, updatedAt: now - 3000 },
    { title: '双击一条待办即可编辑', completed: false, createdAt: now - 2000, updatedAt: now - 2000 },
    { title: '试试上方的筛选和搜索', completed: true, createdAt: now - 1000, updatedAt: now - 1000 },
  ]);
}
