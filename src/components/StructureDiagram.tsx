import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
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
const NODE_RADIUS = 12;
/** 气泡与节点之间的间距 */
const POP_GAP = 10;
/** 气泡离画布左右边缘的最小距离 */
const POP_EDGE_PAD = 6;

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

/** 按 stereotype 区分节点类型：接口用强调色浅底，抽象类用强调色描边，具体类保持中性 */
function kindOf(node: DiagramNode): 'interface' | 'abstract' | 'plain' {
  const s = node.stereotype ?? '';
  // 「主题 / 观察者」这类中文刻板印象也是角色接口，和 «interface» 同样处理
  if (s.includes('interface') || s.includes('主题') || s.includes('观察者')) return 'interface';
  if (s.includes('abstract')) return 'abstract';
  return 'plain';
}

interface PopState {
  left: number;
  top: number;
  below: boolean;
  caret: number;
}

export default function StructureDiagram({ diagram }: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = hoverId ?? pinnedId;

  const clipId = useId();
  const popId = `${clipId}-pop`;
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pop, setPop] = useState<PopState | null>(null);

  const { nodes, width, height } = useMemo(() => layout(diagram), [diagram]);
  const active = activeId !== null ? nodes.get(activeId) : undefined;

  // 点击画布外或按 Esc，收起钉住的气泡
  useEffect(() => {
    if (pinnedId === null) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setPinnedId(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPinnedId(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [pinnedId]);

  // 窄屏画布可以横向滚动时，默认把图居中显示
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2;
  }, [width]);

  // 气泡跟随节点：优先放在节点上方，顶部放不下时改放下方；水平方向夹在画布内
  useLayoutEffect(() => {
    const node = activeId !== null ? nodes.get(activeId) : undefined;
    const svg = svgRef.current;
    const root = rootRef.current;
    const el = popRef.current;
    if (!node || !svg || !root || !el) {
      setPop(null);
      return;
    }
    const svgRect = svg.getBoundingClientRect();
    const rootRect = root.getBoundingClientRect();
    if (svgRect.width === 0) return;
    const scale = svgRect.width / width;
    const anchorX = svgRect.left - rootRect.left + (node.x + node.w / 2) * scale;
    const nodeTop = svgRect.top - rootRect.top + node.y * scale;
    const nodeBottom = nodeTop + NODE_H * scale;
    const pw = el.offsetWidth;
    const ph = el.offsetHeight;
    let left = anchorX - pw / 2;
    left = Math.min(Math.max(left, POP_EDGE_PAD), Math.max(POP_EDGE_PAD, rootRect.width - pw - POP_EDGE_PAD));
    const below = nodeTop - POP_GAP - ph < 0;
    const top = below ? nodeBottom + POP_GAP : nodeTop - POP_GAP - ph;
    const caret = Math.min(Math.max(anchorX - left, 14), Math.max(14, pw - 14));
    setPop({ left, top, below, caret });
  }, [activeId, nodes, width, height]);

  const popStyle = pop
    ? ({ left: pop.left, top: pop.top, '--caret': `${pop.caret}px` } as CSSProperties)
    : undefined;

  return (
    <div className={styles.root} ref={rootRef} style={{ maxWidth: width }}>
      <div className={styles.canvas} ref={canvasRef}>
        <svg
          ref={svgRef}
          className={styles.diagram}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label="模式结构图"
        >
          <defs>
            <marker
              id={`${clipId}-arrow`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7.5"
              markerHeight="7.5"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className={styles.arrow} />
            </marker>
            <marker
              id={`${clipId}-arrow-dash`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7.5"
              markerHeight="7.5"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className={styles.arrowDash} />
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
            // 同一对节点存在反向连线时（如「next →」与「实现」），两条线重合，
            // 把标签各自挪到靠近出发节点的一侧，避免叠在一起
            const hasReverse = diagram.edges.some((e) => e.from === edge.to && e.to === edge.from);
            const t = hasReverse ? 0.3 : 0.5;
            const lx = x1 + (x2 - x1) * t;
            const ly = y1 + (y2 - y1) * t;
            const dashed = edge.style === 'dashed';
            return (
              <g key={`${edge.from}->${edge.to}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className={`${styles.edge} ${dashed ? styles.edgeDashed : ''}`}
                  markerEnd={`url(#${clipId}-${dashed ? 'arrow-dash' : 'arrow'})`}
                />
                {edge.label ? (
                  <text className={styles.edgeLabel} x={lx} y={ly - 6} textAnchor="middle">
                    {edge.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {[...nodes.values()].map((node) => {
            const kind = kindOf(node);
            const isActive = activeId === node.id;
            const cls = [
              styles.node,
              kind === 'interface' ? styles.nodeInterface : '',
              kind === 'abstract' ? styles.nodeAbstract : '',
              isActive ? styles.nodeActive : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <g
                key={node.id}
                className={cls}
                tabIndex={0}
                aria-label={`${node.label}${node.stereotype ? ` ${node.stereotype}` : ''}：${node.responsibility}`}
                aria-describedby={isActive ? popId : undefined}
                onMouseEnter={() => setHoverId(node.id)}
                onMouseLeave={() => setHoverId((cur) => (cur === node.id ? null : cur))}
                onFocus={() => setHoverId(node.id)}
                onBlur={() => setHoverId((cur) => (cur === node.id ? null : cur))}
                onClick={(e) => {
                  if (pinnedId === node.id) {
                    setPinnedId(null);
                    e.currentTarget.blur();
                  } else {
                    setPinnedId(node.id);
                  }
                }}
              >
                <rect
                  className={styles.nodeHalo}
                  x={node.x - 4}
                  y={node.y - 4}
                  width={node.w + 8}
                  height={NODE_H + 8}
                  rx={NODE_RADIUS + 4}
                />
                <rect
                  className={styles.nodeRect}
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={NODE_H}
                  rx={NODE_RADIUS}
                />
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
            );
          })}
        </svg>
      </div>

      {active ? (
        <div
          ref={popRef}
          id={popId}
          role="tooltip"
          className={`${styles.popover} ${pop ? (pop.below ? styles.popBelow : styles.popAbove) : styles.popMeasuring}`}
          style={popStyle}
        >
          <div className={styles.popHead}>
            <span className={styles.popTitle}>{active.label}</span>
            {active.stereotype ? <span className={styles.popStereo}>{active.stereotype}</span> : null}
          </div>
          <p className={styles.popBody}>{active.responsibility}</p>
        </div>
      ) : null}

      <p className={styles.hint}>
        悬停、点击或用 Tab 聚焦任一角色，查看它的职责
        <span className={styles.slideHint}>（图较宽，可左右滑动）</span>
      </p>
    </div>
  );
}
