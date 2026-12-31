/** 观察者模式核心逻辑（与 UI 无关，可单测） */

export interface StockUpdate {
  product: string;
  /** 本次补货后的总库存 */
  stock: number;
}

/** 观察者接口：所有订阅者都实现它 */
export interface StockObserver {
  readonly id: string;
  readonly label: string;
  /**
   * 收到通知时被调用。
   * 真实代码里这里通常是发邮件、推消息等副作用；
   * 为了演示和单测，这里返回一句日志文案。
   */
  update(update: StockUpdate): string;
}

export interface Notification {
  observerId: string;
  label: string;
  message: string;
}

export interface RestockResult {
  stock: number;
  notifications: Notification[];
}

/** 主题（被观察者）：维护订阅列表，状态变化时逐个通知 */
export class StockNotifier {
  private readonly observers = new Set<StockObserver>();
  private stock = 0;

  constructor(readonly product: string) {}

  /** 订阅：同一个观察者重复订阅只算一次 */
  subscribe(observer: StockObserver): void {
    this.observers.add(observer);
  }

  /** 取消订阅 */
  unsubscribe(id: string): void {
    for (const observer of [...this.observers]) {
      if (observer.id === id) this.observers.delete(observer);
    }
  }

  /** 当前订阅者 id（按订阅顺序） */
  get subscriberIds(): string[] {
    return [...this.observers].map((observer) => observer.id);
  }

  get stockCount(): number {
    return this.stock;
  }

  /** 补货：更新库存，然后遍历当前订阅者逐个推送 */
  restock(amount: number): RestockResult {
    this.stock += amount;
    const update: StockUpdate = { product: this.product, stock: this.stock };
    const notifications: Notification[] = [];
    for (const observer of [...this.observers]) {
      notifications.push({
        observerId: observer.id,
        label: observer.label,
        message: observer.update(update),
      });
    }
    return { stock: this.stock, notifications };
  }
}

/** 三个具体观察者：各自决定收到通知后做什么 */
export const STOCK_OBSERVERS: readonly StockObserver[] = [
  {
    id: 'email',
    label: '邮件订阅',
    update: (u) => `发邮件：${u.product} 补货了，现有 ${u.stock} 件`,
  },
  {
    id: 'sms',
    label: '短信订阅',
    update: (u) => `发短信：${u.product} 到货（剩 ${u.stock} 件）`,
  },
  {
    id: 'push',
    label: 'App 推送',
    update: (u) => `App 推送：你关注的「${u.product}」有货了`,
  },
];
