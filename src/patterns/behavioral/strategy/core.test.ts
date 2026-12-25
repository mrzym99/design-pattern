import { describe, expect, it } from 'vitest';
import { PASSWORD_STRATEGIES, validate } from './core';

const ids = PASSWORD_STRATEGIES.map((s) => s.id);

describe('校验策略', () => {
  it('全部启用时，合格密码通过', () => {
    const report = validate('Abcdefg1', ids);
    expect(report.ok).toBe(true);
    expect(report.rules.every((r) => r.result.pass)).toBe(true);
  });

  it('不合格密码给出失败原因', () => {
    const report = validate('abcdefg', ids);
    expect(report.ok).toBe(false);
    const failed = report.rules.filter((r) => !r.result.pass).map((r) => r.id);
    expect(failed).toContain('has-number');
    expect(failed).toContain('has-upper');
  });

  it('每条策略可以独立切换：只开一条就只算一条', () => {
    const report = validate('abc', ['min-length']);
    expect(report.rules).toHaveLength(1);
    expect(report.rules[0].id).toBe('min-length');
    expect(report.ok).toBe(false);
  });

  it('不含空格规则只在出现空格时报错', () => {
    expect(validate('a b', ['no-space']).ok).toBe(false);
    expect(validate('ab', ['no-space']).ok).toBe(true);
  });
});
