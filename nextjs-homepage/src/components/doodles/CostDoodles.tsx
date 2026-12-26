import React from "react";
import DoodleStage from "./DoodleStage";
import { handFont } from "./font";
import styles from "./doodles.module.css";
import { Blob, Box, Coin, INDIGO, INK, Line, linePath, ORANGE, Person, RED, Text, YELLOW } from "./sketch";

const at = (delay: number, extra: Record<string, string> = {}) =>
  ({ "--d": `${delay}s`, ...extra }) as React.CSSProperties;

function Drawing({ viewBox, label, children }: { viewBox: string; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} style={handFont.style}>
      {children}
    </svg>
  );
}

const SHIRTS = [INDIGO, ORANGE, "#5BB98C", YELLOW, "#F08A8A"];

/** Three panels: every seat costs, one bill for all, one payment. */
export function PricingDoodle() {
  return (
    <div className="my-7 grid gap-3 sm:grid-cols-3">
      <DoodleStage className="">
        <Drawing
          viewBox="0 0 260 250"
          label="Per seat: five people arrive one after another, and each one brings another payment."
        >
          <Text x={130} y={34} size={32}>
            Per seat
          </Text>
          {SHIRTS.map((shirt, i) => (
            <g key={shirt}>
              <g className={styles.pop} style={at(0.1 + i * 0.5)}>
                <Person x={34 + i * 48} y={196} scale={0.86} shirt={shirt} bun={i % 2 === 0} seed={i + 3} />
              </g>
              <g className={styles.drop} style={at(0.35 + i * 0.5)}>
                <Coin x={34 + i * 48} y={82} seed={i + 2} />
              </g>
            </g>
          ))}
          <Line points={[[10, 199], [250, 199]]} seed={4} width={2.5} />
          <Text x={130} y={234} size={24}>
            Every hire adds to the bill
          </Text>
        </Drawing>
      </DoodleStage>

      <DoodleStage className="">
        <Drawing viewBox="0 0 260 250" label="Flat: five people stand under one umbrella and share a single bill.">
          <Text x={130} y={34} size={32}>
            Flat
          </Text>
          <Line points={[[130, 66], [130, 196]]} seed={6} width={4} />
          <g className={styles.pop} style={at(0.1)}>
            <path
              d={linePath([[14, 100], [60, 62], [130, 48], [200, 62], [246, 100]], 3, 6) + "Q223 86 200 100Q165 84 130 100Q95 84 60 100Q37 86 14 100Z"}
              fill={INDIGO}
              stroke={INK}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <Coin x={130} y={74} r={15} seed={5} />
          </g>
          {SHIRTS.map((shirt, i) => (
            <g key={shirt} className={styles.pop} style={at(0.6 + i * 0.2)}>
              <Person x={36 + i * 47} y={196} scale={0.8} shirt={shirt} bun={i % 2 === 1} seed={i + 11} />
            </g>
          ))}
          <Line points={[[10, 199], [250, 199]]} seed={8} width={2.5} />
          <Text x={130} y={234} size={24}>
            One bill for the whole team
          </Text>
        </Drawing>
      </DoodleStage>

      <DoodleStage className="">
        <Drawing
          viewBox="0 0 260 250"
          label="Lifetime: one person pays once, holds a receipt marked paid, and the years go by without another bill."
        >
          <Text x={130} y={34} size={32}>
            Lifetime
          </Text>
          <Person x={52} y={196} scale={1.05} bun wave seed={21} />
          <g className={styles.drop} style={at(0.1)}>
            <Coin x={82} y={84} r={16} seed={7} />
          </g>
          {["Year 1", "Year 2", "Year 3"].map((year, i) => (
            <g key={year} className={styles.pop} style={at(0.7 + i * 0.35)}>
              <Box x={122 + i * 12} y={56 + i * 33} w={98} h={29} seed={i + 5} fill={["#DDE4FF", "#FFF3C4", "#DDF3E6"][i]} width={2.5} />
              <Text x={171 + i * 12} y={78 + i * 33} size={22}>
                {year}
              </Text>
            </g>
          ))}
          <g className={styles.pop} style={at(2)}>
            <g transform="rotate(-8 196 172)">
              <Box x={152} y={157} w={84} h={36} seed={9} fill="#FFFFFF" stroke={RED} width={4} />
              <Text x={194} y={185} size={29} fill={RED}>
                PAID
              </Text>
            </g>
          </g>
          <Line points={[[10, 199], [250, 199]]} seed={12} width={2.5} />
          <Text x={130} y={234} size={24}>
            Pay once, use it for years
          </Text>
        </Drawing>
      </DoodleStage>
    </div>
  );
}

