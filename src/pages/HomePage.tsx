import { Link } from 'react-router';
import type { CSSProperties } from 'react';
import { CATALOG, CATEGORIES, FRONTEND_TOPICS } from '../data/catalog';
import { getPattern, IMPLEMENTED_COUNT } from '../registry';
import type { Category } from '../types';
import styles from './HomePage.module.css';

const CATEGORY_COLOR: Record<Category, { color: string; soft: string }> = {
  creational: { color: 'var(--creational)', soft: 'var(--creational-soft)' },
  structural: { color: 'var(--structural)', soft: 'var(--structural-soft)' },
  behavioral: { color: 'var(--behavioral)', soft: 'var(--behavioral-soft)' },
};

const TOTAL_COUNT = CATALOG.length;

export default function HomePage() {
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
          v0.1 · 已实装 <strong>{IMPLEMENTED_COUNT}</strong> / {TOTAL_COUNT}
        </span>
      </header>

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          23 个设计模式，
          <br />
          让它们在<em>前端</em>活起来。
        </h1>
        <p className={styles.heroSub}>
          每个模式一页：一句话定义、一个生活类比、一张可悬停的结构图，
          加一个真正能动手玩的演示。中文讲解，前端视角。
        </p>
      </section>

      {CATEGORIES.map((cat) => {
        const { color, soft } = CATEGORY_COLOR[cat.key];
        const entries = CATALOG.filter((p) => p.category === cat.key);
        return (
          <section key={cat.key} className={styles.section} aria-labelledby={`h-${cat.key}`}>
            <div className={styles.sectionHead}>
              <span className={styles.dot} style={{ background: color }} aria-hidden="true" />
              <h2 className={styles.sectionTitle} id={`h-${cat.key}`}>
                {cat.nameZh}
              </h2>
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
                      <span className={styles.nameZh}>{record.meta.nameZh}</span>
                      <span className={styles.pillLive}>可动手玩</span>
                    </span>
                    <span className={styles.nameEn}>{record.meta.nameEn}</span>
                  </Link>
                ) : (
                  <div key={entry.id} className={`${styles.card} ${styles.cardStatic}`}>
                    <span className={styles.cardTop}>
                      <span className={styles.nameZh}>{entry.nameZh}</span>
                      <span className={styles.pillStatic}>即将上线</span>
                    </span>
                    <span className={styles.nameEn}>{entry.nameEn}</span>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className={styles.section} aria-labelledby="h-frontend">
        <div className={styles.sectionHead}>
          <span className={styles.dot} style={{ background: 'var(--misc)' }} aria-hidden="true" />
          <h2 className={styles.sectionTitle} id="h-frontend">
            前端专属
          </h2>
          <span className={styles.sectionEn}>Frontend</span>
        </div>
        <p className={styles.blurb}>不属于 GoF 23 人，但前端每天都在用的协作套路。规划中：</p>
        <div className={styles.topicRow}>
          {FRONTEND_TOPICS.map((topic) => (
            <span key={topic} className={styles.topic}>
              {topic}
            </span>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>设计模式图鉴 · v0.1 骨架</span>
        <span>React + Vite + TypeScript · 数据驱动，新增模式见 README</span>
      </footer>
    </div>
  );
}
