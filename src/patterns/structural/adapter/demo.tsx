import { useState } from 'react';
import { USER_ADAPTERS } from './core';
import type { UserView } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

/** 调用方唯一的渲染逻辑：只认 UserView，切换数据源时一行都不改 */
function UserCard({ user }: { user: UserView }) {
  return (
    <div className={styles.userCard}>
      <span className={styles.avatar} aria-hidden="true">
        {user.name.slice(0, 1)}
      </span>
      <span className={styles.userMeta}>
        <strong className={styles.userName}>{user.name}</strong>
        <span className={styles.userTitle}>{user.title}</span>
      </span>
      <span className={styles.badge}>Level {user.level}</span>
    </div>
  );
}

export default function AdapterDemo() {
  const [activeId, setActiveId] = useState(USER_ADAPTERS[0].id);
  const adapter = USER_ADAPTERS.find((a) => a.id === activeId) ?? USER_ADAPTERS[0];
  const view = adapter.adapt(); // 调用方代码：永远只有这一行

  return (
    <div>
      <div className={shared.controls}>
        <span className={shared.label}>数据源：</span>
        <div className={shared.seg} role="tablist" aria-label="切换数据源">
          {USER_ADAPTERS.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={a.id === activeId}
              className={`${shared.segBtn} ${a.id === activeId ? shared.segBtnActive : ''}`}
              onClick={() => setActiveId(a.id)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.columns}>
        <div className={styles.colRaw}>
          <p className={shared.panelLabel}>① 数据源的原始返回</p>
          <pre className={shared.monoBox}>{adapter.raw}</pre>
        </div>
        <div className={styles.colView}>
          <p className={shared.panelLabel}>② 适配后，页面拿到的（永远一样）</p>
          <UserCard user={view} />
        </div>
      </div>

      <p className={styles.note}>
        切换了数据源，但调用方始终只执行 <code>adapter.adapt()</code> 这一行——
        三份长得完全不同的数据，被适配器翻译成了同一个 UserView。
      </p>
    </div>
  );
}