const HIDDEN_COSTS: Array<[string, number, number]> = [
  ["Your own branding", 214, 210],
  ["The feature you need", 414, 250],
  ["Apps you forget to cancel", 232, 298],
  ["The week of moving in", 362, 348],
];

/** An iceberg: the listed price above the water, the rest below. */
export function IcebergDoodle() {
  return (
    <DoodleStage caption="The price in big type is the part above the water.">
      <Drawing
        viewBox="0 0 600 410"
        label={`An iceberg. Above the water is the price in big type. Below it: ${HIDDEN_COSTS.map(([t]) => t.toLowerCase()).join(", ")}.`}
      >
        <path d="M0 158Q75 144 150 158T300 158T450 158T600 158V410H0Z" fill="#DCE7FF" />
        <path
          d={linePath([[212, 158], [250, 84], [292, 104], [330, 38], [372, 96], [404, 158]], 4, 8) + "Z"}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <g className={styles.fade} style={at(0.5)}>
          <path
            d={linePath([[96, 160], [60, 232], [100, 318], [196, 384], [318, 402], [452, 378], [540, 296], [548, 220], [500, 160]], 7, 12) + "Z"}
            fill="#F4F7FF"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>
        <Line
          points={[[0, 158], [75, 151], [150, 158], [225, 151], [300, 158], [375, 151], [450, 158], [525, 151], [600, 158]]}
          seed={2}
          wobble={8}
          stroke={INDIGO}
          width={4}
          className={styles.draw}
          style={at(0, { "--t": "0.7s" })}
        />
        <g className={styles.pop} style={at(0.2)}>
          <g transform="rotate(-4 312 128)">
            <Box x={238} y={104} w={150} h={42} seed={3} fill={YELLOW} />
            <Text x={313} y={134} size={27}>
              The big price
            </Text>
          </g>
        </g>
        <g className={styles.pop} style={at(0.4)}>
          <Person x={510} y={154} scale={0.95} shirt={ORANGE} seed={31} worried />
          <path d="M464 148L556 148L542 168L480 168Z" fill="#FFFFFF" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
        {HIDDEN_COSTS.map(([text, x, y], i) => (
          <g key={text} className={styles.pop} style={at(1 + i * 0.45)}>
            <Box x={x - text.length * 5.6 - 12} y={y - 27} w={text.length * 11.2 + 24} h={40} seed={i + 14} fill="#FFFFFF" width={2.5} />
            <Text x={x} y={y + 2} size={26}>
              {text}
            </Text>
          </g>
        ))}
      </Drawing>
    </DoodleStage>
  );
}

