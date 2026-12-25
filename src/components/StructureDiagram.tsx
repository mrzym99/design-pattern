import { useId, useState } from 'react';
import type { DiagramData, DiagramNode } from '../types';
import styles from './StructureDiagram.module.css';

interface Props {
  diagram: DiagramData;
}

const PAD_X = 18;
const PAD_Y = 20;
const ROW_GAP = 76;
const NODE_H = 54;
const COL_GAP = 26;
const MIN_W = 104;
/** 画布最小宽度：窄内容（如两层竖排）不至于缩成一坨 */
const MIN_CANVAS = 560;

/** 估算节点宽度：CJK 字符按 13.5px、其余按 8px 计 */
function estimateWidth(node: DiagramNode): number {
  let w = 0;
  for (const ch of node.label) {
    w += /[⺀-鿿豈-﫿＀-｠]/.test(ch) ? 13.5 : 8;
  }
  if (node.stereotype) {
    w = Math.max(w, node.stereotype.length * 6.2);
  }
  return Math.max(MIN_W, Math.ceil(w) + 32);
}

interface PlacedNode extends DiagramNode {
  x: number;
  y: number;
  w: number;
}

function layout(data: DiagramData): { nodes: Map<string, PlacedNode>; width: number; height: number } {
  const rows = data.layers.map((row) =>
    row.map((id) => {
      const node = data.nodes.find((n) => n.id === id);
      if (!node) throw new Error(`[diagram] 图中引用了不存在的角色 ${id}`);
      return { node, w: estimateWidth(node) };
    }),
  );

  const width =
    Math.max(
      MIN_CANVAS,
      Math.max(...rows.map((row) => row.reduce((sum, n) => sum + n.w, 0) + COL_GAP * (row.length - 1))) +
        PAD_X * 2,
    );
  const height = PAD_Y * 2 + rows.length * NODE_H + (rows.length - 1) * ROW_GAP;

  const placed = new Map<string, PlacedNode>();
  rows.forEach((row, r) => {
    const rowWidth = row.reduce((sum, n) => sum + n.w, 0) + COL_GAP * (row.length - 1);
    let x = (width - rowWidth) / 2;
    const y = PAD_Y + r * (NODE_H + ROW_GAP);
    for (const { node, w } of row) {
      placed.set(node.id, { ...node, x, y, w });
      x += w + COL_GAP;
    }
  });

  return { nodes: placed, width, height };
}

export default function StructureDiagram({ diagram }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const clipId = useId();
  const { nodes, width, height } = layout(diagram);

  const active = activeId !== null ? nodes.get(activeId) : undefined;

  return (
    <div>
      <svg
        className={styles.diagram}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="group"
        aria-label="模式结构图"
      >
        <defs>
          <marker id={`${clipId}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#a8a29e" />
          </marker>
        </defs>

        {/* 连线画在节点下层 */}
        {diagram.edges.map((edge) => {
          const from = nodes.get(edge.from);
          const to = nodes.get(edge.to);
          if (!from || !to) return null;
          const fromRow = diagram.layers.findIndex((row) => row.includes(edge.from));
          const toRow = diagram.layers.findIndex((row) => row.includes(edge.to));
          const downward = toRow > fromRow;
          const x1 = from.x + from.w / 2;
          const y1 = downward ? from.y + NODE_H : from.y;
          const x2 = to.x + to.w / 2;
          const y2 = downward ? to.y : to.y + NODE_H;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={`${edge.from}->${edge.to}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={`${styles.edge} ${edge.style === 'dashed' ? styles.edgeDashed : ''}`}
                markerEnd={`url(#${clipId}-arrow)`}
              />
              {edge.label ? (
                <text className={styles.edgeLabel} x={mx} y={my - 6} textAnchor="middle">
                  {edge.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {[...nodes.values()].map((node) => (
          <g
            key={node.id}
            className={`${styles.node} ${activeId === node.id ? styles.nodeActive : ''}`}
            tabIndex={0}
            aria-label={`${node.label}${node.stereotype ? ` ${node.stereotype}` : ''}：${node.responsibility}`}
            onMouseEnter={() => setActiveId(node.id)}
            onMouseLeave={() => setActiveId(null)}
            onFocus={() => setActiveId(node.id)}
            onBlur={() => setActiveId(null)}
            // 最后一层的节点更靠近图底边，焦点圈可能被裁掉，留出边距
            style={{ overflow: 'visible' }}
          >
            <rect className={styles.nodeRect} x={node.x} y={node.y} width={node.w} height={NODE_H} rx={10} />
            {node.stereotype ? (
              <text className={styles.nodeStereotype} x={node.x + node.w / 2} y={node.y + 19} textAnchor="middle">
                {node.stereotype}
              </text>
            ) : null}
            <text
              className={styles.nodeLabel}
              x={node.x + node.w / 2}
              y={node.stereotype ? node.y + 37 : node.y + NODE_H / 2 + 5}
              textAnchor="middle"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      <p className={styles.caption} aria-live="polite">
        {active ? (
          <>
            <strong>{active.label}</strong> — {active.responsibility}
          </>
        ) : (
          <>悬停或用 Tab 聚焦任一角色，查看它的职责。</>
        )}
      </p>
    </div>
  );
}
