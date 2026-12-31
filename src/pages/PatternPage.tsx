import { Link, useParams } from 'react-router';
import type { CSSProperties } from 'react';
import CodeBlock from '../components/CodeBlock';
import HookPrompt from '../components/HookPrompt';
import Quiz from '../components/Quiz';
import StructureDiagram from '../components/StructureDiagram';
import { COURSE, courseNeighbors, lessonIndex } from '../data/course';
import { useProgress } from '../lib/progress';
import { getPattern } from '../registry';
import styles from './PatternPage.module.css';

const CATEGORY_STYLE: Record<string, { color: string; soft: string; nameZh: string }> = {
  creational: { color: 'var(--creational)', soft: 'var(--creational-soft)', nameZh: '创建型' },
  structural: { color: 'var(--structural)', soft: 'var(--structural-soft)', nameZh: '结构型' },
  behavioral: { color: 'var(--behavioral)', soft: 'var(--behavioral-soft)', nameZh: '行为型' },
};

export default function PatternPage() {
  const { patternId } = useParams();
  const progress = useProgress();
  const record = patternId ? getPattern(patternId) : undefined;

  if (!record) {
    return (
      <div className={styles.page}>
        <div className={styles.missing}>
          <p>这个模式还没有上线成课程。</p>
          <p style={{ marginTop: 8 }}>
            <Link to="/" className={styles.back}>
              ← 回到学习路线
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const { meta, example, Demo } = record;
  const cat = CATEGORY_STYLE[meta.category];
  const accentStyle = { '--accent': cat.color, '--accent-soft': cat.soft } as CSSProperties;

  const index = lessonIndex(meta.id);
  const { prev, next } = courseNeighbors(meta.id);
  const done = progress.completed.includes(meta.id);
  const prevMeta = prev ? getPattern(prev.id)?.meta : undefined;
  const nextMeta = next ? getPattern(next.id)?.meta : undefined;

  const kicker =
    index >= 0
      ? `第 ${index + 1} 课 / 共 ${COURSE.length} 课 · ${cat.nameZh}`
      : `${cat.nameZh} · ${meta.nameEn}`;

  return (
    <div className={styles.page} style={accentStyle}>
      <header className={styles.topbar}>
        <Link to="/" className={styles.back}>
          ← 学习路线
        </Link>
        <span className={styles.topRight}>
          <span className={styles.kicker}>
            <span className={styles.kickerDot} aria-hidden="true" />
            {kicker}
          </span>
          {done ? <span className={styles.doneBadge}>✓ 已学完</span> : null}
        </span>
      </header>

      <article>
        <header className={styles.head}>
          <h1 className={styles.title}>
            {meta.nameZh}
            <span className={styles.titleEn}>{meta.nameEn}</span>
          </h1>
          <p className={styles.tagline}>{meta.tagline}</p>
        </header>

        <div className={styles.hookBox}>
          <HookPrompt hook={meta.hook} />
        </div>

        <section className={styles.section} aria-labelledby="s-analogy">
          <h2 className={styles.sectionTitle} id="s-analogy">
            它是什么 · 生活类比
          </h2>
          <aside className={styles.analogy}>
            <p className={styles.analogyScene}>生活类比 · {meta.analogy.scene}</p>
            <p className={styles.analogyBody}>{meta.analogy.body}</p>
          </aside>
        </section>

        <section className={styles.section} aria-labelledby="s-problem">
          <h2 className={styles.sectionTitle} id="s-problem">
            解决什么问题
          </h2>
          <p className={styles.prose}>{meta.problem}</p>
          <div className={styles.prosCons}>
            <div className={styles.listCard}>
              <h3 className={`${styles.listTitle} ${styles.listTitleUse}`}>何时用</h3>
              <ul className={styles.listUse}>
                {meta.useWhen.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.listCard}>
              <h3 className={`${styles.listTitle} ${styles.listTitleAvoid}`}>何时别用</h3>
              <ul className={styles.listAvoid}>
                {meta.avoidWhen.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-diagram">
          <h2 className={styles.sectionTitle} id="s-diagram">
            角色与结构
          </h2>
          <div className={styles.diagramBox}>
            <StructureDiagram diagram={meta.diagram} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-demo">
          <h2 className={styles.sectionTitle} id="s-demo">
            交互演示
          </h2>
          <div className={styles.demoBox}>
            <p className={styles.demoHint}>就一个玩法：亲手试，观察结果。</p>
            <Demo />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-code">
          <h2 className={styles.sectionTitle} id="s-code">
            代码示例
          </h2>
          <div className={styles.codeStack}>
            <h3 className={styles.codeTitle}>TypeScript 最小实现</h3>
            <CodeBlock code={example.minimal} caption="能跑的最小骨架" />
            <h3 className={styles.codeTitle}>{meta.frontendExample.title}</h3>
            <p className={styles.prose} style={{ marginBottom: 8 }}>
              {meta.frontendExample.description}
            </p>
            <CodeBlock code={example.frontend} caption="前端真实场景" />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-eco">
          <h2 className={styles.sectionTitle} id="s-eco">
            前端生态里的它
          </h2>
          <div className={styles.eco}>
            <div className={styles.ecoRow}>
              <span className={styles.ecoKey}>浏览器</span>
              <p className={styles.ecoBody}>{meta.ecosystem.browser}</p>
            </div>
            <div className={styles.ecoRow}>
              <span className={styles.ecoKey}>React</span>
              <p className={styles.ecoBody}>{meta.ecosystem.react}</p>
            </div>
            <div className={styles.ecoRow}>
              <span className={styles.ecoKey}>Vue</span>
              <p className={styles.ecoBody}>{meta.ecosystem.vue}</p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-related">
          <h2 className={styles.sectionTitle} id="s-related">
            相关模式 · 别混淆
          </h2>
          <div className={styles.related}>
            {meta.related.map((rel) => (
              <div key={rel.name} className={styles.relatedRow}>
                <span className={styles.relatedName}>{rel.name}</span>
                <p className={styles.relatedNote}>{rel.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-takeaway">
          <h2 className={styles.sectionTitle} id="s-takeaway">
            学完带走一句话
          </h2>
          <div className={styles.takeaway}>
            <p className={styles.takeawayLabel}>把这一课装进口袋</p>
            <p className={styles.takeawayText}>{meta.takeaway}</p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s-quiz">
          <h2 className={styles.sectionTitle} id="s-quiz">
            学完自测
          </h2>
          <p className={styles.quizHint}>
            选出正确答案才能锁定；全部答对，这一课就记为「已学完」。
          </p>
          <Quiz key={meta.id} lessonId={meta.id} questions={meta.quiz} />
        </section>
      </article>

      <nav className={styles.lessonNav} aria-label="课程导航">
        {prev && prevMeta ? (
          <Link to={`/${prev.category}/${prev.id}`} className={`${styles.navCard} ${styles.navPrev}`}>
            <span className={styles.navDir}>← 上一课</span>
            <span className={styles.navTitle}>{prevMeta.nameZh}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && nextMeta ? (
          <Link to={`/${next.category}/${next.id}`} className={`${styles.navCard} ${styles.navNext}`}>
            <span className={styles.navDir}>下一课 →</span>
            <span className={styles.navTitle}>{nextMeta.nameZh}</span>
          </Link>
        ) : (
          <Link to="/" className={`${styles.navCard} ${styles.navNext}`}>
            <span className={styles.navDir}>这是最后一课</span>
            <span className={styles.navTitle}>回到学习路线看总进度</span>
          </Link>
        )}
      </nav>

      <p className={styles.footBack}>
        <Link to="/">← 回到学习路线</Link>
      </p>
    </div>
  );
}
