import type { CatalogEntry } from '../types';

/**
 * 全量目录：23 个 GoF 模式的登记表。
 * 新增模式 = 在 src/patterns/<category>/<id>/ 建目录（meta.ts / demo.tsx / example.ts），
 * 目录会自动收集进注册表；若 id 已在下面登记，首页卡片即变为「可点进详情」。
 */
export const CATALOG: CatalogEntry[] = [
  // 创建型 · 5
  { id: 'singleton', nameZh: '单例模式', nameEn: 'Singleton', category: 'creational' },
  { id: 'factory-method', nameZh: '工厂方法', nameEn: 'Factory Method', category: 'creational' },
  { id: 'abstract-factory', nameZh: '抽象工厂', nameEn: 'Abstract Factory', category: 'creational' },
  { id: 'builder', nameZh: '建造者模式', nameEn: 'Builder', category: 'creational' },
  { id: 'prototype', nameZh: '原型模式', nameEn: 'Prototype', category: 'creational' },

  // 结构型 · 7
  { id: 'adapter', nameZh: '适配器模式', nameEn: 'Adapter', category: 'structural' },
  { id: 'bridge', nameZh: '桥接模式', nameEn: 'Bridge', category: 'structural' },
  { id: 'composite', nameZh: '组合模式', nameEn: 'Composite', category: 'structural' },
  { id: 'decorator', nameZh: '装饰器模式', nameEn: 'Decorator', category: 'structural' },
  { id: 'facade', nameZh: '外观模式', nameEn: 'Facade', category: 'structural' },
  { id: 'flyweight', nameZh: '享元模式', nameEn: 'Flyweight', category: 'structural' },
  { id: 'proxy', nameZh: '代理模式', nameEn: 'Proxy', category: 'structural' },

  // 行为型 · 11
  { id: 'strategy', nameZh: '策略模式', nameEn: 'Strategy', category: 'behavioral' },
  { id: 'observer', nameZh: '观察者模式', nameEn: 'Observer', category: 'behavioral' },
  { id: 'chain-of-responsibility', nameZh: '责任链模式', nameEn: 'Chain of Responsibility', category: 'behavioral' },
  { id: 'command', nameZh: '命令模式', nameEn: 'Command', category: 'behavioral' },
  { id: 'state', nameZh: '状态模式', nameEn: 'State', category: 'behavioral' },
  { id: 'template-method', nameZh: '模板方法', nameEn: 'Template Method', category: 'behavioral' },
  { id: 'iterator', nameZh: '迭代器模式', nameEn: 'Iterator', category: 'behavioral' },
  { id: 'mediator', nameZh: '中介者模式', nameEn: 'Mediator', category: 'behavioral' },
  { id: 'memento', nameZh: '备忘录模式', nameEn: 'Memento', category: 'behavioral' },
  { id: 'visitor', nameZh: '访问者模式', nameEn: 'Visitor', category: 'behavioral' },
  { id: 'interpreter', nameZh: '解释器模式', nameEn: 'Interpreter', category: 'behavioral' },
];

/** 分类元信息（顺序即首页展示顺序） */
export const CATEGORIES = [
  { key: 'creational', nameZh: '创建型', nameEn: 'Creational', blurb: '对象怎么造出来——把「new」收进一个受控的入口。' },
  { key: 'structural', nameZh: '结构型', nameEn: 'Structural', blurb: '对象怎么拼起来——用组合与包装搭出更大的结构。' },
  { key: 'behavioral', nameZh: '行为型', nameEn: 'Behavioral', blurb: '对象怎么协作——把「怎么做事」从调用方拆出来。' },
] as const;

/** 「前端专属」栏目占位（v0.1 不做内容） */
export const FRONTEND_TOPICS = ['发布订阅', '中间件', '状态机', '函数组合'];
