import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background, BotAvatar, BrandMark, Voice } from "../components";
import { BATT, C, MOUL, ease, pop, wf } from "../theme";

export const S7Outro: React.FC = () => {
  const f = useCurrentFrame();
  const qAt = wf("s7", "ចង់បង្កើត");
  const courseAt = wf("s7", "ចូលរៀនវគ្គ");
  const brandAt = wf("s7", "ជាមួយ");
  const q = ease(f, qAt, 18);
  const c = pop(f, courseAt);
  const b = pop(f, brandAt);
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 20 }}>
        <div style={{ opacity: q, scale: interpolate(q, [0, 1], [0.6, 1]) }}>
          <BotAvatar size={150} glow={0.9} />
        </div>
        <div
          style={{
            fontFamily: BATT,
            fontSize: 50,
            fontWeight: 700,
            color: C.text,
            lineHeight: 1.7,
            opacity: q,
            translate: `0px ${interpolate(q, [0, 1], [24, 0])}px`,
          }}
        >
          ចង់បង្កើត AI Agent សម្រាប់ក្រុមហ៊ុនរបស់អ្នក?
        </div>
        <div
          style={{
            fontFamily: MOUL,
            fontSize: 96,
            lineHeight: 1.6,
            color: C.text,
            opacity: f < courseAt ? 0 : Math.min(1, c * 1.4),
            scale: interpolate(c, [0, 1], [0.7, 1]),
            background: `linear-gradient(90deg, ${C.ai2}, ${C.tg}, ${C.ai1})`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            padding: "0 20px",
          }}
        >
          វគ្គ AI Agents
        </div>
        <div
          style={{
            marginTop: 20,
            opacity: f < brandAt ? 0 : Math.min(1, b * 1.4),
            translate: `0px ${interpolate(b, [0, 1], [30, 0])}px`,
          }}
        >
          <BrandMark size={1.7} />
        </div>
      </AbsoluteFill>
      <Voice id="s7" captions={false} />
    </AbsoluteFill>
  );
};
