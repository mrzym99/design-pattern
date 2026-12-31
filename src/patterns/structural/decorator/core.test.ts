import { describe, expect, it } from 'vitest';
import { orderDrink, stackExpression } from './core';

describe('饮品装饰器', () => {
  it('不配料时就是基础饮品本身', () => {
    const drink = orderDrink('americano', []);
    expect(drink.describe()).toBe('美式');
    expect(drink.cost()).toBe(18);
  });

  it('每套一层装饰器，描述变长、价格累加', () => {
    const drink = orderDrink('latte', ['oat-milk', 'syrup']);
    expect(drink.describe()).toBe('拿铁 + 燕麦奶 + 香草糖浆');
    expect(drink.cost()).toBe(24 + 4 + 3);
  });

  it('配料按固定顺序嵌套，全加也不乱', () => {
    const drink = orderDrink('americano', ['cream', 'syrup', 'oat-milk']);
    expect(drink.describe()).toBe('美式 + 燕麦奶 + 香草糖浆 + 奶油');
    expect(drink.cost()).toBe(18 + 4 + 3 + 5);
    expect(stackExpression('americano', ['cream', 'syrup', 'oat-milk'])).toBe(
      'new Cream(new Syrup(new OatMilk(new Americano())))',
    );
  });

  it('装饰后的对象和被装饰的基础对象满足同一个接口，互不影响', () => {
    const plain = orderDrink('latte', []);
    const withMilk = orderDrink('latte', ['oat-milk']);
    expect(plain.cost()).toBe(24);
    expect(withMilk.cost()).toBe(28);
    expect(withMilk.describe()).toBe('拿铁 + 燕麦奶');
  });
});
