import { describe, expect, it } from 'vitest';
import { ToastManager } from './core';

describe('ToastManager 单例', () => {
  it('多次 getInstance 返回同一个实例', () => {
    const a = ToastManager.getInstance();
    const b = ToastManager.getInstance();
    expect(a).toBe(b);
    expect(a.id).toBe(b.id);
  });

  it('show 的记录永远来自同一个实例', () => {
    const a = ToastManager.getInstance();
    const b = ToastManager.getInstance();
    const r1 = a.show('第一条');
    const r2 = b.show('第二条');
    expect(r1.instanceId).toBe(r2.instanceId);
    expect(r2.call).toBe(r1.call + 1);
  });
});
