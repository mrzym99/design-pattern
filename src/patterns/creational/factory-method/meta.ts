import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'factory-method',
  nameZh: '工厂方法',
  nameEn: 'Factory Method',
  category: 'creational',
  tagline: '把「创建哪个具体类」交给工厂决定，调用方只认产品接口——新增产品时调用方一行不改。',

  hook: {
    question:
      '页面要弹一个对话框：网页端是圆角、阴影加蓝色按钮，终端里是另一套样子。如果调用方直接写 new WebDialog()，以后新增一种风格要改几处？怎样让调用方永远只写一句「给我一个对话框」？',
    hint: '把「使用对话框」和「创建对话框」分开：调用方只认 Dialog 产品接口和 DialogFactory 工厂接口，具体 new 哪个类由工厂决定。新增一种风格 = 新增一个产品类 + 一个工厂类，调用方不动。',
  },

  analogy: {
    scene: '物流调度中心',
    body: '你要把一车货从 A 运到 B，只在调度台填一张「要运输工具」的单子，并不亲自去造车。公路分部交给你一辆卡车，海运分部交给你一艘货轮：它们长得完全不同，但都会「装货、运输、卸货」。哪天新增空运分部，你下单的流程一个字都不用改。',
  },

  problem:
    '调用方一旦直接 new 具体类，就把自己焊死在了某个实现上：换一种风格、多一个平台，都要回头改调用方里的 if/else。工厂方法在「使用产品」和「创建产品」之间插进一道工厂接口：调用方只对着产品接口编程，由具体工厂决定实例化谁。新增产品 = 加一个具体产品 + 一个具体工厂，调用方不动。',

  useWhen: [
    '创建过程有分支（按平台 / 主题 / 配置创建不同变体），且分支会持续增加',
    '调用方不应该知道具体类名，只想拿到一个满足接口的产品',
    '创建逻辑本身不轻（初始化、依赖装配），想集中在一处管理',
  ],
  avoidWhen: [
    '只有一种产品、短期内也不会增加——直接 new 或一个简单函数更清楚',
    '产品之间根本没有共同接口，硬抽象出一层只是增加理解成本',
    '需要「一族互相关联的产品」成套创建——那该升级为抽象工厂',
  ],

  diagram: {
    nodes: [
      {
        id: 'client',
        label: '调用方',
        responsibility: '只依赖 DialogFactory 和 Dialog 两个接口，不知道也不关心具体类名。',
      },
      {
        id: 'factory',
        label: 'DialogFactory',
        stereotype: '«interface»',
        responsibility: '声明「创建一个对话框」的方法；由子类决定返回哪一种具体产品。',
      },
      {
        id: 'webFactory',
        label: '网页工厂',
        responsibility: '具体工厂之一：创建 WebDialog；它只管造，不负责怎么用。',
      },
      {
        id: 'termFactory',
        label: '终端工厂',
        responsibility: '具体工厂之二：创建 TerminalDialog。新增风格就是再加一个这样的工厂。',
      },
      {
        id: 'product',
        label: 'Dialog',
        stereotype: '«interface»',
        responsibility: '产品接口：调用方使用对话框时唯一认识的形状。',
      },
      {
        id: 'webDialog',
        label: 'WebDialog',
        responsibility: '具体产品之一：带圆角、阴影和蓝色确认按钮的网页弹窗。',
      },
      {
        id: 'termDialog',
        label: 'TerminalDialog',
        responsibility: '具体产品之二：黑底绿字、方括号按钮的终端弹窗。',
      },
    ],
    edges: [
      { from: 'client', to: 'factory', label: '要一个对话框' },
      { from: 'webFactory', to: 'factory', label: '实现', style: 'dashed' },
      { from: 'termFactory', to: 'factory', label: '实现', style: 'dashed' },
      { from: 'factory', to: 'product', label: '创建' },
      { from: 'webFactory', to: 'webDialog', label: 'new' },
      { from: 'termFactory', to: 'termDialog', label: 'new' },
      { from: 'webDialog', to: 'product', label: '实现', style: 'dashed' },
      { from: 'termDialog', to: 'product', label: '实现', style: 'dashed' },
    ],
    layers: [
      ['client'],
      ['factory'],
      ['webFactory', 'termFactory'],
      ['product'],
      ['webDialog', 'termDialog'],
    ],
  },

  frontendExample: {
    title: '前端真实例子：按运行环境创建存储实现',
    description:
      'localStorage、sessionStorage、内存 Map 都满足同一套 get / set 接口，由 createStorage 按环境决定 new 哪个；页面代码只拿到一个 KVStorage，不知道背后是谁。',
  },

  ecosystem: {
    browser:
      'document.createElement(tag) 按标签名创建不同类型的元素；new Image()、new Audio() 这类构造函数也在扮演工厂。',
    react:
      'React.createElement(type, props) 根据 type 决定创建哪种元素；createBrowserRouter 等 createXxx 函数都是「配置进、实例出」的工厂。',
    vue: 'createApp、createRouter、createPinia 这些 createXxx 工厂函数：你只声明配置，它返回满足统一接口的实例。',
  },

  related: [
    {
      name: '抽象工厂',
      note: '工厂方法造「一种」产品；抽象工厂造「一族」互相关联的产品（比如一整套同主题的按钮 + 输入框 + 弹窗）。',
    },
    {
      name: '简单工厂 / 工厂函数',
      note: '简单工厂是一个函数里写 switch 决定 new 谁，新增产品要改这个函数；工厂方法把选择下沉到子类 / 具体工厂，新增产品不动旧代码。前端日常用工厂函数就够。',
    },
    {
      name: '策略模式',
      note: '外形很像（接口 + 多个实现）。策略选的是「怎么做」，工厂选的是「造哪个对象」。',
    },
    {
      name: '单例模式',
      note: 'getInstance() 可以看成工厂方法的一种特例：只造一件产品，而且永远只造一次。',
    },
  ],

  takeaway:
    '调用方只认产品接口，把「new 哪个具体类」交给工厂接口。新增一种产品 = 新增一个产品和一个工厂，而不是改调用方。',

  quiz: [
    {
      id: 'factory-q1',
      question: '工厂方法模式的核心目的是什么？',
      options: [
        '把「实例化哪个具体类」交给工厂决定，调用方只依赖产品接口',
        '让一个类在整个应用里只能有一个实例',
        '把一族可互换的算法封装起来，运行时切换',
        '把多个处理器串成链，依次尝试处理请求',
      ],
      answer: 0,
      explanation:
        '工厂方法解决的是「谁来 new、new 哪个」的问题。单例、策略、责任链解决的是别的。',
    },
    {
      id: 'factory-q2',
      question: '已经用了工厂方法，现在要新增一种主题风格的产品，通常需要做什么？',
      options: [
        '修改调用方里所有的 if/else 分支',
        '修改产品接口，删掉旧产品',
        '新增一个具体产品类和一个对应的具体工厂，调用方代码不改',
        '什么也不用做，系统运行时自动出现',
      ],
      answer: 2,
      explanation:
        '对扩展开放、对修改关闭：调用方只认接口，新增变体 = 新增具体产品与具体工厂，旧代码不用动。',
    },
    {
      id: 'factory-q3',
      question: '什么时候「不建议」引入工厂方法？',
      options: [
        '创建哪种产品需要由运行时的配置决定',
        '产品有多种风格，且以后还会继续增加',
        '希望调用方完全不知道具体类名',
        '只有一种产品，且可预见未来也不会增加——直接 new 或一个函数更清楚',
      ],
      answer: 3,
      explanation:
        '没有「会变化的创建」时，额外加接口和工厂类只是多绕一层，反而更难读。',
    },
  ],
};
