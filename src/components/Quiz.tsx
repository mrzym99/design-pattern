import { useEffect, useState } from 'react';
import type { QuizQuestion } from '../types';
import { markLessonComplete, useProgress } from '../lib/progress';
import styles from './Quiz.module.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

interface Props {
  lessonId: string;
  questions: QuizQuestion[];
}

/**
 * 学完自测：每题选出正确答案才锁定，答错可重选。
 * 全部答对 → 把本课记为已学完（写入 localStorage 进度）。
 */
export default function Quiz({ lessonId, questions }: Props) {
  const progress = useProgress();
  const [picks, setPicks] = useState<Record<string, number>>({});

  const solved = questions.filter((q) => picks[q.id] === q.answer).length;
  const allSolved = questions.length > 0 && solved === questions.length;
  const wasDone = progress.completed.includes(lessonId);

  useEffect(() => {
    if (allSolved) markLessonComplete(lessonId);
  }, [allSolved, lessonId]);

  const pick = (q: QuizQuestion, index: number) => {
    if (picks[q.id] === q.answer) return; // 已答对，锁定
    setPicks((prev) => ({ ...prev, [q.id]: index }));
  };

  const retry = (id: string) => {
    setPicks((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <div className={styles.quiz}>
      <div className={styles.statusRow}>
        <span className={styles.score}>
          已答对 <strong>{solved}</strong> / {questions.length}
        </span>
        {allSolved ? (
          <span className={styles.donePill}>✓ 本课完成</span>
        ) : wasDone ? (
          <span className={styles.prevDone}>本课之前已学完，可以再测一遍</span>
        ) : null}
      </div>

      <ol className={styles.list}>
        {questions.map((q, qi) => {
          const picked = picks[q.id];
          const isSolved = picked === q.answer;
          const isWrong = picked !== undefined && !isSolved;

          return (
            <li key={q.id} className={styles.item}>
              <p className={styles.question}>
                <span className={styles.qNum}>{qi + 1}</span>
                <span>{q.question}</span>
              </p>

              <div className={styles.options} role="group" aria-label={`第 ${qi + 1} 题选项`}>
                {q.options.map((opt, oi) => {
                  const chosen = picked === oi;
                  const reveal = isWrong && oi === q.answer;
                  const cls = [
                    styles.option,
                    chosen && isSolved ? styles.optCorrect : '',
                    chosen && isWrong ? styles.optWrong : '',
                    reveal ? styles.optReveal : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      disabled={isSolved}
                      aria-pressed={chosen}
                      onClick={() => pick(q, oi)}
                    >
                      <span className={styles.letter}>{LETTERS[oi] ?? oi + 1}</span>
                      <span className={styles.optText}>{opt}</span>
                      {chosen && isSolved ? (
                        <span className={styles.mark} aria-hidden="true">
                          ✓
                        </span>
                      ) : null}
                      {chosen && isWrong ? (
                        <span className={styles.mark} aria-hidden="true">
                          ✗
                        </span>
                      ) : null}
                      {reveal ? <span className={styles.revealTag}>正确答案</span> : null}
                    </button>
                  );
                })}
              </div>

              {picked !== undefined ? (
                <div
                  className={isSolved ? styles.explainOk : styles.explainBad}
                  role="status"
                >
                  <p className={styles.explainTitle}>{isSolved ? '✓ 答对了' : '✗ 还不对'}</p>
                  <p className={styles.explainBody}>{q.explanation}</p>
                  {isWrong ? (
                    <button type="button" className={styles.retry} onClick={() => retry(q.id)}>
                      再选一次
                    </button>
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {allSolved ? (
        <p className={styles.finishNote}>
          全部答对，本课已记为学完。可以点下方「下一课」继续，或回到学习路线看看总进度。
        </p>
      ) : null}
    </div>
  );
}
