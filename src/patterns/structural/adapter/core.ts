/** 适配器模式核心逻辑（与 UI 无关，可单测） */

/** 调用方唯一认识的视图模型 */
export interface UserView {
  name: string;
  title: string;
  /** 统一后的数字职级 */
  level: number;
}

export interface UserAdapter {
  id: string;
  label: string;
  /** 原始返回（多行字符串，用于展示「数据源长什么样」） */
  raw: string;
  /** 适配动作：把各自的形状翻译成 UserView */
  adapt(): UserView;
}

/* ---------- 三个改不动的数据源（Adaptee） ---------- */

class LegacyHrSystem {
  fetchXml(): string {
    return '<user><full_name>张小工</full_name><job_title>前端工程师</job_title><grade>P5</grade></user>';
  }
}

interface RestPayload {
  code: number;
  data: { name: string; title: string; level: number };
}

class RestApiSource {
  fetchJson(): RestPayload {
    return { code: 0, data: { name: '张小工', title: '前端工程师', level: 5 } };
  }
}

interface MockPayload {
  profile: { displayName: string; position: string; band: string };
}

class MockUserStore {
  load(): MockPayload {
    return { profile: { displayName: '张小工', position: '前端工程师', band: 'L5' } };
  }
}

/* ---------- 三个适配器：各自翻译，产出同一个 UserView ---------- */

function pickTag(xml: string, tag: string): string {
  return new RegExp(`<${tag}>([^<]*)</${tag}>`).exec(xml)?.[1] ?? '';
}

function gradeToLevel(band: string): number {
  const n = Number(band.replace(/\D/g, ''));
  return Number.isNaN(n) ? 0 : n;
}

class LegacyXmlAdapter implements UserAdapter {
  id = 'legacy-xml';
  label = '老系统 XML';
  private source = new LegacyHrSystem();
  raw: string;

  constructor() {
    this.raw = this.source.fetchXml().replace(/></g, '>\n<');
  }

  adapt(): UserView {
    const xml = this.source.fetchXml();
    return {
      name: pickTag(xml, 'full_name'),
      title: pickTag(xml, 'job_title'),
      level: gradeToLevel(pickTag(xml, 'grade')),
    };
  }
}

class RestAdapter implements UserAdapter {
  id = 'rest';
  label = 'REST 接口';
  private source = new RestApiSource();
  raw: string;

  constructor() {
    this.raw = JSON.stringify(this.source.fetchJson(), null, 2);
  }

  adapt(): UserView {
    const payload = this.source.fetchJson();
    return { ...payload.data };
  }
}

class MockAdapter implements UserAdapter {
  id = 'mock';
  label = '本地 Mock';
  private source = new MockUserStore();
  raw: string;

  constructor() {
    this.raw = JSON.stringify(this.source.load(), null, 2);
  }

  adapt(): UserView {
    const { displayName, position, band } = this.source.load().profile;
    return { name: displayName, title: position, level: gradeToLevel(band) };
  }
}

export const USER_ADAPTERS: UserAdapter[] = [
  new LegacyXmlAdapter(),
  new RestAdapter(),
  new MockAdapter(),
];
