/** 责任链核心逻辑（与 UI 无关，可单测） */

export interface ApiRequest {
  path: string;
  loggedIn: boolean;
  hasCache: boolean;
}

export interface TraceStep {
  handler: string;
  action: string;
  /** true = 放行给下一个；false = 在此处理并结束 */
  passed: boolean;
}

export interface ApiResponse {
  status: number;
  body: string;
  /** 最终由谁给出了结果 */
  handledBy: string;
  /** 请求沿途经过的每一步 */
  trace: TraceStep[];
}

/** 处理器基类：自己处理不了就交给下一个 */
export abstract class RequestHandler {
  protected next: RequestHandler | null = null;

  abstract readonly name: string;

  /** 接上下一个处理器；返回它，方便 a.setNext(b).setNext(c) 串成链 */
  setNext(handler: RequestHandler): RequestHandler {
    this.next = handler;
    return handler;
  }

  abstract handle(request: ApiRequest, trace: TraceStep[]): ApiResponse;

  /** 子类决定放行时调用：交给下一个；链到头了就给 404 */
  protected forward(request: ApiRequest, trace: TraceStep[]): ApiResponse {
    if (this.next !== null) return this.next.handle(request, trace);
    trace.push({ handler: this.name, action: '链到头了，后面没人处理', passed: false });
    return {
      status: 404,
      body: '没有处理器能处理这个请求',
      handledBy: this.name,
      trace,
    };
  }
}

export class AuthHandler extends RequestHandler {
  readonly name = '鉴权处理器';

  handle(request: ApiRequest, trace: TraceStep[]): ApiResponse {
    if (!request.loggedIn) {
      trace.push({ handler: this.name, action: '未登录 → 直接返回 401', passed: false });
      return { status: 401, body: '请先登录', handledBy: this.name, trace };
    }
    trace.push({ handler: this.name, action: '已登录 → 放行给下一个', passed: true });
    return this.forward(request, trace);
  }
}

export class CacheHandler extends RequestHandler {
  readonly name = '缓存处理器';

  handle(request: ApiRequest, trace: TraceStep[]): ApiResponse {
    if (request.hasCache) {
      trace.push({ handler: this.name, action: '命中缓存 → 直接返回 200', passed: false });
      return {
        status: 200,
        body: '命中缓存：直接返回旧数据',
        handledBy: this.name,
        trace,
      };
    }
    trace.push({ handler: this.name, action: '未命中缓存 → 放行给下一个', passed: true });
    return this.forward(request, trace);
  }
}

export class BusinessHandler extends RequestHandler {
  readonly name = '业务处理器';

  handle(request: ApiRequest, trace: TraceStep[]): ApiResponse {
    trace.push({ handler: this.name, action: '真正查询数据 → 返回 200', passed: false });
    return {
      status: 200,
      body: `从数据库查到 ${request.path} 的最新数据`,
      handledBy: this.name,
      trace,
    };
  }
}

/** 演示里画链用的顺序：鉴权 → 缓存 → 业务 */
export const CHAIN_NAMES = ['鉴权处理器', '缓存处理器', '业务处理器'] as const;

/** 组装标准链：鉴权 → 缓存 → 业务 */
export function buildApiChain(): RequestHandler {
  const auth = new AuthHandler();
  const cache = new CacheHandler();
  const business = new BusinessHandler();
  auth.setNext(cache).setNext(business);
  return auth;
}

/** 调用方：只把请求交给链头 */
export function sendRequest(chain: RequestHandler, request: ApiRequest): ApiResponse {
  return chain.handle(request, []);
}
