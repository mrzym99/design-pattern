import { useState } from 'react';
import { ToastManager } from './core';
import type { ToastRecord } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

const MESSAGES = [
  '网络似乎开小差了，稍后再试',
  '已保存到草稿',
  '复制成功',
  '新版本可用，刷新即可更新',
  '相册权限已开启',
];

const toast = ToastManager.getInstance();

export default function SingletonDemo() {
  const [records, setRecords] = useState<ToastRecord[]>([]);
  const latest = records[records.length - 1];

  const fire = () => {
    // 每次点击都会执行 getInstance()——但拿到的永远是同一个实例
    setRecords((prev) => [...prev, toast.show(MESSAGES[prev.length % MESSAGES.length])]);
  };

  return (
    <div>
      <div className={styles.stage}>
        <div className={styles.pageMock} aria-hidden="true">
          <span className={styles.mockBar} />
          <span className={styles.mockLine} />
          <span className={styles.mockLineShort} />
        </div>
        {latest ? (
          <div className={styles.toast} key={latest.call} role="status">
            <span className={styles.toastMsg}>{latest.message}</span>
            <span className={styles.toastId}>实例 #{latest.instanceId}</span>
          </div>
        ) : (
          <div className={styles.toastPlaceholder}>点下面的按钮，Toast 会从这里弹出</div>
        )}
      </div>

      <div className={shared.controls}>
        <button type="button" className="btn" onClick={fire}>
          调用 getInstance() 并弹一条 Toast
        </button>
        <span className={shared.label}>
          已调用 <strong>{records.length}</strong> 次
        </span>
      </div>

      <ol className={shared.log} aria-label="调用记录" aria-live="polite">
        {records.map((r) => (
          <li key={r.call} className={shared.logRow}>
            <span className={shared.logTag}>第 {r.call} 次</span>
            <span>
              getInstance() → 实例 #{r.instanceId}「{r.message}」
            </span>
          </li>
        ))}
      </ol>
      <p className={styles.note}>
        无论点多少次，拿到的都是实例 #1——页面上同时只会有这一个 Toast 管理器。
      </p>
    </div>
  );
}
