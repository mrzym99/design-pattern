import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'observer',
  nameZh: '观察者模式',
  nameEn: 'Observer',
  category: 'behavioral',
  tagline: '一对多地通知变化：主题状态一变，所有订阅者自动收到通知——发布者不知道订阅者是谁。',

  hook: {
    question:
      '一件商品补货后，要给关注它的用户发邮件、发短信、发 App 推送。如果让「补货」逻辑挨个去调用这三个模块，以后新增或下线一种通知方式，你要改哪里？',
    hint: '让主题只维护一个「订阅列表」：接收方自己来登记，主题在补货时遍历列表、逐个通知。发布者只认一个订阅者接口，不知道列表里具体是谁。',
  },

  analogy: {
    scene: '公众号与订阅者',
    body: '你不必每天去刷作者的博客看他有没有更新。点一下「订阅」，作者一发新文章，订阅列表里的每个人都会收到推送；取消订阅后就不再打扰。作者只管发，读者只管收，双方互不认识。',
  },

  problem:
    '一个对象变了，好几个地方都要跟着变（库存变了，页面、短信、推送都得知道）。如果让主题挨个去调用这些模块，它就和每个模块焊死了：增删一个接收方都要回头改主题。观察者模式在中间放一个订阅列表：接收方自己来登记，主题只在状态变化时遍历列表、逐个通知。',

  useWhen: [
    '一个对象的状态变化需要通知多个其他对象，但你不希望它知道具体是谁',
    '通知对象会动态增减，运行时才确定',
    '想解除发布者和订阅者之间的耦合',
  ],
  avoidWhen: [
    '只有一个固定接收方——直接调用更直白',
    '通知顺序很关键，或订阅者之间会互相影响——容易变得难以预测',
    '通知非常频繁且每个订阅者都很重——考虑合并批量（例如每帧通知一次）',
  ],

  diagram: {
    nodes: [
      {
        id: 'concrete',
        label: '补货通知',
        responsibility: '具体主题：库存一变就遍历订阅列表，逐个调用 update()。',
      },
      {
        id: 'subject',
        label: 'Subject',
        stereotype: '«主题»',
        responsibility: '维护订阅列表：提供 subscribe / unsubscribe，变化时 notify 所有人。',
      },
      {
        id: 'observer',
        label: 'Observer',
        stereotype: '«观察者»',
        responsibility: '订阅者接口：约定收到通知时被调用的 update()，主题只认这个接口。',
      },
      {
        id: 'subA',
        label: '邮件订阅',
        responsibility: '具体观察者之一：收到补货通知后发邮件。',
      },
      {
        id: 'subB',
        label: '短信订阅',
        responsibility: '具体观察者之二：收到通知后发短信；和邮件订阅互不知晓。',
      },
      {
        id: 'subC',
        label: 'App 推送',
        responsibility: '具体观察者之三：收到通知后推送；可以随时订阅或退订。',
      },
    ],
    edges: [
      { from: 'concrete', to: 'subject', label: '继承', style: 'dashed' },
      { from: 'concrete', to: 'observer', label: '逐个 update()' },
      { from: 'subA', to: 'observer', label: '实现', style: 'dashed' },
      { from: 'subB', to: 'observer', label: '实现', style: 'dashed' },
      { from: 'subC', to: 'observer', label: '实现', style: 'dashed' },
    ],
    layers: [['concrete'], ['subject', 'observer'], ['subA', 'subB', 'subC']],
  },

  frontendExample: {
    title: '前端真实例子：手写一个极简事件总线',
    description:
      '浏览器自带的 addEventListener、Node 的 EventEmitter、RxJS 的 Subject 都是观察者。脱离 DOM 的通用写法就是几十行的事件总线：on 订阅、emit 发布、返回的函数用来退订。',
  },

  ecosystem: {
    browser:
      'addEventListener / removeEventListener 就是最熟悉的观察者：按钮是主题，监听函数是观察者。另有 MutationObserver、IntersectionObserver、ResizeObserver 等内置观察者。',
    react:
      'Redux 的 store.subscribe、useSyncExternalStore、Zustand 的订阅机制都是「状态变了就通知组件」；React 的响应式重渲染本身也是发布—订阅。',
    vue: 'Vue 的响应式系统（ref / reactive 收集依赖、触发更新）就是观察者模式；watch()、watchEffect() 让你直接注册自己的观察者。',
  },

  related: [
    {
      name: '发布订阅（事件总线）',
      note: '观察者模式里主题直接持有订阅者列表；发布订阅在中间加了一个事件通道，双方连彼此是谁都不知道。前端日常常把两者混着叫。',
    },
    {
      name: '中介者模式',
      note: '中介者把多对多的通信收拢成一个中心；观察者是一对多的广播。',
    },
    {
      name: '责任链模式',
      note: '责任链沿着一条链找一个对象去处理请求；观察者是把变化广播给所有订阅者。',
    },
    {
      name: '状态模式',
      note: '状态变化时常常顺便发通知；状态模式管「怎么流转」，观察者管「怎么通知」。',
    },
  ],

  takeaway:
    '主题只维护订阅列表并在变化时广播；订阅者自己登记、自己退订，双方只通过一个 update 接口相连，谁也不知道对面具体是谁。',

  quiz: [
    {
      id: 'observer-q1',
      question: '观察者模式中，主题（Subject）对观察者了解多少？',
      options: [
        '只知道它们都实现了观察者接口，不知道具体是谁',
        '必须知道每一个具体观察者的类名和内部字段',
        '完全不知道有谁存在，也不约定任何接口',
        '需要把每个观察者的代码复制到主题里',
      ],
      answer: 0,
      explanation:
        '主题只依赖 Observer 接口（update），通过订阅列表逐个调用；具体是邮件、短信还是推送，它完全不关心。',
    },
    {
      id: 'observer-q2',
      question: '现在要新增一种「微信推送」通知，按观察者模式应该怎么做？',
      options: [
        '修改主题的 notify()，增加一个 if 分支',
        '修改所有已有观察者的 update() 方法',
        '做不到，必须重写主题',
        '写一个实现观察者接口的新类，注册到主题的订阅列表，主题代码不改',
      ],
      answer: 3,
      explanation:
        '新增订阅者 = 新增一个实现接口的类并 subscribe 进去；主题只遍历接口，代码一行不改。',
    },
    {
      id: 'observer-q3',
      question: '「观察者模式」和前端常说的「发布订阅」最大的区别是什么？',
      options: [
        '观察者模式只能有一个观察者',
        '发布订阅不需要通知，只靠定时轮询',
        '观察者模式里主题直接持有观察者列表；发布订阅多了一个事件通道，双方互不认识',
        '两者完全一样，只是名字不同',
      ],
      answer: 2,
      explanation:
        '发布订阅（事件总线 / EventEmitter）在发布者和订阅者之间插入了一个 broker，连「主题是谁」都解耦了；观察者模式是主题直接广播给订阅者。',
    },
  ],
};