/** $49 every month as a staircase, against $99 paid once. */
export function BreakEvenDoodle() {
  const x = (month: number) => 78 + month * 82;
  const y = (dollars: number) => 318 - dollars * 0.88;
  const steps: Array<[number, number]> = [];
  for (let m = 0; m < 6; m++) steps.push([x(m), y(49 * (m + 1))], [x(m + 1), y(49 * (m + 1))]);
  return (
    <DoodleStage caption="A $49 a month plan passes a $99 one-time price with its third payment. By month six it has cost $294.">
      <Drawing
        viewBox="0 0 600 370"
        label="A hand-drawn graph. Paying $49 every month climbs like stairs to $294 after six months. Paying $99 once stays flat. The stairs pass the flat line at the third payment."
      >
        <Line points={[[78, 40], [78, 318], [584, 318]]} seed={2} width={3.5} />
        {[1, 2, 3, 4, 5, 6].map((m) => (
          <Text key={m} x={x(m - 0.5)} y={350} size={25}>
            {m === 1 ? "Month 1" : m}
          </Text>
        ))}
        <Text x={68} y={y(99) + 8} size={25} anchor="end">
          $99
        </Text>
        <Text x={68} y={y(294) + 10} size={25} anchor="end">
          $294
        </Text>
        <Line points={[[x(0), y(99)], [x(6), y(99)]]} seed={5} stroke={INDIGO} width={6} className={styles.draw} style={at(0.1, { "--t": "0.8s" })} />
        <Line points={steps} seed={3} wobble={2} stroke={RED} width={6} className={styles.draw} style={at(0.9, { "--t": "2.2s" })} />
        <g className={styles.pop} style={at(0.7)}>
          <Text x={x(6)} y={y(99) + 32} size={27} fill={INDIGO} anchor="end">
            $99 once
          </Text>
        </g>
        <g className={styles.pop} style={at(2.8)}>
          <Text x={x(3) - 14} y={y(230)} size={27} fill={RED} anchor="end">
            $49 every month
          </Text>
        </g>
        <g className={styles.pop} style={at(2)}>
          <Blob cx={x(2)} cy={y(99)} rx={17} seed={4} fill="none" stroke={INK} width={3} />
          <Line points={[[x(2) + 6, y(99) + 20], [x(2) + 14, y(99) + 38]]} seed={6} width={3} />
          <Text x={x(2) + 18} y={y(99) + 60} size={25}>
            they cross here
          </Text>
        </g>
      </Drawing>
    </DoodleStage>
  );
}

const APPS: Array<{ name: string; fill: string; x: number; y: number; from: [string, string, string] }> = [
  { name: "Tasks", fill: "#DDF3E6", x: 276, y: 116, from: ["-190px", "-66px", "-10deg"] },
  { name: "Clients", fill: "#DDE4FF", x: 412, y: 116, from: ["104px", "-72px", "9deg"] },
  { name: "Invoices", fill: "#FFF3C4", x: 276, y: 184, from: ["-250px", "40px", "8deg"] },
  { name: "Email", fill: "#FFDCDC", x: 412, y: 184, from: ["100px", "62px", "-8deg"] },
];

/** Four loose apps move into one window. */
export function OneToolDoodle() {
  return (
    <DoodleStage caption="Why I built it: four apps that didn't know about each other, moved into one.">
      <Drawing
        viewBox="0 0 640 320"
        label="Four separate apps for tasks, clients, invoices and email fly together into one window called EidonCore, next to an agency owner."
      >
        <g className={styles.fade} style={at(0.9)}>
          <Box x={250} y={44} w={308} h={214} seed={4} />
          <Line points={[[252, 92], [556, 92]]} seed={8} width={2.5} />
          <Text x={404} y={78} size={30}>
            EidonCore
          </Text>
        </g>
        {APPS.map((app, i) => (
          <g
            key={app.name}
            className={styles.gather}
            style={at(1 + i * 0.22, { "--x": app.from[0], "--y": app.from[1], "--r": app.from[2] })}
          >
            <Box x={app.x} y={app.y} w={118} h={50} seed={i + 6} fill={app.fill} width={2.5} />
            <Text x={app.x + 59} y={app.y + 33} size={27}>
              {app.name}
            </Text>
          </g>
        ))}
        <g className={styles.before} style={at(1.7)}>
          <Person x={150} y={282} scale={1.35} shirt={ORANGE} worried seed={41} />
        </g>
        <g className={styles.fade} style={at(1.8)}>
          <Person x={150} y={282} scale={1.35} shirt={ORANGE} wave seed={41} />
        </g>
        {([[212, 60], [586, 44], [598, 236], [82, 150]] as const).map(([sx, sy], i) => (
          <g key={sx} className={styles.pop} style={at(2.3 + i * 0.15)}>
            <path
              d={`M${sx} ${sy - 14}Q${sx + 2} ${sy - 2} ${sx + 13} ${sy}Q${sx + 2} ${sy + 2} ${sx} ${sy + 14}Q${sx - 2} ${sy + 2} ${sx - 13} ${sy}Q${sx - 2} ${sy - 2} ${sx} ${sy - 14}Z`}
              fill={YELLOW}
              stroke={INK}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          </g>
        ))}
        <Line points={[[30, 286], [610, 286]]} seed={9} width={2.5} />
      </Drawing>
    </DoodleStage>
  );
}
