import { useMemo } from 'react';
import { tokenize } from '../lib/highlight';
import styles from './CodeBlock.module.css';

interface Props {
  code: string;
  caption?: string;
  /** 左上角语言徽标 */
  lang?: string;
}

export default function CodeBlock({ code, caption, lang = 'TS' }: Props) {
  const tokens = useMemo(() => tokenize(code), [code]);
  return (
    <figure className={styles.code}>
      <div className={styles.header}>
        <span className={styles.badge}>{lang}</span>
        {caption ? <span className={styles.caption}>{caption}</span> : null}
      </div>
      <pre className={styles.pre}>
        <code>
          {tokens.map((t, i) =>
            t.kind === 'plain' ? (
              t.text
            ) : (
              <span key={i} className={styles[t.kind]}>
                {t.text}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}
