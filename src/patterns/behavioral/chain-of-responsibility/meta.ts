import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'chain-of-responsibility',
  nameZh: '责任链模式',
  nameEn: 'Chain of Responsibility',
  category: 'behavioral',
  tagline: '把多个处理器串成一条链，请求沿链传递直到被某个处理器处理——发送方不必知道是谁。',

  hook: {
    question:
      '一个请求进来：先看有没有登录，再看有没有缓存，最后才查数据库。以后这三步可能增减、也可能调换顺序。如果全写在一个大函数里，会有什么麻烦？你会怎么拆？',
    hint: '把每一步做成一个独立的处理器，每个只回答两件事：我能处理吗？能就返回结果、结束；不能就交给 next。用 setNext 把它们串起来，调用方只把请求交给链头。',
  },

  analogy: {
    scene: '报销审批',
    body: '一张 800 元的报销单先到组长手里：额度内直接批；超出就转给经理，经理还批不了再转总监。「谁批」取决于金额，而提交报销单的人只要交给第一个窗口就行，不用记住各级的权限。',
  },

  problem:
    '一个请求可能要由多个对象中的一个来处理，但事先不知道是哪个；或者处理流程是几个步骤依次尝试。全写在一个函数里会变成一个巨大的 if/else，增删步骤都要改它。责任链把每个候选处理者拆成独立对象，各自决定「处理」还是「传给下一个」——添加步骤只需在链上接一节。',

  useWhen: [
    '有多个候选处理者，事先不知道谁会处理',
    '处理步骤是一串「能处理就处理，不能就交给下一个」',
    '想按配置或运行时动态组装处理流程（中间件、审批流）',
  ],
  avoidWhen: [
    '请求一定能被某个处理者处理，且逻辑很短——if/else 更直接',
    '所有处理器都必须执行（如日志 + 加响应头 + 业务），一个也不能少——那更像装饰器或洋葱模型中间件',
    '链比较长且请求常常落到末尾——每个节点都要走一遍，注意开销',
  ],

  diagram: {
    nodes: [
      {
        id: 'client',
        label: '调用方',
        responsibility: '只把请求交给链头（Handler 接口），不知道最终谁会处理它。',
      },
      {
        id: 'handler',
        label: 'Handler',
        stereotype: '«interface»',
        responsibility: '约定「处理请求，或转给下一个」；内部持有 next 引用。',
      },
      {
        id: 'auth',
        label: '① 鉴权',
        responsibility: '未登录 → 返回 401（处理并结束）；已登录 → 交给 next（② 缓存）。',
      },
      {
        id: 'cache',
        label: '② 缓存',
        responsibility: '命中缓存 → 直接返回（处理并结束）；未命中 → 交给 next（③ 业务）。',
      },
      {
        id: 'business',
        label: '③ 业务处理',
        responsibility: '链尾：真正查询数据并返回。它不需要知道前面是谁。',
      },
    ],
    edges: [
      { from: 'client', to: 'handler', label: '把请求交给链头' },
      { from: 'handler', to: 'auth', label: 'next →' },
      { from: 'auth', to: 'handler', label: '实现', style: 'dashed' },
      { from: 'cache', to: 'handler', label: '实现', style: 'dashed' },
      { from: 'business', to: 'handler', label: '实现', style: 'dashed' },
    ],
    layers: [['client'], ['handler'], ['auth', 'cache', 'business']],
  },

  frontendExample: {
    title: '前端真实例子：Koa 风格中间件链',
    description:
      '每个中间件决定是「处理并拦截」，还是调用 next() 交给下一个；Express / Koa 的中间件、Axios 的拦截器链都是同一种链式思路。',
  },

  ecosystem: {
    browser:
      'DOM 事件冒泡：点击从最内层元素沿父链逐级向上传递，直到有监听者调用 stopPropagation() 把它拦下。',
    react:
      'Error Boundary 沿组件树向上找最近的处理者；Axios 的请求 / 响应拦截器链也是同一种结构。',
    vue: 'Vue Router 的导航守卫 beforeEach / beforeResolve / afterEach 依次执行，某一环返回 false 或跳转即中断。',
  },

  related: [
    {
      name: '装饰器模式',
      note: '都是「包一层同接口」。装饰器每一层都会执行并在结果上叠加；责任链在某一节处理后就停下（也可能一路传到链尾）。',
    },
    {
      name: '中间件',
      note: 'Koa / Express 中间件是责任链的常见变体：调不调 next() 决定放行还是拦截。',
    },
    {
      name: '命令模式',
      note: '命令把请求封装成对象以便排队、撤销；责任链把处理者串成链，决定由谁来响应。',
    },
    {
      name: '观察者模式',
      note: '责任链沿链找一个处理者；观察者把通知广播给所有订阅者。',
    },
  ],

  takeaway:
    '每个处理器只做两个决定：我处理，还是交给 next。链一串起来，发送方只认链头，增删节点都不用改它。',

  quiz: [
    {
      id: 'chain-q1',
      question: '责任链模式中，一个处理器把请求处理完之后，通常怎么做？',
      options: [
        '必须把请求复制一份继续传给下一个',
        '直接返回结果，不再往链的后方传递',
        '把所有后续处理器都调用一遍',
        '修改调用方代码，让它下次跳过自己',
      ],
      answer: 1,
      explanation:
        '责任链的语义是「找到能处理的就停」：处理完直接返回；只有不能处理时才交给下一个。',
    },
    {
      id: 'chain-q2',
      question: '在请求中间件链里，要新增一个「限流」步骤，最合适的做法是？',
      options: [
        '写一个处理器：超限就返回 429，否则交给 next；并把它接入链中',
        '修改所有已有处理器，各自加上限流判断',
        '只在调用方里用 if 判断要不要发请求',
        '删掉业务处理器，把限流逻辑塞进鉴权处理器',
      ],
      answer: 0,
      explanation:
        '新增一个只关心限流的节点接进链里，原有处理器和调用方都不用改。',
    },
    {
      id: 'chain-q3',
      question: '哪种场景「不适合」责任链模式？',
      options: [
        '多个候选处理器里，事先不知道谁会处理这个请求',
        '处理步骤可能按配置增删或调整顺序',
        '按「鉴权、缓存、业务」的顺序依次尝试处理请求',
        '每个处理器都必须执行（记日志、加响应头、统计耗时）且都要生效',
      ],
      answer: 3,
      explanation:
        '每个处理器都必须执行并层层叠加，那是装饰器（洋葱模型中间件）的活；责任链的语义是「有人处理就停」。',
    },
  ],
};
