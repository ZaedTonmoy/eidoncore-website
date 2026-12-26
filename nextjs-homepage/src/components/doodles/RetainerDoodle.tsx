import React from "react";
import DoodleStage from "./DoodleStage";
import { handFont } from "./font";
import styles from "./doodles.module.css";
import { Blob, Box, INDIGO, INK, Line, ORANGE, Person, RED, Text, YELLOW } from "./sketch";

const at = (delay: number) => ({ "--d": `${delay}s` }) as React.CSSProperties;

/** A glass jar standing on y=196. `level` is how full it is, from 0 to 1. */
function Jar({ level, fill, seed }: { level: number; fill: string; seed: number }) {
  const top = 192 - 100 * level;
  return (
    <g>
      <path d={`M126 ${top}Q152 ${top - 7} 177 ${top}T228 ${top}L228 180Q228 192 216 192L138 192Q126 192 126 180Z`} fill={fill} />
      <Line points={[[134, 78], [122, 94], [122, 182], [134, 196], [220, 196], [232, 182], [232, 94], [220, 78]]} seed={seed} width={3.5} />
      <Box x={128} y={62} w={98} h={16} seed={seed + 1} fill="#FFFFFF" />
    </g>
  );
}

const PANELS = [
  {
    title: "Week one",
    foot: "All the hours are there",
    label: "Week one: a smiling account manager waves beside a jar full of hours.",
  },
  {
    title: "“One quick question”",
    foot: "Small asks use them up",
    label: "Then a client asks one quick question, and the jar of hours is half empty.",
  },
  {
    title: "The 80% alert",
    foot: "A warning in good time",
    label: "A bell rings when the jar is nearly empty, before the hours run out.",
  },
];

/** Three panels: a month of retainer hours, drawn as a jar. */
export default function RetainerDoodle() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">Where Retainer Hours Go</h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B]">
            Nobody plans to work for free. It happens one small favor at a time, so it helps to see the jar.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PANELS.map((panel, i) => (
            <DoodleStage key={panel.title} className="">
              <svg viewBox="0 0 260 244" role="img" aria-label={panel.label} style={handFont.style}>
                <Text x={130} y={34} size={27}>
                  {panel.title}
                </Text>
                <g className={styles.pop} style={at(0.1)}>
                  <Person x={64} y={196} scale={1.05} shirt={i === 1 ? ORANGE : INDIGO} bun={i !== 1} wave={i === 0} worried={i === 2} seed={i + 4} />
                </g>
                <g className={styles.fade} style={at(0.4)}>
                  <Jar level={[0.95, 0.5, 0.18][i]} fill={["#8FD3B0", YELLOW, "#F2A0A0"][i]} seed={i + 9} />
                </g>
                {i === 1 && (
                  <g className={styles.drop} style={at(0.8)}>
                    <Blob cx={96} cy={74} rx={17} seed={12} />
                    <Text x={96} y={83} size={26}>
                      ?
                    </Text>
                  </g>
                )}
                {i === 2 && (
                  <g className={styles.sway} style={at(0.8)}>
                    <path d="M158 142Q158 108 177 106Q196 108 196 142L202 150L152 150Z" fill={YELLOW} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
                    <Blob cx={177} cy={156} rx={5} seed={3} fill={RED} width={2.5} />
                  </g>
                )}
                <Line points={[[10, 199], [250, 199]]} seed={i + 2} width={2.5} />
                <Text x={130} y={232} size={22}>
                  {panel.foot}
                </Text>
              </svg>
            </DoodleStage>
          ))}
        </div>
      </div>
    </section>
  );
}
