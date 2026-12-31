import { useState } from 'react';
import { DIALOG_FACTORIES, openDialog } from './core';
import type { Dialog } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

const MESSAGES = [
  { title: '删除这条记录？', message: '删除后无法恢复，请确认。' },
  { title: '保存草稿', message: '草稿已保存到本地，下次打开可继续编辑。' },
  { title: '开通会员', message: '首月 ¥9，随时可以取消。' },
];

/** 调用方唯一认识的渲染方式：只读 Dialog 接口上的字段 */
function DialogPreview({ dialog }: { dialog: Dialog }) {
  if (dialog.appearance === 'terminal') {
    return (
      <div className={styles.termDialog} role="group" aria-label={`${dialog.product} 渲染结果`}>
        <p className={styles.termBar}>┌─ {dialog.product} ─</p>
        <p className={styles.termTitle}>{dialog.title}</p>
        <p className={styles.termMsg}>{dialog.message}</p>
        <p className={styles.termAction}>{dialog.confirmLabel}</p>
      </div>
    );
  }
  return (
    <div className={styles.webDialog} role="group" aria-label={`${dialog.product} 渲染结果`}>
      <p className={styles.webTitle}>{dialog.title}</p>
      <p className={styles.webMsg}>{dialog.message}</p>
      <div className={styles.webActions}>
        <span className={styles.webCancel}>{dialog.cancelLabel}</span>
        <span className={styles.webConfirm}>{dialog.confirmLabel}</span>
      </div>
    </div>
  );
}

export default function FactoryMethodDemo() {
  const [factoryId, setFactoryId] = useState(DIALOG_FACTORIES[0].id);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [step, setStep] = useState(0);

  const factory = DIALOG_FACTORIES.find((f) => f.id === factoryId) ?? DIALOG_FACTORIES[0];

  const open = () => {
    const next = MESSAGES[step % MESSAGES.length];
    // 调用方永远只有这一行：换工厂、加工厂都不用改
    const created = openDialog(factory, next.title, next.message);
    setDialog(created);
    setStep((s) => s + 1);
    setLogs((prev) => [
      ...prev,
      `openDialog(factory) → ${factory.label}.createDialog() 返回 new ${created.product}()`,
    ]);
  };

  return (
    <div>
      <div className={shared.controls}>
        <span className={shared.label}>工厂：</span>
        <div className={shared.seg} role="tablist" aria-label="切换工厂">
          {DIALOG_FACTORIES.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={f.id === factoryId}
              className={`${shared.segBtn} ${f.id === factoryId ? shared.segBtnActive : ''}`}
              onClick={() => setFactoryId(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button type="button" className="btn" onClick={open}>
          调用 openDialog() 弹一个
        </button>
      </div>

      <p className={shared.panelLabel}>页面舞台 · 调用方只认 Dialog 接口</p>
      <div className={styles.stage}>
        {dialog ? (
          <DialogPreview key={logs.length} dialog={dialog} />
        ) : (
          <p className={styles.placeholder}>点上面的按钮，工厂会造出一个对话框</p>
        )}
      </div>

      <p className={styles.callLine}>
        <code>const dialog = openDialog(factory, title, message)</code>
        <span>factory = {factory.label}</span>
      </p>

      <ol className={shared.log} aria-label="调用记录" aria-live="polite">
        {logs.map((line, i) => (
          <li key={i} className={shared.logRow}>
            <span className={shared.logTag}>第 {i + 1} 次</span>
            <span>{line}</span>
          </li>
        ))}
      </ol>

      <p className={styles.note}>
        切换工厂，调用方 <code>openDialog(factory)</code> 一行不改；新增一种风格 =
        新增一个产品类 + 一个工厂类，调用方依然一行不改。
      </p>
    </div>
  );
}
