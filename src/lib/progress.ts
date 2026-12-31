import { useSyncExternalStore } from 'react';

/**
 * 学习进度：只保存在当前浏览器的 localStorage 里，
 * 读写全部包在 try/catch 中——隐私模式或禁用存储时退回内存状态，页面照常可用。
 */

const STORAGE_KEY = 'design-patterns-atlas:progress:v1';

export interface ProgressState {
  /** 已学完（自测全部答对）的课程 id */
  completed: string[];
}

const EMPTY: ProgressState = { completed: [] };

function load(): ProgressState {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY;
    const completed = (parsed as { completed?: unknown }).completed;
    if (!Array.isArray(completed)) return EMPTY;
    return { completed: completed.filter((x): x is string => typeof x === 'string') };
  } catch {
    return EMPTY;
  }
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function persist(next: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 存储不可用：只保留内存中的进度
  }
}

function commit(next: ProgressState): void {
  state = next;
  persist(next);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent): void => {
    if (event.key !== STORAGE_KEY) return;
    state = load();
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): ProgressState {
  return state;
}

function getServerSnapshot(): ProgressState {
  return EMPTY;
}

/** 标记一课学完（自测全部答对时调用） */
export function markLessonComplete(id: string): void {
  if (state.completed.includes(id)) return;
  commit({ completed: [...state.completed, id] });
}

/** 清空学习进度 */
export function resetProgress(): void {
  commit({ completed: [] });
}

/** React hook：订阅进度变化 */
export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
