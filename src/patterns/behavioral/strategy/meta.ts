import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'strategy',
  nameZh: '策略模式',
  nameEn: 'Strategy',
  category: 'behavioral',
  tagline: '把一族可以互换的算法各自封装，调用方在运行时挑一个用——加新算法不用改调用方。',

  analogy: {
    scene: '上班的路线',
    body: '同一段「从家到公司」，你可以地铁、骑车、打车。路线规划器不在乎你选哪种，只问一句「这次用哪个方案」；哪天新开了一条航线，规划器也不用改。',
  },

  problem:
    '一段逻辑里塞满 if/else：校验规则、排序方式、计费方案……每加一种做法，就要回到调用方再开一个分支，越改越怕改。策略把每个分支拆成一个独立的「算法」，调用方只依赖统一接口——分支消失了，新增变成「多注册一条」，调用方一行不改。',

  useWhen: [
    '同一件事有多种做法，而且需要在运行时切换',
    'if/else 或 switch 越长越深，每个分支其实是一族可互换的算法',
    '希望每条算法能独立单测、自由组合',
  ],
  avoidWhen: [
    '只有两个几乎不会增长的固定分支——直接写 if/else 更直白',
    '各「算法」之间毫无共性，硬抽一个接口只增加理解成本',
    '分支会自己流转、有先后依赖——那是状态模式的活，不是策略',
  ],

  diagram: {
    nodes: [
      {
        id: 'context',
        label: '调用方',
        responsibility: '持有策略引用，只认统一接口；流程固定，具体规则随时可换。',
      },
      {
        id: 'strategy',
        label: '校验规则',
        stereotype: '«interface»',
        responsibility: '约定一个统一形状：拿到输入，返回通过与否和原因。',
      },
      {
        id: 'ruleA',
        label: '长度规则',
        responsibility: '实现之一：检查长度。它不知道还有别的规则存在。',
      },
      {
        id: 'ruleB',
        label: '含数字规则',
        responsibility: '实现之二：检查数字。新增规则就是再加一个实现，调用方不改。',
      },
    ],
    edges: [
      { from: 'context', to: 'strategy', label: '持有' },
      { from: 'ruleA', to: 'strategy', label: '实现', style: 'dashed' },
      { from: 'ruleB', to: 'strategy', label: '实现', style: 'dashed' },
    ],
    layers: [['context'], ['strategy'], ['ruleA', 'ruleB']],
  },

  frontendExample: {
    title: '前端真实例子：表单校验规则即策略',
    description:
      '校验器是策略模式最经典的落点：每条规则是一个独立函数，按字段自由组合注册；校验流程只依赖「输入 → 返回错误信息」这一个约定。',
  },

  ecosystem: {
    browser:
      'Array.prototype.sort(compareFn)：排序算法不变，你传入的比较函数就是一个策略。',
    react:
      'useReducer 按 action 切换不同的更新算法；onClick 传哪个函数，按钮就执行哪种行为——组件本身不感知细节。',
    vue: 'watch 的 flush 选项（pre / post / sync）是在切换调度策略；给组件传不同的渲染函数，同样是把「怎么做」外包出去。',
  },

  related: [
    {
      name: '状态模式',
      note: '结构几乎一样。策略由外部选定、各策略互不知晓；状态会自己流转到下一个状态。',
    },
    {
      name: '命令模式',
      note: '命令封装「做什么」并留档、可撤销；策略封装「怎么做」，通常用完即弃。',
    },
    {
      name: '模板方法',
      note: '模板方法用继承固化流程骨架、子类填空；策略用组合把整块算法换掉。',
    },
  ],
};
