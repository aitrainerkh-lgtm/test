import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background, Corner, SceneTitle, Voice } from "../components";
import { BATT, C, pop, wf } from "../theme";

const ClockCheck = () => (
  <svg width={130} height={130} viewBox="0 0 100 100">
    <circle cx="46" cy="46" r="36" fill="rgba(34,211,238,0.15)" stroke={C.ai2} strokeWidth="6" />
    <path d="M46 26v22l14 8" stroke={C.text} strokeWidth="6" fill="none" strokeLinecap="round" />
    <circle cx="74" cy="74" r="20" fill={C.green} />
    <path d="M65 74l6 6 12-12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CalendarCheck = () => (
  <svg width={130} height={130} viewBox="0 0 100 100">
    <rect x="12" y="20" width="76" height="68" rx="10" fill="rgba(42,171,238,0.15)" stroke={C.tg} strokeWidth="6" />
    <path d="M12 38h76M32 12v16M68 12v16" stroke={C.tg} strokeWidth="6" strokeLinecap="round" />
    <path d="M34 62l11 11 21-21" stroke={C.green} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ChartUp = () => (
  <svg width={130} height={130} viewBox="0 0 100 100">
    <rect x="14" y="60" width="16" height="26" rx="3" fill={C.ai1} />
    <rect x="42" y="44" width="16" height="42" rx="3" fill={C.ai1} opacity="0.85" />
    <rect x="70" y="26" width="16" height="60" rx="3" fill={C.ai2} />
    <path d="M12 46l26-18 18 10 30-24" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M74 12h13v13" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CARDS = [
  { token: "លែងចំណាយពេល", icon: <ClockCheck />, text: "លែងចំណាយពេល\nតាមប្រមូល Report", color: C.ai2 },
  { token: "គ្រប់ក្រុមផ្ញើ", icon: <CalendarCheck />, text: "គ្រប់ក្រុមផ្ញើ Report\nទាន់ពេល", color: C.tg },
  { token: "Manager", icon: <ChartUp />, text: "Manager សម្រេចចិត្ត\nបានលឿន", color: C.green },
];

export const S6Benefits: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.green} />
      <Corner />
      <SceneTitle title="លទ្ធផល" size={76} />
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 50, paddingTop: 40 }}>
        {CARDS.map((c) => {
          const at = wf("s6", c.token);
          const p = pop(f, at);
          return (
            <div
              key={c.token}
              style={{
                width: 500,
                height: 470,
                borderRadius: 32,
                background: "rgba(23,33,43,0.9)",
                border: `2px solid ${c.color}66`,
                boxShadow: `0 0 60px ${c.color}22, 0 30px 60px rgba(0,0,0,0.4)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 34,
                opacity: f < at ? 0.0 : Math.min(1, p * 1.4),
                translate: `0px ${interpolate(p, [0, 1], [70, 0])}px`,
                scale: interpolate(p, [0, 1], [0.85, 1]),
              }}
            >
              <div style={{ scale: interpolate(p, [0, 1], [0.5, 1]) }}>{c.icon}</div>
              <div
                style={{
                  fontFamily: BATT,
                  fontWeight: 700,
                  fontSize: 42,
                  lineHeight: 1.75,
                  color: C.text,
                  textAlign: "center",
                  whiteSpace: "pre-line",
                }}
              >
                {c.text}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
      <Voice id="s6" />
    </AbsoluteFill>
  );
};
