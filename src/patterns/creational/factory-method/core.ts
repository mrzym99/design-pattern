/** 工厂方法核心逻辑（与 UI 无关，可单测） */

/** 产品接口：调用方只认识它 */
export interface Dialog {
  /** 具体产品类名（演示日志用） */
  readonly product: string;
  /** 产品自带的通用渲染描述：调用方按字段渲染，不需要认识具体类 */
  readonly appearance: 'web' | 'terminal';
  readonly title: string;
  readonly message: string;
  readonly confirmLabel: string;
  readonly cancelLabel: string;
}

/** 工厂接口：决定实例化哪个具体产品 */
export interface DialogFactory {
  readonly id: 'web' | 'terminal';
  readonly label: string;
  createDialog(title: string, message: string): Dialog;
}

class WebDialog implements Dialog {
  readonly product = 'WebDialog';
  readonly appearance = 'web' as const;
  readonly confirmLabel = '确定';
  readonly cancelLabel = '取消';

  constructor(
    readonly title: string,
    readonly message: string,
  ) {}
}

class TerminalDialog implements Dialog {
  readonly product = 'TerminalDialog';
  readonly appearance = 'terminal' as const;
  readonly confirmLabel = '[ 确定 ]';
  readonly cancelLabel = '';

  constructor(
    readonly title: string,
    readonly message: string,
  ) {}
}

class WebDialogFactory implements DialogFactory {
  readonly id = 'web' as const;
  readonly label = '网页工厂';

  createDialog(title: string, message: string): Dialog {
    return new WebDialog(title, message);
  }
}

class TerminalDialogFactory implements DialogFactory {
  readonly id = 'terminal' as const;
  readonly label = '终端工厂';

  createDialog(title: string, message: string): Dialog {
    return new TerminalDialog(title, message);
  }
}

export const DIALOG_FACTORIES: readonly DialogFactory[] = [
  new WebDialogFactory(),
  new TerminalDialogFactory(),
];

/**
 * 调用方：只依赖 DialogFactory 接口和 Dialog 产品接口。
 * 换工厂、新增工厂，这个函数一行都不用改。
 */
export function openDialog(
  factory: DialogFactory,
  title: string,
  message: string,
): Dialog {
  return factory.createDialog(title, message);
}
