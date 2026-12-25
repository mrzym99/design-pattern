import { describe, expect, it } from 'vitest';
import { USER_ADAPTERS } from './core';

describe('适配器', () => {
  it('三个数据源适配出同一个 UserView', () => {
    const views = USER_ADAPTERS.map((a) => a.adapt());
    for (const view of views) {
      expect(view).toEqual({ name: '张小工', title: '前端工程师', level: 5 });
    }
  });

  it('每个适配器都提供了原始返回用于展示', () => {
    for (const a of USER_ADAPTERS) {
      expect(a.raw.length).toBeGreaterThan(0);
    }
  });

  it('不同数据源的原始返回各不相同', () => {
    const [xml, rest, mock] = USER_ADAPTERS.map((a) => a.raw);
    expect(xml).not.toBe(rest);
    expect(rest).not.toBe(mock);
    expect(xml).toContain('<grade>P5</grade>');
  });
});
