import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BATT, C, FPS, LEAD, MOUL, SceneId, VO, ease, pop } from "./theme";

/* ---------- Background ---------- */
export const Background: React.FC<{ hue?: string }> = ({ hue = C.ai1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${C.bg2} 0%, ${C.bg1} 70%)`,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(159,176,208,0.13) 1.5px, transparent 1.5px)",
          backgroundSize: "44px 44px",
          backgroundPosition: `${f * 0.3}px ${f * 0.2}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: hue,
          opacity: 0.16,
          filter: "blur(160px)",
          left: interpolate(Math.sin(f / 60), [-1, 1], [-200, 200]),
          top: -300,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: C.ai2,
          opacity: 0.12,
          filter: "blur(160px)",
          right: interpolate(Math.cos(f / 70), [-1, 1], [-250, 150]),
          bottom: -350,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Brand mark ---------- */
export const BrandMark: React.FC<{ size?: number }> = ({ size = 1 }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14 * size,
      fontFamily: BATT,
      color: C.text,
    }}
  >
    <div
      style={{
        width: 52 * size,
        height: 52 * size,
        borderRadius: 14 * size,
        background: `linear-gradient(135deg, ${C.ai1}, ${C.ai2})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: 24 * size,
        boxShadow: `0 0 ${30 * size}px rgba(124,92,255,0.5)`,
      }}
    >
      AI
    </div>
    <div style={{ fontWeight: 700, fontSize: 28 * size, letterSpacing: 0.5 }}>
      AI For Business
    </div>
  </div>
);

export const Corner: React.FC = () => (
  <div style={{ position: "absolute", left: 80, top: 52, opacity: 0.9 }}>
    <BrandMark size={0.8} />
  </div>
);

/* ---------- Scene title ---------- */
export const SceneTitle: React.FC<{
  step?: string;
  title: string;
  start?: number;
  size?: number;
}> = ({ step, title, start = 0, size = 58 }) => {
  const f = useCurrentFrame();
  const p = ease(f, start, 20);
  return (
    <div
      style={{
        position: "absolute",
        top: 48,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: p,
        translate: `0px ${interpolate(p, [0, 1], [-24, 0])}px`,
      }}
    >
      {step ? (
        <div
          style={{
            fontFamily: BATT,
            fontWeight: 700,
            fontSize: 26,
            color: C.tg,
            background: "rgba(42,171,238,0.12)",
            border: "1.5px solid rgba(42,171,238,0.45)",
            padding: "2px 22px",
            borderRadius: 40,
            marginBottom: 6,
          }}
        >
          {step}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: MOUL,
          fontSize: size,
          color: C.text,
          lineHeight: 1.55,
          textShadow: "0 4px 30px rgba(0,0,0,0.5)",
        }}
      >
        {title}
      </div>
    </div>
  );
};

/* ---------- Voice + captions ---------- */
type Chunk = { text: string; s: number; e: number };

const buildChunks = (id: SceneId): Chunk[] => {
  const words = VO[id].words;
  const chunks: Chunk[] = [];
  let cur: { w: string[]; s: number; e: number } | null = null;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!cur) cur = { w: [], s: w.s, e: w.e };
    cur.w.push(w.w);
    cur.e = w.e;
    const len = cur.w.join(" ").length;
    const pause = words[i + 1] ? words[i + 1].s - w.e > 0.45 : false;
    if (/[។?]$/.test(w.w) || pause || len > 44) {
      chunks.push({ text: cur.w.join(" "), s: cur.s, e: cur.e });
      cur = null;
    }
  }
  if (cur) chunks.push({ text: cur.w.join(" "), s: cur.s, e: cur.e });
  return chunks;
};

export const Voice: React.FC<{ id: SceneId; captions?: boolean }> = ({
  id,
  captions = true,
}) => {
  const f = useCurrentFrame();
  const t = (f - LEAD) / FPS;
  const chunks = buildChunks(id);
  const idx = chunks.findIndex(
    (c, i) =>
      t >= c.s - 0.05 &&
      t < (chunks[i + 1] ? chunks[i + 1].s - 0.05 : c.e + 0.6),
  );
  const chunk = idx >= 0 ? chunks[idx] : null;
  return (
    <>
      <Sequence from={LEAD} layout="none">
        <Audio src={staticFile(`vo/${id}.mp3`)} />
      </Sequence>
      {captions && chunk ? (
        <div
          style={{
            position: "absolute",
            bottom: 38,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            key={idx}
            style={{
              fontFamily: BATT,
              fontSize: 36,
              lineHeight: 1.75,
              color: "#FFFFFF",
              background: "rgba(3,8,22,0.78)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "4px 30px",
              borderRadius: 16,
              maxWidth: 1500,
              textAlign: "center",
              opacity: interpolate(
                t,
                [chunk.s - 0.05, chunk.s + 0.1],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            }}
          >
            {chunk.text}
          </div>
        </div>
      ) : null}
    </>
  );
};

/* ---------- Icons ---------- */
export const PlaneIcon: React.FC<{ size: number; color?: string }> = ({
  size,
  color = "#fff",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M2.5 11.2 20.6 4.1c.8-.3 1.6.4 1.3 1.3l-3.3 15c-.2.9-1.2 1.2-1.9.7l-4.6-3.5-2.4 2.3c-.3.3-.8.1-.8-.3v-3.4l8.1-7.6-10 6.2-4.3-1.4c-.9-.3-.9-1.5.0-1.9Z"
      fill={color}
    />
  </svg>
);

export const CheckIcon: React.FC<{ size: number; progress?: number; color?: string }> = ({
  size,
  progress = 1,
  color = C.green,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill={color} opacity={0.2 + 0.8 * progress} />
    <path
      d="M6.5 12.5l3.5 3.5 7.5-8"
      fill="none"
      stroke="#fff"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={20}
      strokeDashoffset={20 * (1 - progress)}
    />
  </svg>
);

export const BellIcon: React.FC<{ size: number; color?: string }> = ({
  size,
  color = C.amber,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M12 2.5a6 6 0 0 0-6 6v3.6l-1.7 3.1c-.3.6.1 1.3.8 1.3h13.8c.7 0 1.1-.7.8-1.3L18 12.1V8.5a6 6 0 0 0-6-6Zm-2.6 16a2.7 2.7 0 0 0 5.2 0Z"
      fill={color}
    />
  </svg>
);

export const DocIcon: React.FC<{ size: number; color?: string }> = ({
  size,
  color = C.ai2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M6 2h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z" fill={color} opacity={0.25} />
    <path d="M6 2h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z" fill="none" stroke={color} strokeWidth={1.6} />
    <path d="M8.5 11h7M8.5 14.5h7M8.5 18h4.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
  </svg>
);

/* ---------- Bot avatar (no robot imagery) ---------- */
export const BotAvatar: React.FC<{ size: number; glow?: number }> = ({
  size,
  glow = 0,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: `linear-gradient(135deg, ${C.ai1}, ${C.ai2})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      flexShrink: 0,
      boxShadow: glow
        ? `0 0 ${60 * glow}px rgba(34,211,238,${0.55 * glow})`
        : undefined,
    }}
  >
    <span
      style={{
        fontFamily: BATT,
        fontWeight: 700,
        color: "#fff",
        fontSize: size * 0.38,
        lineHeight: 1,
      }}
    >
      AI
    </span>
    <div
      style={{
        position: "absolute",
        right: -size * 0.04,
        bottom: -size * 0.04,
        width: size * 0.4,
        height: size * 0.4,
        borderRadius: "50%",
        background: C.tg,
        border: `${Math.max(2, size * 0.04)}px solid ${C.bg1}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PlaneIcon size={size * 0.22} />
    </div>
  </div>
);

export const InitialAvatar: React.FC<{
  size: number;
  color: string;
  letter: string;
}> = ({ size, color, letter }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: `linear-gradient(135deg, ${color}, ${color}AA)`,
      color: "#fff",
      fontFamily: BATT,
      fontWeight: 700,
      fontSize: size * 0.42,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    {letter}
  </div>
);

/* ---------- Telegram-style chat ---------- */
export const ChatWindow: React.FC<{
  title: string;
  subtitle: string;
  avatar: React.ReactNode;
  width: number;
  height: number;
  highlight?: number;
  children: React.ReactNode;
  scale?: number;
}> = ({ title, subtitle, avatar, width, height, highlight = 0, children, scale = 1 }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 22 * scale,
      background: C.panel,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      border: `2px solid ${highlight ? `rgba(245,158,11,${0.4 + 0.6 * highlight})` : "rgba(255,255,255,0.08)"}`,
      boxShadow: highlight
        ? `0 0 ${50 * highlight}px rgba(245,158,11,${0.5 * highlight}), 0 30px 60px rgba(0,0,0,0.45)`
        : "0 30px 60px rgba(0,0,0,0.45)",
    }}
  >
    <div
      style={{
        background: C.panelHeader,
        padding: `${14 * scale}px ${18 * scale}px`,
        display: "flex",
        alignItems: "center",
        gap: 14 * scale,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {avatar}
      <div style={{ fontFamily: BATT, minWidth: 0 }}>
        <div style={{ color: C.text, fontWeight: 700, fontSize: 23 * scale, lineHeight: 1.4, whiteSpace: "nowrap" }}>
          {title}
        </div>
        <div style={{ color: C.muted, fontSize: 17 * scale, lineHeight: 1.4, whiteSpace: "nowrap" }}>
          {subtitle}
        </div>
      </div>
    </div>
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: 12 * scale,
        padding: 14 * scale,
        overflow: "hidden",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {children}
    </div>
  </div>
);

export const Bubble: React.FC<{
  at: number;
  who: "bot" | "staff";
  name: string;
  color?: string;
  letter?: string;
  text: React.ReactNode;
  time?: string;
  tone?: "normal" | "warn" | "ok";
  scale?: number;
}> = ({ at, who, name, color = C.tg, letter = "?", text, time, tone = "normal", scale = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at);
  const isBot = who === "bot";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 10 * scale,
        opacity: Math.min(1, p * 1.5),
        translate: `0px ${interpolate(p, [0, 1], [26, 0])}px`,
        scale: interpolate(p, [0, 1], [0.92, 1]),
        transformOrigin: "bottom left",
      }}
    >
      {isBot ? (
        <BotAvatar size={38 * scale} />
      ) : (
        <InitialAvatar size={38 * scale} color={color} letter={letter} />
      )}
      <div
        style={{
          background: isBot ? C.bubbleBot : C.bubble,
          borderRadius: `${16 * scale}px ${16 * scale}px ${16 * scale}px ${4 * scale}px`,
          padding: `${8 * scale}px ${14 * scale}px ${8 * scale}px`,
          fontFamily: BATT,
          color: C.text,
          maxWidth: "88%",
          borderLeft:
            tone === "warn"
              ? `${4 * scale}px solid ${C.amber}`
              : tone === "ok"
                ? `${4 * scale}px solid ${C.green}`
                : undefined,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8 * scale,
            fontWeight: 700,
            fontSize: 18 * scale,
            lineHeight: 1.5,
            color: isBot ? C.ai2 : color,
          }}
        >
          {name}
          {isBot ? (
            <span
              style={{
                fontSize: 13 * scale,
                background: "rgba(34,211,238,0.15)",
                color: C.ai2,
                borderRadius: 6,
                padding: `0 ${6 * scale}px`,
                lineHeight: 1.6,
              }}
            >
              bot
            </span>
          ) : null}
        </div>
        <div
          style={{
            fontSize: 21 * scale,
            lineHeight: 1.7,
            whiteSpace: "pre-line",
            display: "flex",
            alignItems: "flex-start",
            gap: 8 * scale,
          }}
        >
          {tone === "ok" ? (
            <div style={{ marginTop: 6 * scale }}>
              <CheckIcon size={22 * scale} progress={ease(f, at + 4, 14)} />
            </div>
          ) : tone === "warn" ? (
            <div style={{ marginTop: 6 * scale }}>
              <BellIcon size={22 * scale} />
            </div>
          ) : null}
          <div>{text}</div>
        </div>
        {time ? (
          <div
            style={{
              textAlign: "right",
              fontSize: 14 * scale,
              color: C.muted,
              lineHeight: 1.3,
            }}
          >
            {time}
          </div>
        ) : null}
      </div>
    </div>
  );
};
