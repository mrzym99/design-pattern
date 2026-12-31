import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `abstract class Handler {              // 处理器基类：持有下一个
  private next: Handler | null = null;

  setNext(handler: Handler): Handler {
    this.next = handler;
    return handler;                      // 方便链式串接
  }

  abstract handle(level: number): string;

  protected pass(level: number): string {
    return this.next ? this.next.handle(level) : '无人能处理';
  }
}

class TeamLead extends Handler {        // 组长：≤ 500
  handle(level: number): string {
    return level <= 500 ? '组长批准' : this.pass(level);
  }
}

class Manager extends Handler {         // 经理：≤ 5000
  handle(level: number): string {
    return level <= 5000 ? '经理批准' : this.pass(level);
  }
}

class Director extends Handler {        // 总监：都能批
  handle(level: number): string {
    return '总监批准';
  }
}

// 串成一条链：请求只交给链头，不必知道最后是谁批的
const chain = new TeamLead().setNext(new Manager()).setNext(new Director());
chain.handle(300);    // '组长批准'
chain.handle(3000);   // '经理批准'
chain.handle(80000);  // '总监批准'`,

  frontend: `// middleware.ts —— Koa 风格中间件链：处理并拦截，或调用 next() 放行
interface Request { path: string; token?: string }
interface Response { status: number; body: string }

type Middleware = (req: Request, next: () => Response) => Response;

const auth: Middleware = (req, next) => {
  if (!req.token) return { status: 401, body: '请先登录' };
  return next();
};

const cacheStore = new Map<string, string>();
const cache: Middleware = (req, next) => {
  const hit = cacheStore.get(req.path);
  if (hit !== undefined) return { status: 200, body: hit };
  return next();
};

const handler: Middleware = (req) => ({
  status: 200,
  body: \`数据：\${req.path}\`,
});

function compose(chain: Middleware[]) {
  return (req: Request): Response => {
    const dispatch = (i: number): Response =>
      i === chain.length
        ? { status: 404, body: '没有处理器' }
        : chain[i](req, () => dispatch(i + 1));
    return dispatch(0);
  };
}

const handle = compose([auth, cache, handler]);
handle({ path: '/orders' });               // 401：被 auth 拦截
handle({ path: '/orders', token: 'abc' }); // 200：一路走到 handler`,
};
