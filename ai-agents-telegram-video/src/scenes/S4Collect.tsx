import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  Background,
  CheckIcon,
  Corner,
  DocIcon,
  InitialAvatar,
  SceneTitle,
  Voice,
} from "../components";
import { BATT, C, GROUPS, ease, pop, wf } from "../theme";

const CORE = { x: 900, y: 570 };
const STEPS = [
  { token: "ប្រមូល", text: "ប្រមូល Report ពី ៥ Group" },
  { token: "ពិនិត្យរក", text: "ពិនិត្យព័ត៌មានដែលខ្វះ" },
  { token: "សង្ខេប", text: "សង្ខេបចំណុចសំខាន់ៗ" },
  { token: "និងរកបញ្ហា", text: "រកបញ្ហាដែលត្រូវដោះស្រាយ" },
];

export const S4Collect: React.FC = () => {
  const f = useCurrentFrame();
  const flyAt = wf("s4", "ប្រមូល");
  const lastArrive = flyAt + 4 * 7 + 26;
  const pulse = f > flyAt + 20 ? 1 + 0.06 * Math.sin(f / 3) : 1;

  return (
    <AbsoluteFill>
      <Background />
      <Corner />
      <SceneTitle step="ជំហានទី ៣" title="AI ប្រមូល និងវិភាគ Report" size={54} />

      {/* Report cards flying into the AI core */}
      {GROUPS.map((g, i) => {
        const start = flyAt + i * 7;
        const p = interpolate(f, [start, start + 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.55, 0, 0.45, 1),
        });
        const x0 = 150;
        const y0 = 235 + i * 140;
        const inP = pop(f, i * 4);
        return (
          <div
            key={g.id}
            style={{
              position: "absolute",
              left: interpolate(p, [0, 1], [x0, CORE.x - 160]),
              top: interpolate(p, [0, 1], [y0, CORE.y - 50]),
              width: 380,
              height: 104,
              opacity: Math.min(1, inP * 1.4) * interpolate(p, [0.75, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              scale: interpolate(p, [0, 1], [1, 0.3]),
              background: "rgba(23,33,43,0.95)",
              border: `2px solid ${g.color}88`,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "0 18px",
              boxShadow: "0 18px 36px rgba(0,0,0,0.4)",
            }}
          >
            <InitialAvatar size={54} color={g.color} letter={g.initials} />
            <div style={{ fontFamily: BATT, color: C.text }}>
              <div style={{ fontWeight: 700, fontSize: 25, lineHeight: 1.45 }}>{g.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.muted, fontSize: 21, lineHeight: 1.5 }}>
                <DocIcon size={22} color={g.color} /> Daily Report
              </div>
            </div>
          </div>
        );
      })}

      {/* AI core */}
      <div
        style={{
          position: "absolute",
          left: CORE.x - 150,
          top: CORE.y - 150,
          width: 300,
          height: 300,
          scale: pulse,
        }}
      >
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `5px dashed ${C.ai2}`, rotate: `${f * 1.5}deg`, opacity: 0.8 }} />
        <div style={{ position: "absolute", inset: 18, borderRadius: "50%", border: `3px solid ${C.ai1}`, rotate: `${-f * 2}deg`, borderTopColor: "transparent", borderBottomColor: "transparent" }} />
        <div
          style={{
            position: "absolute",
            inset: 44,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${C.ai2} 0%, ${C.ai1} 78%)`,
            boxShadow: `0 0 ${f > flyAt + 20 ? 120 : 60}px rgba(124,92,255,0.75)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: BATT,
            fontWeight: 700,
            fontSize: 80,
            color: "#fff",
          }}
        >
          AI
        </div>
      </div>
      {/* Summary doc emerges */}
      <div
        style={{
          position: "absolute",
          left: CORE.x - 110,
          top: CORE.y + 180,
          width: 220,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          fontFamily: BATT,
          fontWeight: 700,
          fontSize: 26,
          color: C.ai2,
          lineHeight: 1.6,
          opacity: ease(f, lastArrive, 16),
          translate: `0px ${interpolate(ease(f, lastArrive, 16), [0, 1], [-20, 0])}px`,
          whiteSpace: "nowrap",
        }}
      >
        <DocIcon size={34} /> Summary Report
      </div>

      {/* Checklist */}
      <div style={{ position: "absolute", left: 1220, top: 300, display: "flex", flexDirection: "column", gap: 34 }}>
        {STEPS.map((s, i) => {
          const at = wf("s4", s.token);
          const p = ease(f, at, 16);
          return (
            <div
              key={s.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                opacity: interpolate(p, [0, 1], [0.25, 1]),
                translate: `${interpolate(p, [0, 1], [30, 0])}px 0px`,
              }}
            >
              <CheckIcon size={56} progress={ease(f, at + 6, 14)} />
              <div style={{ fontFamily: BATT, fontSize: 38, fontWeight: 700, color: C.text, lineHeight: 1.7 }}>
                {s.text}
              </div>
            </div>
          );
        })}
      </div>

      <Voice id="s4" />
    </AbsoluteFill>
  );
};
