import React from "react";
import DoodleStage from "./DoodleStage";
import { handFont } from "./font";
import styles from "./doodles.module.css";
import { Blob, Box, Coin, INDIGO, INK, Line, ORANGE, Person, Text } from "./sketch";

const GREEN = "#5BB98C";

const at = (delay: number, extra: Record<string, string> = {}) =>
  ({ "--d": `${delay}s`, ...extra }) as React.CSSProperties;

const CRAFTS = [
  { name: "Design", fill: "#DDE4FF" },
  { name: "Copy", fill: "#FFF3C4" },
  { name: "Video", fill: "#FFDCDC" },
  { name: "Web", fill: "#DDF3E6" },
];

/** One brief splits into four crafts, then comes back to one yes and one invoice. */
export function CreativeJobDoodle() {
  return (
    <DoodleStage className="">
      <svg
        viewBox="0 0 680 300"
        role="img"
        aria-label="One brief splits into design, copy, video and web work. All four come back together for the client's approval, and then one invoice goes out."
        style={handFont.style}
      >
        <g className={styles.pop} style={at(0)}>
          <Box x={18} y={88} w={96} h={116} seed={3} />
          {[116, 134, 152, 170].map((y, i) => (
            <Line key={y} points={[[34, y], [i === 3 ? 72 : 98, y]]} seed={i + 2} width={2.5} stroke={i === 0 ? INDIGO : INK} />
          ))}
          <Text x={66} y={240} size={29}>
            One brief
          </Text>
        </g>
        {CRAFTS.map((craft, i) => {
          const y = 22 + i * 66;
          return (
            <g key={craft.name}>
              <Line
                points={[[120, 146], [160, (146 + y + 25) / 2], [200, y + 25]]}
                seed={i + 5}
                width={2.5}
                className={styles.draw}
                style={at(0.35 + i * 0.15, { "--t": "0.5s" })}
              />
              <g className={styles.pop} style={at(0.7 + i * 0.15)}>
                <Box x={204} y={y} w={120} h={50} seed={i + 8} fill={craft.fill} width={2.5} />
                <Text x={264} y={y + 35} size={29}>
                  {craft.name}
                </Text>
              </g>
              <Line
                points={[[328, y + 25], [368, (146 + y + 25) / 2], [404, 146]]}
                seed={i + 15}
                width={2.5}
                className={styles.draw}
                style={at(1.3 + i * 0.12, { "--t": "0.5s" })}
              />
            </g>
          );
        })}
        <g className={styles.pop} style={at(2)}>
          <Blob cx={450} cy={146} rx={42} seed={4} fill={GREEN} />
          <Line points={[[430, 148], [445, 164], [472, 128]]} seed={6} stroke="#FFFFFF" width={8} wobble={2} />
          <Text x={450} y={240} size={29}>
            Client approves
          </Text>
        </g>
        <Line points={[[498, 146], [552, 146]]} seed={9} width={2.5} className={styles.draw} style={at(2.3, { "--t": "0.3s" })} />
        <g className={styles.drop} style={at(2.6)}>
          <Box x={560} y={88} w={98} h={116} seed={11} />
          <Line points={[[578, 112], [640, 112]]} seed={3} width={2.5} stroke={INDIGO} />
          <Line points={[[578, 130], [640, 130]]} seed={4} width={2.5} />
          <Coin x={609} y={168} r={19} seed={5} />
          <Text x={609} y={240} size={29}>
            One invoice
          </Text>
        </g>
      </svg>
    </DoodleStage>
  );
}

const ROUNDS = ["logo_v1", "logo_v2", "logo_v3", "logo_final", "logo_final_2"];

/** Five files pile up before anyone says yes. */
export function RoundsDoodle() {
  return (
    <DoodleStage className="">
      <svg
        viewBox="0 0 460 270"
        role="img"
        aria-label="A worried designer next to a pile of five logo files, named from version one to final two."
        style={handFont.style}
      >
        {ROUNDS.map((file, i) => (
          <g key={file} className={styles.drop} style={at(0.1 + i * 0.4)}>
            <g transform={`rotate(${[-2, 2, -1, 3, -3][i]} ${270} ${204 - i * 42})`}>
              <Box
                x={176 + [0, 10, -6, 8, -2][i]}
                y={186 - i * 42}
                w={196}
                h={40}
                seed={i + 6}
                fill={["#FFFFFF", "#DDE4FF", "#DDF3E6", "#FFF3C4", "#FFDCDC"][i]}
                width={2.5}
              />
              <Text x={274 + [0, 10, -6, 8, -2][i]} y={214 - i * 42} size={26}>
                {file}
              </Text>
            </g>
          </g>
        ))}
        <Person x={96} y={230} scale={1.35} shirt={ORANGE} bun worried seed={23} />
        <Line points={[[24, 233], [436, 233]]} seed={9} width={2.5} />
      </svg>
    </DoodleStage>
  );
}
