import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `interface ValidationStrategy {
  check(value: string): string | null; // null = 通过
}

const minLength =
  (n: number): ValidationStrategy =>
  ({ check: (v) => (v.length >= n ? null : \`至少 \${n} 个字符\`) });

const hasNumber: ValidationStrategy = {
  check: (v) => (/\d/.test(v) ? null : '需要包含数字'),
};

class Validator {              // Context：只认接口，不认具体规则
  constructor(private strategies: ValidationStrategy[]) {}

  validate(value: string): string[] {
    return this.strategies
      .map((s) => s.check(value))
      .filter((msg): msg is string => msg !== null);
  }
}

// 换规则 = 换构造参数，Validator 一行不改；要新规则，再写一个实现即可
new Validator([minLength(8), hasNumber]).validate('abc12');`,

  frontend: `// rules.ts —— 表单校验：每条规则就是一个策略
type Rule = (value: string) => string | null;

const required: Rule = (v) => (v.trim() ? null : '必填');
const minLen =
  (n: number): Rule =>
  (v) =>
    v.length >= n ? null : \`至少 \${n} 个字符\`;
const phoneCN: Rule = (v) => (/^1\\d{10}$/.test(v) ? null : '手机号格式不对');

// 按字段组合注册，校验流程不感知具体规则
const schema: Record<string, Rule[]> = {
  phone: [required, phoneCN],
};
schema['password'] = [required, minLen(8)];
function validate(field: string, value: string): string[] {
  return (schema[field] ?? [])
    .map((rule) => rule(value))
    .filter((msg): msg is string => msg !== null);
}

// 新增规则：写一个 Rule 函数，塞进 schema——调用方与校验流程零改动`,
};
