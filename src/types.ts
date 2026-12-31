import type { ComponentType } from 'react';

/** 三大 GoF 分类 */
export type Category = 'creational' | 'structural' | 'behavioral';

/** 结构图中的一个角色节点（hover / focus 显示职责） */
export interface DiagramNode {
  id: string;
  /** 角色名，如 Strategy / ConcreteStrategyA */
  label: string;
  /** 可选的构造型标注，如 «interface» */
  stereotype?: string;
  /** 该角色的职责说明（hover 时展示） */
  responsibility: string;
}

export type EdgeStyle = 'solid' | 'dashed';

/** 角色之间的关系连线 */
export interface DiagramEdge {
  from: string;
  to: string;
  /** 连线上的小标签，如 实现 / 委托 */
  label?: string;
  style?: EdgeStyle;
}

export interface DiagramData {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** 自上而下的分层布局：每层一行，行内节点水平排列 */
  layers: string[][];
}

/** 目录页用的最小条目（23 个模式全量在此登记） */
export interface CatalogEntry {
  id: string;
  nameZh: string;
  nameEn: string;
  category: Category;
}

/** 相关模式 / 易混淆对比 */
export interface RelatedPattern {
  name: string;
  note: string;
}

/** 开课前的「先想一想」：不判分，只为调动已有经验 */
export interface HookPrompt {
  question: string;
  /** 展开后给出的思路提示（不直接给答案） */
  hint: string;
}

/** 学完自测的选择题 */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  /** 正确选项下标（从 0 开始） */
  answer: number;
  /** 作答后展示的解析 */
  explanation: string;
}

export interface PatternMeta {
  /** 全站唯一英文小写 id，与目录 id 一致，如 'singleton' */
  id: string;
  nameZh: string;
  nameEn: string;
  category: Category;
  /** 一句话定义 */
  tagline: string;
  /** 开课前「先想一想」 */
  hook: HookPrompt;
  /** 生活类比 */
  analogy: {
    scene: string;
    body: string;
  };
  /** 解决什么问题 */
  problem: string;
  /** 何时用 */
  useWhen: string[];
  /** 何时别用 */
  avoidWhen: string[];
  diagram: DiagramData;
  /** 前端真实例子：标题 + 说明（代码本体在 example.ts） */
  frontendExample: {
    title: string;
    description: string;
  };
  /** 前端生态里的它 */
  ecosystem: {
    vue: string;
    react: string;
    browser: string;
  };
  related: RelatedPattern[];
  /** 学完带走的一句话 */
  takeaway: string;
  /** 学完自测（至少 2 题）；全部答对即记为学完本课 */
  quiz: QuizQuestion[];
}

/** 每个模式的示例代码（由 example.ts 提供） */
export interface PatternExample {
  /** TypeScript 最小示例 */
  minimal: string;
  /** 前端真实例子的代码 */
  frontend: string;
}

/** 注册表中一个已实现模式的完整记录 */
export interface PatternRecord {
  meta: PatternMeta;
  example: PatternExample;
  Demo: ComponentType;
}
