import React from "react";

/**
 * Hand-drawn SVG parts in the style of the EidonCore explainer videos.
 * Every wobble comes from a seed, so server and browser draw the same line.
 */
export const INK = "#1B1F3B";
export const INDIGO = "#4F46E5";
export const YELLOW = "#FFD84D";
export const ORANGE = "#FDAE61";
export const RED = "#E5383B";
export const PAPER = "#FBFAF6";
const SKIN = "#F9D5B8";
const HAIR = "#4A2E1F";

function random(seed: number) {
  let s = seed * 7919 + 17;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647 - 0.5;
  };
}

const f = (n: number) => n.toFixed(1);

export function linePath(points: Array<[number, number]>, seed = 1, wobble = 3) {
  const r = random(seed);
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${f(x)} ${f(y)}`;
      const [px, py] = points[i - 1];
      return `Q${f((px + x) / 2 + r() * wobble)} ${f((py + y) / 2 + r() * wobble)} ${f(x)} ${f(y)}`;
    })
    .join("");
}

function ellipsePath(cx: number, cy: number, rx: number, ry: number, seed: number) {
  const r = random(seed);
  const n = 9;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + r() * 0.07;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const mid = (a: number[], b: number[]) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
  return (
    `M${mid(pts[n - 1], pts[0])}` +
    pts.map((p, i) => `Q${f(p[0])} ${f(p[1])} ${mid(p, pts[(i + 1) % n])}`).join("") +
    "Z"
  );
}

type Shape = {
  seed?: number;
  fill?: string;
  stroke?: string;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
};

export function Line({
  points,
  seed,
  stroke = INK,
  width = 3,
  wobble,
  fill = "none",
  className,
  style,
}: Shape & { points: Array<[number, number]>; wobble?: number }) {
  return (
    <path
      d={linePath(points, seed, wobble)}
      pathLength={1}
      fill={fill}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    />
  );
}

export function Box({
  x,
  y,
  w,
  h,
  seed = 1,
  fill = "#FFFFFF",
  stroke = INK,
  width = 3,
}: Shape & { x: number; y: number; w: number; h: number }) {
  const r = random(seed + 40);
  const j = () => r() * 4;
  const corners: Array<[number, number]> = [
    [x + j(), y + j()],
    [x + w + j(), y + j()],
    [x + w + j(), y + h + j()],
    [x + j(), y + h + j()],
  ];
  return (
    <path
      d={linePath([...corners, corners[0]], seed, 5) + "Z"}
      fill={fill}
      stroke={stroke}
      strokeWidth={width}
      strokeLinejoin="round"
    />
  );
}

export function Blob({
  cx,
  cy,
  rx,
  ry = rx,
  seed = 1,
  fill = "#FFFFFF",
  stroke = INK,
  width = 3,
}: Shape & { cx: number; cy: number; rx: number; ry?: number }) {
  return <path d={ellipsePath(cx, cy, rx * 1.06, ry * 1.06, seed)} fill={fill} stroke={stroke} strokeWidth={width} />;
}

export function Text({
  x,
  y,
  size = 26,
  fill = INK,
  anchor = "middle",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  children: React.ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor}>
      {children}
    </text>
  );
}

export function Coin({ x, y, r = 14, seed = 1, label = "$" }: { x: number; y: number; r?: number; seed?: number; label?: string }) {
  return (
    <g>
      <Blob cx={x} cy={y} rx={r} seed={seed} fill={YELLOW} width={2.5} />
      <Text x={x} y={y + r * 0.45} size={r * 1.35}>
        {label}
      </Text>
    </g>
  );
}

/** A figure about 100 units tall, standing on (x, y). */
export function Person({
  x,
  y,
  scale = 1,
  shirt = INDIGO,
  bun = false,
  worried = false,
  wave = false,
  seed = 1,
}: {
  x: number;
  y: number;
  scale?: number;
  shirt?: string;
  bun?: boolean;
  worried?: boolean;
  wave?: boolean;
  seed?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Line points={[[-6, -36], [-6, -2], [-11, 0]]} seed={seed} width={5} />
      <Line points={[[6, -36], [6, -2], [11, 0]]} seed={seed + 1} width={5} />
      {wave ? (
        <Line points={[[12, -60], [25, -66], [27, -84]]} seed={seed + 2} width={5} stroke={shirt} />
      ) : (
        <Line points={[[12, -60], [18, -46], [16, -32]]} seed={seed + 2} width={5} stroke={shirt} />
      )}
      <Line points={[[-12, -60], [-18, -46], [-16, -32]]} seed={seed + 3} width={5} stroke={shirt} />
      <path
        d={linePath([[-10, -68], [10, -68], [14, -32], [-14, -32], [-10, -68]], seed + 4, 3) + "Z"}
        fill={shirt}
        stroke={INK}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {bun && <Blob cx={0} cy={-101} rx={6} seed={seed} fill={INK} width={2} />}
      <Blob cx={0} cy={-82} rx={13.5} seed={seed + 5} fill={SKIN} width={2.5} />
      <path d="M-14 -83Q-13 -98 0 -97Q13 -98 14 -83Q6 -91 -2 -90Q-9 -90 -14 -83Z" fill={bun ? INK : HAIR} />
      <circle cx={-5} cy={-81} r={1.6} fill={INK} />
      <circle cx={5} cy={-81} r={1.6} fill={INK} />
      <path
        d={worried ? "M-4 -73Q0 -77 4 -73" : "M-4.5 -76Q0 -71 4.5 -76"}
        fill="none"
        stroke={INK}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );
}
