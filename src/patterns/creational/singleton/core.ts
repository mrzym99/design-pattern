/** 单例模式核心逻辑（与 UI 无关，可单测） */

export interface ToastRecord {
  /** 这是管理器收到的第几次 show */
  call: number;
  /** 弹出这条 Toast 的实例编号——单例下永远是 1 */
  instanceId: number;
  message: string;
}

let instanceCounter = 0;

export class ToastManager {
  private static instance: ToastManager | null = null;
  private calls = 0;
  readonly id: number;

  /** 私有构造：外部没法 new，只能走 getInstance() */
  private constructor() {
    instanceCounter += 1;
    this.id = instanceCounter;
  }

  static getInstance(): ToastManager {
    if (ToastManager.instance === null) {
      ToastManager.instance = new ToastManager();
    }
    return ToastManager.instance;
  }

  show(message: string): ToastRecord {
    this.calls += 1;
    return { call: this.calls, instanceId: this.id, message };
  }
}
