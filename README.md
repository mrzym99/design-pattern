# Design Patterns Atlas · 前端设计模式交互式图鉴

覆盖 GoF 23 个设计模式的交互式图鉴：中文讲解、前端视角、每个模式一个真正能动手玩的演示。

**当前版本 v0.1（骨架阶段）**：统一的模式页面模板 + 数据驱动的模式注册表已就绪，
已实装 3 个代表模式 —— 创建型「单例」、结构型「适配器」、行为型「策略」，
其余 20 个模式显示为「即将上线」。

## 技术栈

- React 19 + Vite 7 + TypeScript（strict，全量禁用 `any`）
- react-router（HashRouter，纯静态托管友好）
- 原生 CSS / CSS Modules，无 UI 库；代码高亮为内置的极简着色器
- 核心演示逻辑配有少量 vitest 单测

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
├── types.ts                  # PatternMeta / DiagramData 等共享类型
├── registry.ts               # import.meta.glob 自动收集已实现模式
├── data/catalog.ts           # 23 个模式的目录登记表 + 分类信息
├── lib/highlight.ts          # 极简 TS 代码着色器
├── styles/                   # 全局样式 + 演示共用元件样式
├── components/               # CodeBlock（代码块）、StructureDiagram（结构图）
├── pages/
│   ├── HomePage.tsx          # 首页：三大分类 + 前端专属占位
│   └── PatternPage.tsx       # 统一模式页面模板
└── patterns/
    └── <分类>/<模式id>/       # 每个模式一个自包含目录
        ├── meta.ts           # 元数据（定义、类比、结构图、生态、相关模式…）
        ├── core.ts           # 演示的核心逻辑（纯函数/类，可单测）
        ├── core.test.ts      # （可选）核心逻辑单测
        ├── demo.tsx          # 交互演示组件
        ├── demo.module.css   # 演示私有样式
        └── example.ts        # 示例代码字符串（最小实现 + 前端真实例子）
```

## 如何新增一个模式

模板已统一，新增模式 = **建一个目录 + 在目录表登记一行**，页面、路由、首页卡片全部自动出现：

1. 建目录 `src/patterns/<分类>/<模式id>/`（分类为 `creational` / `structural` / `behavioral`），
   放三件套：
   - `meta.ts`：导出 `patternMeta: PatternMeta`（id、中英文名、一句话定义、生活类比、
     适用/不适用、结构图角色与连线、前端例子说明、生态对应、相关模式）。
     结构图为纯数据：`nodes`（角色 + 职责说明）、`layers`（自上而下分层）、
     `edges`（连线与标签），组件自动布局，hover / 键盘聚焦显示职责。
   - `demo.tsx`：默认导出演示组件。**只保留一个核心交互**（切换 / 输入 / 单步），
     不做配置面板、不加多余按钮；核心逻辑放 `core.ts` 以便单测。
   - `example.ts`：导出 `patternExample: PatternExample`（`minimal` 最小 TS 实现 +
     `frontend` 前端真实例子，均为代码字符串）。
2. 在 `src/data/catalog.ts` 里确认该模式的 `id` 已登记（23 个模式已全部预先登记，
   id 对上即自动从「即将上线」变为「可动手玩」）；新列表项需与目录 id 一致。
3. `npm run dev` 查看，`npm run build` 通过后即可提交。

> 约定：`meta.ts` / `demo.tsx` / `example.ts` 三件套缺一不可——
> 注册表会在启动时校验并直接报错。

## 路线图

- **v0.1（当前）**：骨架 + 单例 / 适配器 / 策略三个代表模式。
- **v0.2**：补齐前端高频 6 个 —— 策略 ✅ / 观察者 / 装饰器 / 适配器 ✅ / 工厂方法 / 责任链。
- **v1.0**：补齐 GoF 23 个 + 「前端专属」栏目（发布订阅、中间件、状态机、函数组合）。
