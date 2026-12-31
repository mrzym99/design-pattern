import { describe, expect, it } from 'vitest';
import { STOCK_OBSERVERS, StockNotifier } from './core';

const [email, sms, push] = STOCK_OBSERVERS;

describe('StockNotifier 观察者', () => {
  it('补货时只通知当前订阅者', () => {
    const notifier = new StockNotifier('限定球鞋');
    notifier.subscribe(email);
    notifier.subscribe(push);

    const result = notifier.restock(3);
    expect(result.stock).toBe(3);
    expect(result.notifications.map((n) => n.observerId)).toEqual(['email', 'push']);
    expect(result.notifications[0].message).toContain('现有 3 件');
  });

  it('退订之后不再收到通知', () => {
    const notifier = new StockNotifier('限定球鞋');
    notifier.subscribe(email);
    notifier.subscribe(sms);
    notifier.unsubscribe('sms');

    const result = notifier.restock(2);
    expect(notifier.subscriberIds).toEqual(['email']);
    expect(result.notifications.map((n) => n.observerId)).toEqual(['email']);
  });

  it('没有订阅者时，库存照常变化但无人收到通知', () => {
    const notifier = new StockNotifier('限定球鞋');
    const result = notifier.restock(5);
    expect(result.stock).toBe(5);
    expect(notifier.stockCount).toBe(5);
    expect(result.notifications).toEqual([]);
  });

  it('重复订阅同一个观察者只通知一次', () => {
    const notifier = new StockNotifier('限定球鞋');
    notifier.subscribe(email);
    notifier.subscribe(email);

    expect(notifier.subscriberIds).toEqual(['email']);
    expect(notifier.restock(1).notifications).toHaveLength(1);
  });
});
