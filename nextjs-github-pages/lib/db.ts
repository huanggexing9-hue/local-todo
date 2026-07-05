import Dexie, { type Table } from 'dexie';

export interface Todo {
  id?: number;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

class LocalTodoDB extends Dexie {
  todos!: Table<Todo, number>;

  constructor() {
    super('local-todo');
    this.version(1).stores({
      todos: '++id, completed, createdAt, updatedAt',
    });
  }
}

export const db = new LocalTodoDB();

export async function getAllTodos(): Promise<Todo[]> {
  return db.todos.orderBy('createdAt').reverse().toArray();
}

export async function addTodo(title: string): Promise<number> {
  const now = Date.now();
  return db.todos.add({ title: title.trim(), completed: false, createdAt: now, updatedAt: now });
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
