import type { PatternExample, PatternMeta, PatternRecord } from './types';

/**
 * 模式注册表：用 import.meta.glob 自动收集 src/patterns/分类/模式名/ 下的自包含目录。
 * 新增一个已实现模式 = 加一个目录（meta.ts / demo.tsx / example.ts），无需改这里。
 */

const metaModules = import.meta.glob<{ patternMeta: PatternMeta }>(
  './patterns/*/*/meta.ts',
  { eager: true },
);
const demoModules = import.meta.glob<{ default: PatternRecord['Demo'] }>(
  './patterns/*/*/demo.tsx',
  { eager: true },
);
const exampleModules = import.meta.glob<{ patternExample: PatternExample }>(
  './patterns/*/*/example.ts',
  { eager: true },
);

function dirOf(path: string): string {
  // './patterns/behavioral/strategy/meta.ts' -> './patterns/behavioral/strategy'
  const parts = path.split('/');
  parts.pop();
  return parts.join('/');
}

const registry = new Map<string, PatternRecord>();

for (const [path, mod] of Object.entries(metaModules)) {
  const dir = dirOf(path);
  const demoModule = demoModules[`${dir}/demo.tsx`];
  const exampleModule = exampleModules[`${dir}/example.ts`];
  if (!demoModule || !exampleModule) {
    throw new Error(
      `[registry] ${dir} 缺少 demo.tsx 或 example.ts：已实现模式必须三件套齐全。`,
    );
  }
  const { patternMeta } = mod;
  registry.set(patternMeta.id, {
    meta: patternMeta,
    example: exampleModule.patternExample,
    Demo: demoModule.default,
  });
}

/** 按 id 取已实现模式的记录；未实现返回 undefined */
export function getPattern(id: string): PatternRecord | undefined {
  return registry.get(id);
}

/** 已实现模式的数量 */
export const IMPLEMENTED_COUNT = registry.size;
