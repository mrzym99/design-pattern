import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'singleton',
  nameZh: '单例模式',
  nameEn: 'Singleton',
  category: 'creational',
  tagline: '保证一个类全程只有一个实例，并给所有人同一个入口去拿它。',

  hook: {
    question:
      '页面上到处都能弹 Toast。如果每个调用处都自己 new 一个管理器，会发生什么？如果想让整个应用只用一个管理器，你会怎么保证别人拿不到第二个？',
    hint: '把构造函数藏起来（private），只留一个静态入口 getInstance()：第一次调用时创建并存起来，之后每次调用都返回那一份。前端还有个更省事的答案：ES Module 顶层导出的一个对象，天然就是全站唯一。',
  },

  analogy: {
    scene: '公司前台',
    body: '全公司只有一个前台。行政部、外部门、来访客人，谁找人都要经过同一个前台——你不会希望每来一位访客就凭空多出一位新前台：既浪费人力，访客登记信息还会对不上。',
  },

  problem:
    '有些东西天然只需要一份：全局弹窗管理器、应用配置、缓存池。谁需要谁 new，就会出现好几份实例——状态各说各话、资源白白浪费。单例把「创建」这件事收进类自己手里：第一次调用 getInstance() 时创建，之后所有调用都拿同一个。',

  useWhen: [
    '全局只需要一份共享资源：Toast / Modal 管理器、配置中心、缓存',
    '多份实例会造成状态不一致或资源浪费（连接池、日志器）',
    '希望有一个明确、可控的全局访问入口',
  ],
  avoidWhen: [
    '只是为了「省一次 new」——先想想模块作用域是不是就够用',
    '单例会被到处读写：全局可变状态会让数据流难追踪、测试难隔离',
    '前端提示：ES Module 本身就是单例，一个模块级 const 往往更简单',
  ],

  diagram: {
    nodes: [
      {
        id: 'client',
        label: '调用方',
        responsibility: '只管通过 getInstance() 要一个管理器，不关心它何时、如何被创建。',
      },
      {
        id: 'singleton',
        label: 'ToastManager',
        stereotype: '«Singleton»',
        responsibility: '构造函数私有，外部无法 new；第一次 getInstance() 创建唯一实例，之后永远返回同一个。',
      },
    ],
    edges: [{ from: 'client', to: 'singleton', label: 'getInstance()' }],
    layers: [['client'], ['singleton']],
  },

  frontendExample: {
    title: '前端真实例子：模块级 Toast 管理器',
    description:
      '前端最常用的单例写法其实是「ES Module 单例」：模块顶层的实例全站只有一份，import 到的地方拿到的都是同一个对象，连 getInstance 都不用写。',
  },

  ecosystem: {
    browser:
      'window、document、localStorage——浏览器天生就是一页一个的单例，整个页面共享同一份。',
    react:
      'Zustand / Redux 的全局 store 是模块级单例：create() 一次，处处共享同一份状态。',
    vue: 'createApp 创建的应用实例，以及 Pinia 里同一个 id 的 store，全应用只有一份。',
  },

  related: [
    {
      name: '全局变量',
      note: '效果像，但单例能延迟创建、私有化构造、约束访问入口——比裸的全局变量多一层控制。',
    },
    {
      name: '享元模式',
      note: '享元共享的是「很多对象」的内部状态，单例强调「这个类压根只有一个实例」。',
    },
    {
      name: '工厂方法',
      note: 'getInstance() 本质就是一个只造一件产品的工厂方法。',
    },
  ],

  takeaway:
    '用「私有构造 + 唯一入口」把创建收进类自己手里；不过 ES Module 本身就是单例，一个模块级 const 往往更简单——别为了模式而模式。',

  quiz: [
    {
      id: 'singleton-q1',
      question: '单例模式保证的是什么？',
      options: [
        '一个类只能被继承一次',
        '所有对象共享同一份代码',
        '一个类在运行时只有一个实例，并提供一个全局访问点',
        '创建对象的开销降到最低',
      ],
      answer: 2,
      explanation:
        '单例约束两件事：实例数量唯一，并且访问方式统一（通过同一个入口拿到它）。',
    },
    {
      id: 'singleton-q2',
      question: '前端项目里，哪种写法既有「单例」的效果又最简单？',
      options: [
        '每个组件里各自 new ToastHost()',
        '把 ToastHost 写成函数，每次调用都创建并返回一个新对象',
        '把 Toast 的 CSS 样式写进全局样式表',
        '在模块顶层 export const toast = new ToastHost()，各处 import 使用',
      ],
      answer: 3,
      explanation:
        'ES Module 只会执行一次，所以 import 到的地方拿到的都是同一个对象。前端大多数「单例」需求，模块级导出就够了。',
    },
    {
      id: 'singleton-q3',
      question: '下面哪种情况「不该」用单例？',
      options: [
        '全局唯一的弹窗 / Toast 管理器',
        '只是想省一次 new，模块作用域里的常量就能满足',
        '一份整个应用共享的只读配置',
        '需要严格控制实例数量的连接池',
      ],
      answer: 1,
      explanation:
        '单例会引入全局可变状态，让数据流难追踪、测试难隔离；只是省一次创建，模块级变量更简单。',
    },
  ],
};
