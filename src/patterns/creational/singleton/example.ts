import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `class ToastManager {
  private static instance: ToastManager | null = null;
  private calls = 0;

  private constructor() {} // 私有构造：外部 new 不了

  static getInstance(): ToastManager {
    if (ToastManager.instance === null) {
      ToastManager.instance = new ToastManager();
    }
    return ToastManager.instance;
  }

  show(message: string): void {
    this.calls += 1;
    console.log(\`[\${this.calls}] \${message}\`);
  }
}

const a = ToastManager.getInstance();
const b = ToastManager.getInstance();
console.log(a === b); // true —— 永远是同一个`,

  frontend: `// toast.ts —— 模块级单例：前端最常用的写法
class ToastHost {
  private host: HTMLElement | null = null;

  private ensureHost(): HTMLElement {
    if (this.host === null) {
      this.host = document.createElement('div');
      this.host.className = 'toast-root';
      document.body.appendChild(this.host);
    }
    return this.host;
  }

  show(message: string, duration = 2400): void {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    this.ensureHost().appendChild(el);
    setTimeout(() => el.remove(), duration);
  }
}

// ES Module 保证：全站 import 到的都是这一个 toast
export const toast = new ToastHost();

// 任何组件里：
// import { toast } from './toast';
// toast.show('已保存');`,
};
