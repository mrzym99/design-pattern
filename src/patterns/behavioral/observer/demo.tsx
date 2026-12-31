import { useState } from 'react';
import { STOCK_OBSERVERS, StockNotifier } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

interface LogEntry {
  tag: string;
  text: string;
  muted?: boolean;
}

export default function ObserverDemo() {
  const [notifier] = useState(() => {
    const n = new StockNotifier('限定球鞋 · 42 码');
    for (const observer of STOCK_OBSERVERS) n.subscribe(observer);
    return n;
  });
  const [subscribed, setSubscribed] = useState<string[]>(
    STOCK_OBSERVERS.map((o) => o.id),
  );
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [stock, setStock] = useState(0);

  const toggle = (id: string) => {
    const observer = STOCK_OBSERVERS.find((o) => o.id === id);
    if (!observer) return;
    if (subscribed.includes(id)) {
      notifier.unsubscribe(id);
      setSubscribed((prev) => prev.filter((x) => x !== id));
      setLogs((prev) => [
        ...prev,
        { tag: '退订', text: `${observer.label} 退出订阅列表，之后的补货与它无关`, muted: true },
      ]);
    } else {
      notifier.subscribe(observer);
      setSubscribed((prev) => [...prev, id]);
      setLogs((prev) => [
        ...prev,
        { tag: '订阅', text: `${observer.label} 加入订阅列表` },
      ]);
    }
  };

  const restock = () => {
    const result = notifier.restock(3);
    setStock(result.stock);

    const entries: LogEntry[] = [
      {
        tag: '补货',
        text: `库存 → ${result.stock}，开始遍历订阅列表（${result.notifications.length} 个订阅者）`,
      },
      ...result.notifications.map((n) => ({ tag: n.label, text: n.message })),
    ];
    if (result.notifications.length === 0) {
      entries.push({
        tag: '无人收到',
        text: '订阅列表是空的：发布者只管发布，没人订阅就没人收到通知',
        muted: true,
      });
    }
    setLogs((prev) => [...prev, ...entries]);
  };

  return (
    <div>
      <div className={styles.stage}>
        <div className={styles.subjectCard}>
          <p className={styles.cardLabel}>主题 · StockNotifier</p>
          <p className={styles.product}>{notifier.product}</p>
          <p className={styles.stockLine}>
            <strong>{stock}</strong> 件库存
          </p>
        </div>
        <span className={styles.arrow} aria-hidden="true">
          notify →
        </span>
        <div className={styles.listCard}>
          <p className={styles.cardLabel}>订阅列表（当前 {subscribed.length} 个观察者）</p>
          {subscribed.length === 0 ? (
            <p className={styles.empty}>空：发布者不知道要找谁</p>
          ) : (
            <ul className={styles.subList}>
              {STOCK_OBSERVERS.filter((o) => subscribed.includes(o.id)).map((o) => (
                <li key={o.id}>{o.label}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={shared.controls}>
        <span className={shared.label}>订阅者：</span>
        {STOCK_OBSERVERS.map((o) => {
          const on = subscribed.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              className={`${shared.chip} ${on ? shared.chipActive : ''}`}
              onClick={() => toggle(o.id)}
            >
              {on ? '✓ ' : ''}
              {o.label}
            </button>
          );
        })}
        <button type="button" className="btn" onClick={restock}>
          补货 +3，通知订阅者
        </button>
      </div>

      <p className={shared.panelLabel}>通知记录</p>
      <ol className={shared.log} aria-label="通知记录" aria-live="polite">
        {logs.map((entry, i) => (
          <li key={i} className={shared.logRow}>
            <span className={shared.logTag}>{entry.tag}</span>
            <span className={entry.muted ? styles.mutedText : undefined}>{entry.text}</span>
          </li>
        ))}
      </ol>

      <p className={styles.note}>
        主题只认 <code>StockObserver</code> 接口：订阅、退订、补货都在改订阅列表，
        发布者从来不知道列表里具体是谁。
      </p>
    </div>
  );
}
