import type { Category } from '../types';

export interface CourseLesson {
  /** 与 catalog / 模式目录的 id 一致 */
  id: string;
  category: Category;
  /** 这一课要学会的一句话目标（首页课程列表展示） */
  goal: string;
}

/**
 * 学习路线：数组顺序就是上课顺序，由浅入深。
 * 这里只登记「先上哪几课」；课程内容在 src/patterns/<分类>/<id>/ 里。
 */
export const COURSE: CourseLesson[] = [
  {
    id: 'strategy',
    category: 'behavioral',
    goal: '把会变的一族做法抽成可替换的策略，让又长又脆的 if/else 消失。',
  },
  {
    id: 'factory-method',
    category: 'creational',
    goal: '把「new 哪个具体类」交给工厂决定，调用方只认产品接口。',
  },
  {
    id: 'singleton',
    category: 'creational',
    goal: '让全局资源只有一个实例，也想清楚什么时候不该用它。',
  },
  {
    id: 'adapter',
    category: 'structural',
    goal: '用一层翻译，让接口对不上的两边合作起来——两边都不用改。',
  },
  {
    id: 'decorator',
    category: 'structural',
    goal: '不改原对象，把可选的功能一层层套上去。',
  },
  {
    id: 'observer',
    category: 'behavioral',
    goal: '一对多地通知变化，让发布者和订阅者互不认识。',
  },
  {
    id: 'chain-of-responsibility',
    category: 'behavioral',
    goal: '把多个处理器串成链，请求沿链传递，直到有人把它处理掉。',
  },
];

/** 该课在路线中的下标（从 0 开始）；不在路线里返回 -1 */
export function lessonIndex(id: string): number {
  return COURSE.findIndex((lesson) => lesson.id === id);
}

/** 该课的上一课 / 下一课 */
export function courseNeighbors(id: string): {
  prev?: CourseLesson;
  next?: CourseLesson;
} {
  const i = lessonIndex(id);
  if (i === -1) return {};
  return { prev: COURSE[i - 1], next: COURSE[i + 1] };
}
