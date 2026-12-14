import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Background,
  BotAvatar,
  Corner,
  InitialAvatar,
  SceneTitle,
  Voice,
} from "../components";
import { BATT, C, GROUPS, ease, pop, wf } from "../theme";

const AI = { x: 400, y: 560 };
const BOT = { x: 860, y: 560 };
const CARD_X = 1230;
const CARD_W = 520;
const cardY = (i: number) => 255 + i * 152;

const bez = (
  t: number,
  p0: number[],
  p1: number[],
  p2: number[],
  p3: number[],
) => {
  const u = 1 - t;
  return [0, 1].map(
    (k) =>
      u * u * u * p0[k] +
      3 * u * u * t * p1[k] +
      3 * u * t * t * p2[k] +
      t * t * t * p3[k],
  );
};

export const S2Network: React.FC = () => {
  const f = useCurrentFrame();
  const botAt = wf("s2", "Telegram");
  const aiAt = wf("s2", "AI");
  const groupAt = [
    wf("s2", "ក្រុមលក់"),
    wf("s2", "ក្រុមប្រតិបត្តិការ"),
    wf("s2", "ក្រុមហិរញ្ញវត្ថុ"),
    wf("s2", "HR"),
    wf("s2", "ក្រុមសាខា"),
  ];
  const botP = pop(f, botAt);
  const aiP = pop(f, aiAt);
  const aiLine = ease(f, aiAt, 16);

  return (
    <AbsoluteFill>
      <Background />
      <Corner />
      <SceneTitle step="ជំហានទី ១" title="Bot តែមួយ ភ្ជាប់ ៥ Group" />

      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* AI <-> Bot link */}
        <line
          x1={AI.x + 120}
          y1={AI.y}
          x2={AI.x + 120 + (BOT.x - 95 - AI.x - 120) * aiLine}
          y2={BOT.y}
          stroke={C.ai2}
          strokeWidth={5}
          strokeDasharray="4 12"
          strokeLinecap="round"
          strokeDashoffset={-f * 1.5}
        />
        {GROUPS.map((g, i) => {
          const p0 = [BOT.x + 95, BOT.y];
          const p3 = [CARD_X, cardY(i) + 60];
          const p1 = [BOT.x + 260, BOT.y];
          const p2 = [CARD_X - 170, p3[1]];
          const prog = ease(f, groupAt[i] - 4, 16);
          const d = `M${p0[0]},${p0[1]} C${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`;
          const dots = [0, 1].map((k) => {
            const t = (((f - groupAt[i]) / 40 + k / 2) % 1 + 1) % 1;
            return bez(t, p0, p1, p2, p3);
          });
          return (
            <g key={g.id}>
              <path
                d={d}
                fill="none"
                stroke={g.color}
                strokeWidth={4}
                strokeOpacity={0.75}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - prog}
              />
              {prog >= 1
                ? dots.map((pt, k) => (
                    <circle key={k} cx={pt[0]} cy={pt[1]} r={7} fill={g.color} />
                  ))
                : null}
            </g>
          );
        })}
      </svg>

      {/* AI core */}
      <div
        style={{
          position: "absolute",
          left: AI.x - 120,
          top: AI.y - 120,
          width: 240,
          height: 240,
          opacity: f < aiAt ? 0 : Math.min(1, aiP * 1.4),
          scale: interpolate(aiP, [0, 1], [0.4, 1]),
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: `4px dashed ${C.ai1}`,
            rotate: `${f * 1.2}deg`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 22,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${C.ai2} 0%, ${C.ai1} 75%)`,
            boxShadow: `0 0 80px rgba(124,92,255,0.7)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: BATT,
            fontWeight: 700,
            fontSize: 72,
            color: "#fff",
          }}
        >
          AI
        </div>
        <div
          style={{
            position: "absolute",
            top: 260,
            width: 240,
            textAlign: "center",
            fontFamily: BATT,
            fontSize: 30,
            fontWeight: 700,
            color: C.text,
            lineHeight: 1.6,
          }}
        >
          AI Model
        </div>
      </div>

      {/* Bot */}
      <div
        style={{
          position: "absolute",
          left: BOT.x - 95,
          top: BOT.y - 95,
          opacity: Math.min(1, botP * 1.4),
          scale: interpolate(botP, [0, 1], [0.4, 1]),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <BotAvatar size={190} glow={0.8} />
        <div
          style={{
            marginTop: 26,
            fontFamily: BATT,
            fontWeight: 700,
            fontSize: 32,
            color: C.text,
            lineHeight: 1.5,
            whiteSpace: "nowrap",
          }}
        >
          AI Report Bot
        </div>
        <div style={{ fontFamily: BATT, fontSize: 24, color: C.muted, lineHeight: 1.6 }}>
          Telegram Bot
        </div>
      </div>

      {/* Groups */}
      {GROUPS.map((g, i) => {
        const p = pop(f, groupAt[i]);
        return (
          <div
            key={g.id}
            style={{
              position: "absolute",
              left: CARD_X,
              top: cardY(i),
              width: CARD_W,
              height: 120,
              opacity: f < groupAt[i] ? 0 : Math.min(1, p * 1.4),
              translate: `${interpolate(p, [0, 1], [60, 0])}px 0px`,
              background: "rgba(23,33,43,0.92)",
              border: `2px solid ${g.color}66`,
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "0 24px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
            }}
          >
            <InitialAvatar size={72} color={g.color} letter={g.initials} />
            <div style={{ fontFamily: BATT }}>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 32, lineHeight: 1.45 }}>
                {g.name}
              </div>
              <div style={{ color: C.muted, fontSize: 25, lineHeight: 1.6 }}>{g.kh}</div>
            </div>
          </div>
        );
      })}

      <Voice id="s2" />
    </AbsoluteFill>
  );
};
