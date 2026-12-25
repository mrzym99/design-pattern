import { useMemo, useState } from 'react';
import { PASSWORD_STRATEGIES, validate } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

export default function StrategyDemo() {
  const [value, setValue] = useState('');
  const [activeIds, setActiveIds] = useState<string[]>([
    'min-length',
    'has-number',
    'no-space',
  ]);

  // 调用方：无论开几条规则、规则怎么加，都只是这一个函数调用
  const report = useMemo(() => validate(value, activeIds), [value, activeIds]);
  const hasInput = value.length > 0;

  const toggle = (id: string) => {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div>
      <div className={styles.field}>
        <label className={shared.label} htmlFor="pwd">
          设置密码
        </label>
        <input
          id="pwd"
          type="text"
          className={shared.input}
          placeholder="输入时实时校验…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      <div className={shared.controls}>
        <span className={shared.label}>启用规则：</span>
        {PASSWORD_STRATEGIES.map((s) => {
          const on = activeIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              title={s.hint}
              aria-pressed={on}
              className={`${shared.chip} ${on ? shared.chipActive : ''}`}
              onClick={() => toggle(s.id)}
            >
              {on ? '✓ ' : ''}
              {s.label}
            </button>
          );
        })}
      </div>

      <ul className={styles.checklist} aria-label="校验结果" aria-live="polite">
        {report.rules.map((r) => (
          <li key={r.id} className={shared.judge}>
            <span
              className={`${shared.judgeIcon} ${
                !hasInput ? '' : r.result.pass ? shared.judgeOk : shared.judgeBad
              }`}
              aria-hidden="true"
            >
              {!hasInput ? '·' : r.result.pass ? '✓' : '✗'}
            </span>
            <span className={`${shared.judgeText} ${r.result.pass && hasInput ? shared.judgeOkText : ''}`}>
              {r.label}
              {hasInput && !r.result.pass ? `：${r.result.message}` : ''}
            </span>
          </li>
        ))}
        {report.rules.length === 0 ? (
          <li className={shared.judgeText}>没有启用任何规则。</li>
        ) : null}
      </ul>

      <p className={styles.verdict}>
        {report.rules.length === 0
          ? ''
          : hasInput
            ? report.ok
              ? '这条密码可以通过当前规则。'
              : `还差 ${report.rules.filter((r) => !r.result.pass).length} 条。`
            : '等输入。'}
      </p>

      <p className={styles.note}>
        加一条规则 = 注册一个新策略，校验调用 <code>validate(value, activeIds)</code> 一行不改。
      </p>
    </div>
  );
}
