/** 装饰器模式核心逻辑（与 UI 无关，可单测） */

/** 组件接口：被装饰的基础饮品和所有装饰器都实现它 */
export interface Drink {
  describe(): string;
  cost(): number;
}

export interface BaseOption {
  id: 'americano' | 'latte';
  label: string;
  className: string;
  price: number;
}

export const DRINK_BASES: readonly BaseOption[] = [
  { id: 'americano', label: '美式', className: 'Americano', price: 18 },
  { id: 'latte', label: '拿铁', className: 'Latte', price: 24 },
];

export interface ToppingOption {
  id: 'oat-milk' | 'syrup' | 'cream';
  label: string;
  className: string;
  price: number;
}

const OAT_MILK: ToppingOption = { id: 'oat-milk', label: '燕麦奶', className: 'OatMilk', price: 4 };
const SYRUP: ToppingOption = { id: 'syrup', label: '香草糖浆', className: 'Syrup', price: 3 };
const CREAM: ToppingOption = { id: 'cream', label: '奶油', className: 'Cream', price: 5 };

/** 配料顺序固定：套娃时按这个顺序从里往外包 */
export const TOPPINGS: readonly ToppingOption[] = [OAT_MILK, SYRUP, CREAM];

export type DrinkBaseId = BaseOption['id'];
export type ToppingId = ToppingOption['id'];

/** 基础饮品（具体组件） */
class BaseDrink implements Drink {
  constructor(private readonly base: BaseOption) {}

  describe(): string {
    return this.base.label;
  }

  cost(): number {
    return this.base.price;
  }
}

/** 装饰器基类：实现同一个 Drink 接口，并持有一个被装饰的 Drink */
abstract class ToppingDecorator implements Drink {
  protected abstract readonly topping: ToppingOption;

  constructor(protected readonly inner: Drink) {}

  describe(): string {
    return `${this.inner.describe()} + ${this.topping.label}`;
  }

  cost(): number {
    return this.inner.cost() + this.topping.price;
  }
}

class OatMilk extends ToppingDecorator {
  protected readonly topping = OAT_MILK;
}

class Syrup extends ToppingDecorator {
  protected readonly topping = SYRUP;
}

class Cream extends ToppingDecorator {
  protected readonly topping = CREAM;
}

function makeTopping(id: ToppingId, inner: Drink): Drink {
  switch (id) {
    case 'oat-milk':
      return new OatMilk(inner);
    case 'syrup':
      return new Syrup(inner);
    case 'cream':
      return new Cream(inner);
  }
}

function findBase(baseId: DrinkBaseId): BaseOption {
  return DRINK_BASES.find((b) => b.id === baseId) ?? DRINK_BASES[0];
}

/**
 * 点单：先做基础饮品，再按固定顺序把选中的配料一层层套上去。
 * 调用方只拿到一个 Drink——它不知道里面套了几层。
 */
export function orderDrink(baseId: DrinkBaseId, toppingIds: readonly ToppingId[]): Drink {
  let drink: Drink = new BaseDrink(findBase(baseId));
  for (const topping of TOPPINGS) {
    if (toppingIds.includes(topping.id)) {
      drink = makeTopping(topping.id, drink);
    }
  }
  return drink;
}

/** 套娃表达式，例如 new Cream(new Syrup(new OatMilk(new Latte()))) */
export function stackExpression(
  baseId: DrinkBaseId,
  toppingIds: readonly ToppingId[],
): string {
  let expr = `new ${findBase(baseId).className}()`;
  for (const topping of TOPPINGS) {
    if (toppingIds.includes(topping.id)) {
      expr = `new ${topping.className}(${expr})`;
    }
  }
  return expr;
}
