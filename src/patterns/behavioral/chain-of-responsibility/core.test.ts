import { describe, expect, it } from 'vitest';
import { AuthHandler, CacheHandler, buildApiChain, sendRequest } from './core';

describe('请求责任链：鉴权 → 缓存 → 业务', () => {
  it('未登录：在第一节就被鉴权拦下，后面的处理器根本不会被调用', () => {
    const res = sendRequest(buildApiChain(), {
      path: '/orders',
      loggedIn: false,
      hasCache: true,
    });
    expect(res.status).toBe(401);
    expect(res.handledBy).toBe('鉴权处理器');
    expect(res.trace).toHaveLength(1);
    expect(res.trace[0]).toMatchObject({ handler: '鉴权处理器', passed: false });
  });

  it('已登录且有缓存：鉴权放行，缓存在第二节直接返回', () => {
    const res = sendRequest(buildApiChain(), {
      path: '/orders',
      loggedIn: true,
      hasCache: true,
    });
    expect(res.status).toBe(200);
    expect(res.handledBy).toBe('缓存处理器');
    expect(res.body).toContain('命中缓存');
    expect(res.trace.map((s) => s.handler)).toEqual(['鉴权处理器', '缓存处理器']);
    expect(res.trace.map((s) => s.passed)).toEqual([true, false]);
  });

  it('已登录且无缓存：一路走到链尾的业务处理器', () => {
    const res = sendRequest(buildApiChain(), {
      path: '/orders',
      loggedIn: true,
      hasCache: false,
    });
    expect(res.status).toBe(200);
    expect(res.handledBy).toBe('业务处理器');
    expect(res.body).toContain('/orders');
    expect(res.trace.map((s) => s.handler)).toEqual([
      '鉴权处理器',
      '缓存处理器',
      '业务处理器',
    ]);
    expect(res.trace.map((s) => s.passed)).toEqual([true, true, false]);
  });

  it('链上可以增删节点：去掉业务处理器后，没人接手就返回 404', () => {
    const auth = new AuthHandler();
    const cache = new CacheHandler();
    auth.setNext(cache); // 故意不接业务处理器

    const res = sendRequest(auth, { path: '/orders', loggedIn: true, hasCache: false });
    expect(res.status).toBe(404);
    expect(res.handledBy).toBe('缓存处理器');
  });
});
