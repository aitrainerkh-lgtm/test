import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background, BotAvatar, Corner, Voice } from "../components";
import { BATT, C, MOUL, ease, fadeOut, pop, wf } from "../theme";

const CHASE = [
  { text: "Sales Team, Report ថ្ងៃនេះនៅឯណា?", x: 1000, y: 210, r: -3 },
  { text: "Finance ផ្ញើ Report ហើយឬនៅ?", x: 1180, y: 350, r: 2 },
  { text: "សូមផ្ញើ Report មុនម៉ោង 5 ផង!", x: 960, y: 490, r: -2 },
  { text: "Branch Office... Report?", x: 1240, y: 630, r: 3 },
  { text: "HR រំលឹកម្តងទៀត៖ Report!", x: 1010, y: 770, r: -1 },
];

const Clock: React.FC<{ spin: number }> = ({ spin }) => (
  <svg width={190} height={190} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="44" fill="rgba(245,158,11,0.12)" stroke={C.amber} strokeWidth="5" />
    <line x1="50" y1="50" x2="50" y2="24" stroke={C.text} strokeWidth="5" strokeLinecap="round" transform={`rotate(${spin} 50 50)`} />
    <line x1="50" y1="50" x2="68" y2="50" stroke={C.amber} strokeWidth="5" strokeLinecap="round" transform={`rotate(${spin / 12} 50 50)`} />
    <circle cx="50" cy="50" r="5" fill={C.text} />
  </svg>
);

export const S1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = wf("s1", "ថ្ងៃនេះ") - 4;
  const out = fadeOut(f, reveal - 8, 14);
  const r = pop(f, reveal);
  return (
    <AbsoluteFill>
      <Background hue={C.amber} />
      <Corner />

      {/* Problem: manager chasing reports */}
      <AbsoluteFill style={{ opacity: out }}>
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 300,
            width: 720,
            opacity: ease(f, 4, 20),
            translate: `0px ${interpolate(ease(f, 4, 20), [0, 1], [30, 0])}px`,
          }}
        >
          <Clock spin={f * 14} />
          <div style={{ fontFamily: MOUL, fontSize: 66, color: C.text, lineHeight: 1.6, marginTop: 20 }}>
            តាមប្រមូល Report
            <br />
            <span style={{ color: C.amber }}>រាល់ថ្ងៃ?</span>
          </div>
        </div>
        {CHASE.map((m, i) => {
          const at = 14 + i * 18;
          const p = pop(f, at);
          const shake = f > at ? Math.sin((f - at) / 2.2) * 2 : 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: m.x,
                top: m.y,
                opacity: f < at ? 0 : Math.min(1, p * 1.4),
                scale: interpolate(p, [0, 1], [0.6, 1]),
                rotate: `${m.r + shake * 0.4}deg`,
                display: "flex",
                alignItems: "center",
                gap: 16,
                background: C.bubble,
                border: "1.5px solid rgba(245,158,11,0.35)",
                borderRadius: "22px 22px 22px 6px",
                padding: "12px 26px",
                fontFamily: BATT,
                fontSize: 32,
                lineHeight: 1.7,
                color: C.text,
                boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
              }}
            >
              {m.text}
            </div>
          );
        })}
      </AbsoluteFill>

      {/* Solution reveal */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: f < reveal ? 0 : Math.min(1, r * 1.3),
        }}
      >
        <div style={{ position: "relative", marginTop: -120 }}>
          {[0, 1, 2].map((k) => {
            const ring = ((f - reveal + k * 20) % 60) / 60;
            return (
              <div
                key={k}
                style={{
                  position: "absolute",
                  left: 110 - 110 * (1 + ring),
                  top: 110 - 110 * (1 + ring),
                  width: 220 * (1 + ring),
                  height: 220 * (1 + ring),
                  borderRadius: "50%",
                  border: `3px solid ${C.ai2}`,
                  opacity: f < reveal ? 0 : 0.5 * (1 - ring),
                }}
              />
            );
          })}
          <div style={{ scale: interpolate(r, [0, 1], [0.3, 1]) }}>
            <BotAvatar size={220} glow={1} />
          </div>
        </div>
        <div
          style={{
            fontFamily: MOUL,
            fontSize: 92,
            color: C.text,
            lineHeight: 1.6,
            marginTop: 50,
            opacity: ease(f, reveal + 8, 18),
            translate: `0px ${interpolate(ease(f, reveal + 8, 18), [0, 1], [30, 0])}px`,
          }}
        >
          AI Agent ក្នុង <span style={{ color: C.tg }}>Telegram</span>
        </div>
        <div
          style={{
            fontFamily: BATT,
            fontSize: 44,
            color: C.muted,
            lineHeight: 1.7,
            opacity: ease(f, reveal + 20, 18),
          }}
        >
          ប្រមូល Report ពី ៥ Group ហើយផ្ញើទៅ Manager ដោយស្វ័យប្រវត្តិ
        </div>
      </AbsoluteFill>

      <Voice id="s1" />
    </AbsoluteFill>
  );
};
