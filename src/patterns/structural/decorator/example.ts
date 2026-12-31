import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `interface Drink {                    // 组件接口：装饰器也实现它
  describe(): string;
  cost(): number;
}

class Latte implements Drink {       // 被装饰的基础对象
  describe(): string { return '拿铁'; }
  cost(): number { return 24; }
}

abstract class Topping implements Drink {   // 装饰器基类：持有一个 Drink
  constructor(protected readonly inner: Drink) {}
  abstract describe(): string;
  abstract cost(): number;
}

class OatMilk extends Topping {
  describe(): string { return \`\${this.inner.describe()} + 燕麦奶\`; }
  cost(): number { return this.inner.cost() + 4; }
}

class Cream extends Topping {
  describe(): string { return \`\${this.inner.describe()} + 奶油\`; }
  cost(): number { return this.inner.cost() + 5; }
}

// 一层层套上去：同一份饮品可以任意组合配料
const drink = new Cream(new OatMilk(new Latte()));
drink.describe(); // '拿铁 + 燕麦奶 + 奶油'
drink.cost();     // 33`,

  frontend: `// api.ts —— 用装饰器函数给同一个 Api 签名层层加能力
type Api = (path: string) => Promise<unknown>;

const api: Api = (path) => fetch(path).then((res) => res.json());

const withLogging =
  (inner: Api): Api =>
  async (path) => {
    const start = performance.now();
    try {
      return await inner(path);
    } finally {
      console.log(path, Math.round(performance.now() - start), 'ms');
    }
  };

const withAuth =
  (inner: Api, getToken: () => string): Api =>
  (path) =>
    inner(\`\${path}\${path.includes('?') ? '&' : '?'}token=\${getToken()}\`);

const withFallback =
  (inner: Api, fallback: unknown): Api =>
  (path) =>
    inner(path).catch(() => fallback);

// 同一形状进、同一形状出：想叠几层就叠几层，调用方只把它当 Api 用
const client = withLogging(withFallback(withAuth(api, () => getToken()), []));

// 任何组件里：
// const list = await client('/api/orders');`,
};
