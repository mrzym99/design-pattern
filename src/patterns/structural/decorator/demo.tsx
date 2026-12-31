import { useState } from 'react';
import { DRINK_BASES, TOPPINGS, orderDrink, stackExpression } from './core';
import type { DrinkBaseId, ToppingId } from './core';
import shared from '../../../styles/demo.module.css';
import styles from './demo.module.css';

export default function DecoratorDemo() {
  const [baseId, setBaseId] = useState<DrinkBaseId>('latte');
  const [toppings, setToppings] = useState<ToppingId[]>([]);

  // 调用方永远只调用 Drink 接口的两个方法，不管里面套了几层
  const drink = orderDrink(baseId, toppings);
  const expr = stackExpression(baseId, toppings);
  const layers = toppings.length;

  const toggle = (id: ToppingId) => {
    setToppings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div>
      <div className={shared.controls}>
        <span className={shared.label}>基础饮品：</span>
        <div className={shared.seg} role="tablist" aria-label="选择基础饮品">
          {DRINK_BASES.map((base) => (
            <button
              key={base.id}
              type="button"
              role="tab"
              aria-selected={base.id === baseId}
              className={`${shared.segBtn} ${base.id === baseId ? shared.segBtnActive : ''}`}
              onClick={() => setBaseId(base.id)}
            >
              {base.label} ¥{base.price}
            </button>
          ))}
        </div>
      </div>

      <div className={shared.controls}>
        <span className={shared.label}>套上装饰器（可多选）：</span>
        {TOPPINGS.map((t) => {
          const on = toppings.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              className={`${shared.chip} ${on ? shared.chipActive : ''}`}
              onClick={() => toggle(t.id)}
            >
              {on ? '✓ ' : '+ '}
              {t.label} +¥{t.price}
            </button>
          );
        })}
      </div>

      <div className={styles.receipt} aria-live="polite">
        <div className={styles.receiptHead}>
          <div>
            <p className={styles.receiptLabel}>
              最终饮品 · 仍然只是一个 Drink · 外面套了 {layers} 层
            </p>
            <p className={styles.drinkName}>{drink.describe()}</p>
          </div>
          <p className={styles.price}>¥{drink.cost()}</p>
        </div>

        <p className={styles.stackLabel}>套娃结构：每加一种配料，就在外面多包一层装饰器</p>
        <pre className={shared.monoBox}>{expr}</pre>
      </div>

      <p className={styles.note}>
        不管套了几层，调用方都只调用同一套 <code>describe()</code> / <code>cost()</code>；
        每套一层，描述变长一点、价格多加一点，底下的饮品什么都没改。
      </p>
    </div>
  );
}
