import { Fragment, useState } from 'react';
import { CHAIN_NAMES, buildApiChain, sendRequest } from './core';
import type { ApiResponse } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

type NodeState = 'idle' | 'passed' | 'handled' | 'skipped';

const STATE_LABEL: Record<NodeState, string> = {
  idle: '待命',
  passed: '放行 → 下一个',
  handled: '在此处理',
  skipped: '未到达',
};

export default function ChainDemo() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [hasCache, setHasCache] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [calls, setCalls] = useState(0);

  const send = () => {
    const response = sendRequest(buildApiChain(), {
      path: '/orders',
      loggedIn,
      hasCache,
    });
    setResult(response);
    setCalls((c) => c + 1);
  };

  const stepOf = (name: string) => result?.trace.find((s) => s.handler === name);

  const stateOf = (name: string): NodeState => {
    if (!result) return 'idle';
    const step = stepOf(name);
    if (!step) return 'skipped';
    return step.passed ? 'passed' : 'handled';
  };

  return (
    <div>
      <div className={styles.chain} aria-label="处理器链路">
        {CHAIN_NAMES.map((name, i) => {
          const state = stateOf(name);
          const step = stepOf(name);
          const lit = state === 'passed' || state === 'handled';
          return (
            <Fragment key={name}>
              {i > 0 ? (
                <span
                  className={`${styles.link} ${state === 'handled' || state === 'passed' ? styles.linkLit : ''}`}
                  aria-hidden="true"
                >
                  →
                </span>
              ) : null}
              <div className={`${styles.node} ${styles[state]}`}>
                <span className={styles.nodeStep}>STEP {i + 1}</span>
                <span className={styles.nodeName}>{name}</span>
                <span className={styles.nodeState}>{STATE_LABEL[state]}</span>
                {lit && step ? <span className={styles.nodeAction}>{step.action}</span> : null}
              </div>
            </Fragment>
          );
        })}
      </div>

      <div className={styles.result} aria-live="polite">
        {result ? (
          <>
            <span
              className={`${styles.status} ${result.status === 200 ? styles.statusOk : styles.statusBad}`}
            >
              HTTP {result.status}
            </span>
            <p className={styles.resultBody}>{result.body}</p>
            <p className={styles.resultBy}>由「{result.handledBy}」给出结果</p>
          </>
        ) : (
          <p className={styles.resultIdle}>
            还没发请求：点「发送请求」，看它沿着链走到哪一节被拦下、或由谁处理。
          </p>
        )}
      </div>

      <div className={shared.controls}>
        <button
          type="button"
          aria-pressed={loggedIn}
          className={`${shared.chip} ${loggedIn ? shared.chipActive : ''}`}
          onClick={() => setLoggedIn((v) => !v)}
        >
          {loggedIn ? '✓ ' : ''}已登录
        </button>
        <button
          type="button"
          aria-pressed={hasCache}
          className={`${shared.chip} ${hasCache ? shared.chipActive : ''}`}
          onClick={() => setHasCache((v) => !v)}
        >
          {hasCache ? '✓ ' : ''}有缓存
        </button>
        <button type="button" className="btn" onClick={send}>
          发送请求 GET /orders
        </button>
        {calls > 0 ? <span className={shared.label}>已发送 {calls} 次</span> : null}
      </div>

      <p className={shared.panelLabel}>请求轨迹 trace</p>
      <ol className={shared.log} aria-label="请求轨迹" aria-live="polite">
        {result ? (
          result.trace.map((step, i) => (
            <li key={i} className={shared.logRow}>
              <span className={shared.logTag}>{i + 1}</span>
              <span>
                {step.handler}：{step.action}
              </span>
            </li>
          ))
        ) : (
          <li className={`${shared.logRow} ${styles.logEmpty}`}>
            发送请求后，这里会列出它走过的每一步
          </li>
        )}
      </ol>

      <p className={styles.note}>
        每个处理器只做两个决定：<strong>我处理</strong>，或<strong>交给 next</strong>。
        改「已登录 / 有缓存」再发一次，看看请求在哪一节停下。
      </p>
    </div>
  );
}
