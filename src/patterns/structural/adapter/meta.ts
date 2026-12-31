import type { PatternMeta } from '../../../types';

export const patternMeta: PatternMeta = {
  id: 'adapter',
  nameZh: '适配器模式',
  nameEn: 'Adapter',
  category: 'structural',
  tagline: '把一个已有的接口，包一层翻译成调用方期待的样子——两边代码都不用改。',

  hook: {
    question:
      '老系统只吐 XML，新接口返回 JSON，而页面组件只想要 { name, title, level }。两边都不能改，你会动哪一层？',
    hint: '在中间加一层「翻译」：每个数据源写一个适配器，把各自格式统一成页面唯一认识的 UserView。页面代码始终只调用 adapter.adapt() 这一行，换数据源就是换一个适配器。',
  },

  analogy: {
    scene: '电源转换插头',
    body: '从国内带笔记本去英国，插座孔对不上。转换头一插就能充电：墙里的电没变，你的电脑也没变，变的只是中间那一层「翻译」。',
  },

  problem:
    '调用方依赖一个「它认识的接口」，但手里的东西长着另一副面孔：老系统的 XML、第三方的奇怪字段、不同端各写各的返回格式。改调用方要动一大片，改对方又改不动。适配器在中间做一次翻译：调用方写一遍，各种数据源各自适配成同一个接口。',

  useWhen: [
    '接入改不动的老系统或第三方库，接口形状与现有代码不一致',
    '多个相似但格式不同的数据源，想统一成一种视图模型',
    '渐进式重构：先用适配器包住旧接口，再在内部慢慢替换',
  ],
  avoidWhen: [
    '对方接口本来就能直接用——多包一层只是无意义的转发',
    '两边差异大到适配层塞满 if/else 打补丁：该重新设计，而不是硬翻译',
    '源头接口可以直接收敛统一时，加适配器只会拖慢新代码',
  ],

  diagram: {
    nodes: [
      {
        id: 'client',
        label: '调用方',
        responsibility: '只认识 Target 接口，对「底下是谁、怎么翻译」一无所知。',
      },
      {
        id: 'adapter',
        label: '适配器',
        responsibility: '实现 Target 接口；内部持有被适配者，把调用转手并翻译成统一格式。',
      },
      {
        id: 'target',
        label: 'Target',
        stereotype: '«interface»',
        responsibility: '调用方期待的接口形状，是双方约定的「通用插口」。',
      },
      {
        id: 'adaptee',
        label: '被适配者',
        responsibility: '已有能力的旧系统 / 第三方源，接口长得不一样，而且改不动。',
      },
    ],
    edges: [
      { from: 'client', to: 'adapter', label: '调用' },
      { from: 'adapter', to: 'target', label: '实现', style: 'dashed' },
      { from: 'adapter', to: 'adaptee', label: '委托' },
    ],
    layers: [['client'], ['adapter'], ['target', 'adaptee']],
  },

  frontendExample: {
    title: '前端真实例子：把不同端的数据源统一成一份视图模型',
    description:
      '接口层最常见的适配器：老系统吐 XML、新接口吐 JSON、Mock 又是另一套字段——在 api 层各自包一个适配函数，页面永远只认同一个 UserView。',
  },

  ecosystem: {
    browser:
      'whatwg-fetch 这类 polyfill 把 XMLHttpRequest 适配成 fetch 接口——页面代码只认识 fetch，底下用什么无所谓。',
    react: '组件本身就是「数据 → UI」的适配层；axios 的 adapter 配置可在 xhr / fetch 实现之间切换，上层调用一行不改。',
    vue: 'v-model 把原生 input、checkbox、自定义组件各自不同的取值方式，适配成统一的 value + update:modelValue 协议。',
  },

  related: [
    {
      name: '外观模式',
      note: '适配器：接口不对，翻译一下（一对一改造）；外观：接口太散，收拢成一个简化入口（多对一）。',
    },
    {
      name: '装饰器模式',
      note: '装饰器不改接口、加职责；适配器恰恰相反：主要工作就是把接口改对。',
    },
    {
      name: '代理模式',
      note: '代理和被代理对象实现同一个接口（控制访问）；适配器两边接口不同（转换形状）。',
    },
  ],

  takeaway:
    '接口对不上、两边又都不方便改时，就在中间加一个适配器：实现调用方期待的接口，内部持有原对象，把调用转过去并翻译好。',

  quiz: [
    {
      id: 'adapter-q1',
      question: '适配器模式主要解决什么问题？',
      options: [
        '两个接口不兼容，但又都不方便修改',
        '一个对象状态变化时通知多个订阅者',
        '对象的创建过程太复杂，想收进一个入口',
        '把多个对象组合成树形结构',
      ],
      answer: 0,
      explanation:
        '适配器做的就是接口翻译：让原本不能协作的两边能够协作，而且两边都不用改。',
    },
    {
      id: 'adapter-q2',
      question: '适配器和装饰器最关键的区别是什么？',
      options: [
        '适配器只能在浏览器用，装饰器只能在服务端用',
        '适配器会多创建对象，装饰器不会',
        '适配器改变接口形状；装饰器保持接口不变、只叠加职责',
        '两者本质相同，只是叫法不同',
      ],
      answer: 2,
      explanation:
        '适配器是让 A 接口看起来像 B（接口进、B 接口出）；装饰器是 A 接口进、A 接口出，只是能力变多了。',
    },
    {
      id: 'adapter-q3',
      question: '以下哪种情况「不需要」适配器？',
      options: [
        '要接入一个改不动的第三方 SDK',
        '多个数据源返回格式各不相同，页面想统一展示',
        '渐进重构时想先用一层包住旧接口',
        '对方接口本来就和调用方期待的完全一致',
      ],
      answer: 3,
      explanation:
        '接口本来就匹配，再包一层只是无意义的转发，只会让人多跳一次代码。',
    },
  ],
};
