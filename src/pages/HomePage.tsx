import { Link } from 'react-router';
import type { CSSProperties } from 'react';
import { CATALOG, CATEGORIES } from '../data/catalog';
import { COURSE } from '../data/course';
import { resetProgress, useProgress } from '../lib/progress';
import { getPattern, IMPLEMENTED_COUNT } from '../registry';
import type { Category } from '../types';
import styles from './HomePage.module.css';

const CATEGORY_COLOR: Record<Category, { color: string; soft: string }> = {
  creational: { color: 'var(--creational)', soft: 'var(--creational-soft)' },
  structural: { color: 'var(--structural)', soft: 'var(--structural-soft)' },
  behavioral: { color: 'var(--behavioral)', soft: 'var(--behavioral-soft)' },
};

const CATEGORY_NAME: Record<Category, string> = {
  creational: '创建型',
  structural: '结构型',
  behavioral: '行为型',
};

function nameZhOf(id: string): string {
  return CATALOG.find((entry) => entry.id === id)?.nameZh ?? id;
}

export default function HomePage() {
  const progress = useProgress();
  const completed = new Set(progress.completed);

  const total = COURSE.length;
  const doneCount = COURSE.filter((lesson) => completed.has(lesson.id)).length;
  const allDone = doneCount === total;
  const nextLesson = COURSE.find((lesson) => !completed.has(lesson.id));
  const nextIndex = nextLesson ? COURSE.indexOf(nextLesson) : -1;
  const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  const handleReset = () => {
    if (window.confirm('确定清空学习进度吗？已学完的课程会全部变回未开始。')) {
      resetProgress();
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className={styles.brandName}>设计模式图鉴</span>
        </div>
        <span className={styles.progress}>
          已学完 <strong>{doneCount}</strong> / {total} 课
        </span>
      </header>

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          {total} 节课，
          <br />
          按顺序把设计模式<em>学会</em>。
        </h1>
        <p className={styles.heroSub}>
          每节课都一样：先想一个问题、听一个生活类比、亲手玩一个演示，
          最后做几道自测题检验自己是不是真懂了。答对自测，这一课才算学完。
        </p>

        <div className={styles.heroAction}>
          {nextLesson ? (
            <Link
              to={`/${nextLesson.category}/${nextLesson.id}`}
              className={styles.cta}
            >
              {doneCount === 0 ? '从第 1 课开始' : `继续学习 · 第 ${nextIndex + 1} 课`}
            </Link>
          ) : (
            <Link
              to={`/${COURSE[0].category}/${COURSE[0].id}`}
              className={styles.cta}
            >
              {total} 课全部学完，从第 1 课复习
            </Link>
          )}
          {nextLesson ? (
            <span className={styles.nextName}>
              下一课：{nameZhOf(nextLesson.id)}
            </span>
          ) : null}
        </div>

        <div className={styles.barRow}>
          <div
            className={styles.bar}
            role="progressbar"
            aria-label="学习进度"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={doneCount}
          >
            <span className={styles.barFill} style={{ width: `${pct}%` }} />
          </div>
          <span className={styles.barText}>
            {doneCount} / {total}
          </span>
          {doneCount > 0 ? (
            <button type="button" className={styles.resetBtn} onClick={handleReset}>
              重置进度
            </button>
          ) : null}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="h-course">
        <div className={styles.sectionHead}>
          <span className={styles.dot} style={{ background: 'var(--ink)' }} aria-hidden="true" />
          <h2 className={styles.sectionTitle} id="h-course">
            学习路线
          </h2>
          <span className={styles.sectionEn}>Course</span>
        </div>
        <p className={styles.blurb}>
          按顺序学效果最好：每一课都会用到前面已经熟悉的概念。
          {allDone ? ' 你已经全部学完，可以随时回头复习。' : ''}
        </p>

        <ol className={styles.course}>
          {COURSE.map((lesson, i) => {
            const record = getPattern(lesson.id);
            const { color, soft } = CATEGORY_COLOR[lesson.category];
            const state: 'done' | 'next' | 'todo' = completed.has(lesson.id)
              ? 'done'
              : lesson.id === nextLesson?.id
                ? 'next'
                : 'todo';
            const accentStyle = {
              '--card-accent': color,
              '--card-accent-soft': soft,
            } as CSSProperties;

            const body = (
              <>
                <span className={styles.lessonNum} aria-hidden="true">
                  {state === 'done' ? '✓' : String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.lessonMain}>
                  <span className={styles.lessonHead}>
                    <span className={styles.nameZh}>{nameZhOf(lesson.id)}</span>
                    <span className={styles.nameEn}>
                      {CATALOG.find((entry) => entry.id === lesson.id)?.nameEn ?? ''}
                    </span>
                    <span className={styles.lessonCat}>{CATEGORY_NAME[lesson.category]}</span>
                  </span>
                  <span className={styles.lessonGoal}>{lesson.goal}</span>
                </span>
                <span className={`${styles.lessonState} ${styles[`state_${state}`]}`}>
                  {state === 'done'
                    ? '已学完'
                    : state === 'next'
                      ? doneCount === 0
                        ? '从这里开始'
                        : '下一课'
                      : '未开始'}
                </span>
              </>
            );

            const stateClass =
              state === 'done'
                ? styles.lessonDone
                : state === 'next'
                  ? styles.lessonNext
                  : styles.lessonDisabled;
            const cls = `${styles.lesson} ${stateClass}`;

            return (
              <li key={lesson.id}>
                {record ? (
                  <Link
                    to={`/${lesson.category}/${lesson.id}`}
                    className={cls}
                    style={accentStyle}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={cls} style={accentStyle} aria-disabled="true">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <details className={styles.atlas}>
        <summary className={styles.atlasSummary}>
          <span className={styles.atlasTitle}>
            <span className={styles.atlasArrow} aria-hidden="true">
              ▸
            </span>
            附：GoF 23 个模式全表（按分类查阅）
          </span>
          <span className={styles.atlasHint}>已上线 {IMPLEMENTED_COUNT} / {CATALOG.length}</span>
        </summary>

        <div className={styles.atlasBody}>
          {CATEGORIES.map((cat) => {
            const { color, soft } = CATEGORY_COLOR[cat.key];
            const entries = CATALOG.filter((p) => p.category === cat.key);
            return (
              <section
                key={cat.key}
                className={styles.section}
                aria-labelledby={`h-${cat.key}`}
              >
                <div className={styles.sectionHead}>
                  <span
                    className={styles.dot}
                    style={{ background: color }}
                    aria-hidden="true"
                  />
                  <h3 className={styles.sectionTitle} id={`h-${cat.key}`}>
                    {cat.nameZh}
                  </h3>
                  <span className={styles.sectionEn}>{cat.nameEn}</span>
                </div>
                <p className={styles.blurb}>{cat.blurb}</p>
                <div className={styles.grid}>
                  {entries.map((entry) => {
                    const record = getPattern(entry.id);
                    const accentStyle = {
                      '--card-accent': color,
                      '--card-accent-soft': soft,
                    } as CSSProperties;
                    return record ? (
                      <Link
                        key={entry.id}
                        to={`/${entry.category}/${entry.id}`}
                        className={`${styles.card} ${styles.cardLive}`}
                        style={accentStyle}
                      >
                        <span className={styles.cardTop}>
                          <span className={styles.nameZh}>{entry.nameZh}</span>
                          <span className={styles.pillLive}>已上线</span>
                        </span>
                        <span className={styles.nameEn}>{entry.nameEn}</span>
                      </Link>
                    ) : (
                      <div key={entry.id} className={`${styles.card} ${styles.cardStatic}`}>
                        <span className={styles.cardTop}>
                          <span className={styles.nameZh}>{entry.nameZh}</span>
                          <span className={styles.pillStatic}>待上线</span>
                        </span>
                        <span className={styles.nameEn}>{entry.nameEn}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </details>

      <footer className={styles.footer}>
        <span>设计模式图鉴 · {total} 课入门</span>
        <span>学习进度只保存在当前浏览器 · React + Vite + TypeScript</span>
      </footer>
    </div>
  );
}
