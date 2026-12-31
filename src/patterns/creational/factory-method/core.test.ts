import { describe, expect, it } from 'vitest';
import { DIALOG_FACTORIES, openDialog } from './core';
import type { Dialog, DialogFactory } from './core';

describe('DialogFactory 工厂方法', () => {
  it('不同工厂产出不同的具体产品，但都满足 Dialog 接口', () => {
    const [web, terminal] = DIALOG_FACTORIES;
    const a = openDialog(web, '标题', '内容');
    const b = openDialog(terminal, '标题', '内容');

    expect(a.product).toBe('WebDialog');
    expect(b.product).toBe('TerminalDialog');
    expect(a.appearance).toBe('web');
    expect(b.appearance).toBe('terminal');
    expect(a.title).toBe('标题');
    expect(a.message).toBe('内容');
    expect(b.message).toBe('内容');
  });

  it('调用方 openDialog 在切换工厂时不需要任何改动', () => {
    for (const factory of DIALOG_FACTORIES) {
      const dialog = openDialog(factory, '确认', '真的要继续吗？');
      expect(dialog.product).toBe(factory.id === 'web' ? 'WebDialog' : 'TerminalDialog');
    }
  });

  it('新增一种工厂不用改调用方（对扩展开放）', () => {
    const custom: Dialog = {
      product: 'CustomDialog',
      appearance: 'web',
      title: '自定义',
      message: '我是新工厂造出来的',
      confirmLabel: '好',
      cancelLabel: '算了',
    };
    const customFactory: DialogFactory = {
      id: 'web',
      label: '自定义工厂',
      createDialog: () => custom,
    };

    expect(openDialog(customFactory, '会被工厂忽略', '同样')).toBe(custom);
  });
});
