# Design Patterns Atlas · 设计模式 7 课入门

一个能真正教会你的设计模式交互式教程：按顺序学 7 节最常用的设计模式课，
每节课都是同一套学习闭环——

**先想一个问题 → 看生活类比 → 读它解决什么问题 → 看结构图 → 亲手玩交互演示 → 读最小代码 → 学完自测**

自测题全部答对，这节课才记为「已学完」；学习进度保存在当前浏览器（localStorage）。
首页附一张 GoF 23 个模式的全表，方便按分类查阅。

## 课程路线

| 课 | 模式 | 分类 | 一句话 |
| --- | --- | --- | --- |
| 1 | 策略模式 Strategy | 行为型 | 把会变的一族做法抽成可替换的策略 |
| 2 | 工厂方法 Factory Method | 创建型 | 调用方只认产品接口，创建交给工厂 |
| 3 | 单例模式 Singleton | 创建型 | 全局只要一份，并想清楚何时不该用 |
| 4 | 适配器模式 Adapter | 结构型 | 包一层翻译，让对不上的接口合作 |
| 5 | 装饰器模式 Decorator | 结构型 | 不改原对象，一层层叠加职责 |
| 6 | 观察者模式 Observer | 行为型 | 一对多通知，发布者不认识订阅者 |
| 7 | 责任链模式 Chain of Responsibility | 行为型 | 处理器串成链，直到有人处理 |

路线顺序登记在 `src/data/course.ts`；其余 16 个 GoF 模式在首页全表里标为「待上线」。

## 技术栈

- React 19 + Vite 7 + TypeScript（strict，全量禁用 `any`）
- react-router（HashRouter，纯静态托管友好）
- 原生 CSS / CSS Modules，无 UI 库；代码高亮为内置的极简着色器
- 核心演示逻辑配有 vitest 单测

## 本地运行

```bash
npm install
npm run dev       # 开发服务器
npm run build     # 类型检查 + 产物构建（dist/）
npm run preview   # 本地预览构建产物
npm run test      # vitest 单测
```

## 部署到 GitHub Pages

构建产物是纯静态资源，`vite.config.ts` 已设 `base: './'`（相对路径），配合
HashRouter，可部署在任意路径（`https://<user>.github.io/<repo>/`）而无需额外配置。

方式一：手动部署

```bash
npm run build
# 把 dist/ 推到 gh-pages 分支（示例）
npx gh-pages -d dist        # 或者用任何你顺手的静态发布方式
```

方式二：GitHub Actions（放在 `.github/workflows/deploy.yml`）

```yaml
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
      - uses: actions/deploy-pages@v4
```

仓库 Settings → Pages → Source 选「GitHub Actions」即可。

## 目录结构

```
src/
├── main.tsx / App.tsx        # 入口与路由（/ 与 /:category/:patternId）
├── types.ts                  # PatternMeta / QuizQuestion 等共享类型
├── registry.ts               # import.meta.glob 自动收集已上线模式
├── data/
│   ├── catalog.ts            # 23 个模式的目录登记表 + 分类信息
│   └── course.ts             # 学习路线：上哪几课、按什么顺序、每课目标
├── lib/
│   ├── highlight.ts          # 极简 TS 代码着色器
│   └── progress.ts           # 学习进度（localStorage + useProgress）
├── styles/                   # 全局样式 + 演示共用元件样式
├── components/
│   ├── CodeBlock.tsx         # 代码块
│   ├── StructureDiagram.tsx  # 结构图
│   ├── HookPrompt.tsx        # 开课前「先想一想」
│   └── Quiz.tsx              # 学完自测（答对全部题目即完课）
├── pages/
│   ├── HomePage.tsx          # 首页：学习路线、进度、GoF 全表附录
│   └── PatternPage.tsx       # 统一课程页模板
└── patterns/
    └── <分类>/<模式id>/       # 每个模式一个自包含目录
        ├── meta.ts           # 元数据（定义、类比、结构图、自测题…）
        ├── core.ts           # 演示的核心逻辑（纯函数/类，可单测）
        ├── core.test.ts      # 核心逻辑单测
        ├── demo.tsx          # 交互演示组件
        ├── demo.module.css   # 演示私有样式
        └── example.ts        # 示例代码字符串（最小实现 + 前端真实例子）
```

## 如何新增一课

1. 建目录 `src/patterns/<分类>/<模式id>/`（分类为 `creational` / `structural` / `behavioral`，
   id 与 `src/data/catalog.ts` 里登记的 23 个 id 对齐），放齐：
   - `meta.ts`：导出 `patternMeta: PatternMeta`，包含：
     - 基础信息：`id`、中英文名、`tagline`
     - 教学字段（必填）：`hook`（课前问题 + 提示）、`takeaway`（带走一句话）、
       `quiz`（至少 2 道选择题：题干、选项、正确下标、解析）
     - 讲解内容：`analogy`、`problem`、`useWhen` / `avoidWhen`、
       `diagram`（`nodes` / `layers` / `edges` 纯数据，组件自动布局并支持 hover 查看职责）、
       `frontendExample`、`ecosystem`、`related`
   - `core.ts` + `core.test.ts`：把演示的核心逻辑做成纯函数/类并写单测
   - `demo.tsx`：默认导出演示组件。**只保留一个核心交互**，不加多余配置面板
   - `example.ts`：导出 `patternExample`（`minimal` 最小 TS 实现 + `frontend` 前端真实例子）
2. 在 `src/data/course.ts` 的 `COURSE` 里按想要的顺序加一行（`id` / `category` / `goal`）。
   加完后首页课程列表、进度统计、上一课 / 下一课导航自动生效。
3. `npm run test`、`npm run dev` 查看，`npm run build` 通过后即可提交。

> 约定：`meta.ts` / `demo.tsx` / `example.ts` 三件套缺一不可——注册表会在启动时校验并直接报错。
> 不在 `COURSE` 里的模式仍可通过 `/分类/id` 访问，但不会出现在学习路线里。
