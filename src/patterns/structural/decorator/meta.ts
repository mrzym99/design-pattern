import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'decorator',
  nameZh: '装饰器模式',
  nameEn: 'Decorator',
  category: 'structural',
  tagline: '在对象外面套一层同接口的「包装」，不动原对象，就能一层层叠加新职责。',

  hook: {
    question:
      '一杯拿铁可以加燕麦奶、加糖浆、加奶油，任选组合。如果为每种组合都建一个子类（加奶拿铁、加奶加糖拿铁……），会怎样？有没有办法「要哪种配料就包一层」，而饮品本身始终不变？',
    hint: '做一个和饮品实现同一个接口的「装饰器」：它内部持有一个饮品，调用 describe() / cost() 时先转发给里面的饮品，再追加自己这一点（名字 + 价格）。想要什么配料，就在外面多套一层。',
  },

  analogy: {
    scene: '点一杯可加料的热饮',
    body: '你点一杯美式，加燕麦奶 +4 元、加糖浆 +3 元、加奶油 +5 元。收银系统不是为「加奶加糖加奶油的美式」建一个类，而是拿基础饮品，一层层套上「加奶」「加糖浆」「加奶油」的包装：每套一层，描述变长、价格累加，饮品本身始终是「能报出名字和价格」的那个东西。',
  },

  problem:
    '想给一类对象增加可选的功能（加料、加日志、加缓存、加权限），用继承会导致类爆炸：加奶、加糖、加奶又加糖各是一个类，再加奶油直接翻倍。装饰器换成组合：装饰器和被装饰者实现同一个接口，内部持有被装饰者，在转发调用前后追加自己那一点行为——新功能是一个新装饰器，可以任意组合、任意嵌套。',

  useWhen: [
    '需要给对象动态叠加可选的功能，组合方式很多',
    '不想为每种组合派生一个子类',
    '想在不改原类（或改不动原类）的前提下增强它',
  ],
  avoidWhen: [
    '只有一种固定增强，直接写进原类或一个普通函数更清楚',
    '包装层数多到调试时看不出到底是谁在起作用——考虑更直接的组合',
    '目的是控制访问、延迟加载或缓存整个对象——那是代理模式',
  ],

  diagram: {
    nodes: [
      {
        id: 'client',
        label: '调用方',
        responsibility: '只认识 Drink 接口；拿到的可能是一杯基础饮品，也可能是套了好几层的饮品。',
      },
      {
        id: 'component',
        label: 'Drink',
        stereotype: '«interface»',
        responsibility: '组件接口：约定 describe() 和 cost()，被装饰者与装饰器都遵守它。',
      },
      {
        id: 'concrete',
        label: '拿铁',
        responsibility: '具体组件：被装饰的基础对象，报出最朴素的名称和价格。',
      },
      {
        id: 'decorator',
        label: '配料装饰器',
        stereotype: '«abstract»',
        responsibility: '实现 Drink 并持有一个 Drink：把调用转发给内部，再追加自己这一点职责。',
      },
      {
        id: 'decoratorA',
        label: '燕麦奶',
        responsibility: '具体装饰器之一：描述追加「+ 燕麦奶」，价格 +4。',
      },
      {
        id: 'decoratorB',
        label: '奶油',
        responsibility: '具体装饰器之二：价格 +5。它也能包住另一个装饰器，于是可以层层嵌套。',
      },
    ],
    edges: [
      { from: 'client', to: 'component', label: '使用' },
      { from: 'concrete', to: 'component', label: '实现', style: 'dashed' },
      { from: 'decorator', to: 'component', label: '实现并持有', style: 'dashed' },
      { from: 'decoratorA', to: 'decorator', label: '继承', style: 'dashed' },
      { from: 'decoratorB', to: 'decorator', label: '继承', style: 'dashed' },
    ],
    layers: [['client'], ['component'], ['concrete', 'decorator'], ['decoratorA', 'decoratorB']],
  },

  frontendExample: {
    title: '前端真实例子：用装饰器函数层层包装请求',
    description:
      '鉴权、日志、兜底都保持同一个函数签名：进什么形状、出什么形状。每多一种能力，就多写一个包装函数，然后像套娃一样叠起来。',
  },

  ecosystem: {
    browser:
      'JavaScript 正在标准化的 @decorator 语法就是给类和方法套一层包装；在它普及之前，用高阶函数（函数进、函数出）也能达到同样效果。',
    react:
      '高阶组件 HOC（withAuth(Page)、withRouter(Page)）是同一种套娃：组件进、组件出，往里追加 props 或行为；memo、forwardRef 同理。',
    vue:
      'mixins / 自定义指令 / 高阶组合式函数（withXxx）都在不改原组件的前提下叠加能力。',
  },

  related: [
    {
      name: '适配器模式',
      note: '适配器改变接口形状（A 接口进、B 接口出）；装饰器保持接口不变（A 进 A 出），只加职责。',
    },
    {
      name: '代理模式',
      note: '结构几乎一样，都是「包一层同接口」。区别在意图：装饰器是为了叠加功能，代理是为了控制访问（权限、懒加载、缓存）。',
    },
    {
      name: '责任链模式',
      note: '责任链通常「遇到能处理的就停」；装饰器每一层都要执行，是在结果上叠加。中间件同时具备两种味道，看它是「放行」还是「叠加」。',
    },
    {
      name: '组合模式',
      note: '组合把多个子对象聚成一个整体（树）；装饰器只包一层，目的是加职责，不是为了聚合。',
    },
  ],

  takeaway:
    '装饰器 = 和被装饰者实现同一个接口、内部再持有一个它，把调用转发进去并追加一点职责。想要新功能就多套一层，原对象一行不改。',

  quiz: [
    {
      id: 'decorator-q1',
      question: '写完「燕麦奶装饰器」后，发现它只能包住拿铁，没法再在外面套一层香草糖浆。最可能的原因是？',
      options: [
        '燕麦奶的价格算错了',
        '装饰器没有和基础饮品实现同一个接口，或内部持有的是具体的拿铁类而不是 Drink 接口',
        '缺少一个名为 Coffee 的父类',
        '装饰器不能参与加法运算',
      ],
      answer: 1,
      explanation:
        '只要装饰器也实现 Drink 接口、内部持有的是 Drink（而不是具体的拿铁），它就能包住任何 Drink——包括另一个装饰器。',
    },
    {
      id: 'decorator-q2',
      question: '装饰器模式相比「为每种组合建一个子类」，最大的好处是什么？',
      options: [
        '运行速度一定比继承快',
        '能自动发现并修复对象里的 bug',
        '可以省掉接口，直接操作私有字段',
        '用组合代替继承：新增一种配料只要加一个装饰器类，不必为每种组合派生新类',
      ],
      answer: 3,
      explanation:
        '继承的组合数是乘法的（会类爆炸）；装饰器把每个可选项拆成一个类，按需叠加，组合方式是运行时的。',
    },
    {
      id: 'decorator-q3',
      question: '下面哪种情况「不该」用装饰器，而更适合用代理模式？',
      options: [
        '想给同一杯饮品自由叠加多种可选配料',
        '想给请求函数按需加上日志、重试、鉴权等能力',
        '想给一个对象控制访问权限、做懒加载，而不改变它的核心职责',
        '不想为了每种功能组合去派生子类',
      ],
      answer: 2,
      explanation:
        '同样都是「包一层同接口」，代理的意图是控制对原对象的访问；装饰器的意图是叠加和组合职责。',
    },
  ],
};
