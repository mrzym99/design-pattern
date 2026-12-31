import { useState } from 'react';
import type { HookPrompt as HookPromptData } from '../types';
import styles from './HookPrompt.module.css';

/** 开课前的「先想一想」：先提问，看过提示再展开，不判分 */
export default function HookPrompt({ hook }: { hook: HookPromptData }) {
  const [open, setOpen] = useState(false);

  return (
    <aside className={styles.box} aria-label="开课前先想一想">
      <p className={styles.eyebrow}>开课前 · 先想一想</p>
      <p className={styles.question}>{hook.question}</p>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? '收起提示' : '想好了，看看提示'}
      </button>
      {open ? <p className={styles.hint}>{hook.hint}</p> : null}
    </aside>
  );
}
