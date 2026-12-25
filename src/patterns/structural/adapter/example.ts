import type { PatternExample } from '../../../types';

export const patternExample: PatternExample = {
  minimal: `interface Target {                 // 调用方期待的接口
  getUser(): { name: string; level: number };
}

class LegacyHrSystem {              // Adaptee：改不动的老系统
  fetchXml(): string {
    return '<user><name>张小工</name><grade>P5</grade></user>';
  }
}

class UserAdapter implements Target {   // Adapter：实现目标接口
  constructor(private adaptee: LegacyHrSystem) {}

  getUser(): { name: string; level: number } {
    const xml = this.adaptee.fetchXml();
    const pick = (tag: string) =>
      new RegExp(\`<\${tag}>([^<]*)</\${tag}>\`).exec(xml)?.[1] ?? '';
    return { name: pick('name'), level: Number(pick('grade').slice(1)) };
  }
}

// 调用方只认识 Target，不知道底下是个 XML 老古董：
const user = new UserAdapter(new LegacyHrSystem()).getUser();`,

  frontend: `// api/user.ts —— 各数据源各自的适配函数，产出同一个 UserView
interface UserView {
  name: string;
  title: string;
  level: number;
}

function adaptRest(raw: {
  code: number;
  data: { name: string; title: string; level: number };
}): UserView {
  return raw.data;
}

function adaptLegacyXml(xml: string): UserView {
  const pick = (tag: string) =>
    new RegExp(\`<\${tag}>([^<]*)</\${tag}>\`).exec(xml)?.[1] ?? '';
  return {
    name: pick('full_name'),
    title: pick('job_title'),
    level: Number(pick('grade').replace(/\\D/g, '')),
  };
}

// 页面/Store 里永远是同一行，数据源随便换：
// const user = adaptRest(await res.json());
// const user = adaptLegacyXml(await legacyRes.text());`,
};
