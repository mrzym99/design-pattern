import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `interface Observer {                 // 观察者接口
  update(stock: number): void;
}

class StockNotifier {                   // 主题：维护订阅列表
  private observers = new Set<Observer>();
  private stock = 0;

  subscribe(observer: Observer): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: Observer): void {
    this.observers.delete(observer);
  }

  restock(amount: number): void {
    this.stock += amount;
    for (const observer of this.observers) {
      observer.update(this.stock);      // 状态变了，逐个通知
    }
  }
}

class EmailAlert implements Observer {
  update(stock: number): void {
    console.log(\`发邮件：有货了，库存 \${stock} 件\`);
  }
}

const notifier = new StockNotifier();
const emailAlert = new EmailAlert();
notifier.subscribe(emailAlert);
notifier.restock(3);   // 邮件观察者收到通知
notifier.unsubscribe(emailAlert);
notifier.restock(1);   // 不再通知`,

  frontend: `// emitter.ts —— 极简事件总线（前端最常用的观察者变体）
type Listener = (payload: unknown) => void;

export class Emitter {
  private map = new Map<string, Set<Listener>>();

  /** 订阅：返回一个取消订阅函数，调用它即可退订 */
  on(event: string, fn: Listener): () => void {
    const set = this.map.get(event) ?? new Set<Listener>();
    this.map.set(event, set);
    set.add(fn);
    return () => set.delete(fn);
  }

  /** 发布：通知该事件的所有订阅者 */
  emit(event: string, payload: unknown): void {
    for (const fn of [...(this.map.get(event) ?? [])]) fn(payload);
  }
}

// 用法：
// const bus = new Emitter();
// const off = bus.on('cart:add', (item) => console.log('加入购物车', item));
// bus.emit('cart:add', { id: 1 });
// off(); // 退订
//
// 浏览器自带的 element.addEventListener('click', fn) 也是同一回事`,
};
