import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `interface Product {          // 产品接口：调用方只认它
  use(): string;
}

class ConcreteProductA implements Product {
  use(): string { return '产品 A'; }
}

class ConcreteProductB implements Product {
  use(): string { return '产品 B'; }
}

abstract class Creator {     // 工厂：把「创建哪个产品」交给子类
  protected abstract createProduct(): Product;

  operate(): string {
    const product = this.createProduct(); // 这里不知道具体类是谁
    return product.use();
  }
}

class CreatorA extends Creator {
  protected createProduct(): Product { return new ConcreteProductA(); }
}

class CreatorB extends Creator {
  protected createProduct(): Product { return new ConcreteProductB(); }
}

// 调用方只依赖 Creator / Product：换工厂 = 换一个子类
new CreatorA().operate(); // '产品 A'
new CreatorB().operate(); // '产品 B'`,

  frontend: `// storage.ts —— 同一个 KVStorage 接口，由工厂决定用哪个实现
interface KVStorage {
  get(key: string): string | null;
  set(key: string, value: string): void;
}

class BrowserStorage implements KVStorage {
  constructor(private readonly backing: Storage) {}
  get(key: string): string | null { return this.backing.getItem(key); }
  set(key: string, value: string): void { this.backing.setItem(key, value); }
}

class MemoryStorage implements KVStorage {
  private map = new Map<string, string>();
  get(key: string): string | null { return this.map.get(key) ?? null; }
  set(key: string, value: string): void { this.map.set(key, value); }
}

function createStorage(kind: 'local' | 'session' | 'memory'): KVStorage {
  switch (kind) {
    case 'local': return new BrowserStorage(localStorage);
    case 'session': return new BrowserStorage(sessionStorage);
    case 'memory': return new MemoryStorage();
  }
}

// 页面代码只认 KVStorage，不关心背后是哪种存储
const storage = createStorage(import.meta.env.SSR ? 'memory' : 'local');
storage.set('theme', 'dark');`,
};
