/** 策略模式核心逻辑（与 UI 无关，可单测） */

export interface CheckResult {
  pass: boolean;
  /** 未通过时的原因 */
  message: string;
}

export interface PasswordStrategy {
  id: string;
  label: string;
  /** 规则说明（未输入时展示） */
  hint: string;
  check(value: string): CheckResult;
}

const PASS: CheckResult = { pass: true, message: '' };

export const PASSWORD_STRATEGIES: PasswordStrategy[] = [
  {
    id: 'min-length',
    label: '长度 ≥ 8',
    hint: '至少 8 个字符',
    check: (v) =>
      v.length >= 8 ? PASS : { pass: false, message: `现在只有 ${v.length} 个字符` },
  },
  {
    id: 'has-number',
    label: '含数字',
    hint: '至少有一个 0-9',
    check: (v) => (/\d/.test(v) ? PASS : { pass: false, message: '还没有数字' }),
  },
  {
    id: 'has-upper',
    label: '含大写字母',
    hint: '至少一个大写 A-Z',
    check: (v) => (/[A-Z]/.test(v) ? PASS : { pass: false, message: '还没有大写字母' }),
  },
  {
    id: 'no-space',
    label: '不含空格',
    hint: '不能有空格',
    check: (v) => (v.includes(' ') ? { pass: false, message: '含有空格' } : PASS),
  },
];

export interface RuleReport {
  id: string;
  label: string;
  result: CheckResult;
}

export interface ValidateReport {
  /** 当前启用且全部通过 */
  ok: boolean;
  rules: RuleReport[];
}

/**
 * 调用方：只认 PasswordStrategy 接口。
 * 新增 / 切换规则 = 改 activeIds，这里一行不用动。
 */
export function validate(value: string, activeIds: readonly string[]): ValidateReport {
  const rules = PASSWORD_STRATEGIES.filter((s) => activeIds.includes(s.id)).map((s) => ({
    id: s.id,
    label: s.label,
    result: s.check(value),
  }));
  return { ok: rules.every((r) => r.result.pass), rules };
}
