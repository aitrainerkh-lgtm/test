import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Background,
  BotAvatar,
  Bubble,
  ChatWindow,
  Corner,
  DocIcon,
  InitialAvatar,
  SceneTitle,
  Voice,
} from "../components";
import { BATT, C, GROUPS, ease, pop, wf } from "../theme";

const LINES = [
  { g: 0, text: "ចំណូល $8,400 (12 Deal)" },
  { g: 1, text: "ដឹកជញ្ជូន 18 ជើង • យឺត 2 ជើង" },
  { g: 2, text: "Cash In $5,200 • Cash Out $3,100" },
  { g: 3, text: "បុគ្គលិកឈប់សម្រាក 2 នាក់" },
  { g: 4, text: "ចំណូល $2,300 • ស្តុកទំនិញ A ជិតអស់" },
];
const ACTIONS = [
  "តាមដានការដឹកជញ្ជូនយឺត 2 ជើង (Operations)",
  "បញ្ជាទិញស្តុកទំនិញ A (Branch Office)",
];

const Notification: React.FC<{ at: number; role: string; color: string; letter: string }> = ({
  at,
  role,
  color,
  letter,
}) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div
      style={{
        opacity: f < at ? 0 : Math.min(1, p * 1.4),
        translate: `${interpolate(p, [0, 1], [80, 0])}px 0px`,
        display: "flex",
        alignItems: "center",
        gap: 20,
        background: "rgba(23,33,43,0.95)",
        border: "1.5px solid rgba(255,255,255,0.1)",
        borderRadius: 24,
        padding: "16px 24px",
        width: 600,
        boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
      }}
    >
      <InitialAvatar size={70} color={color} letter={letter} />
      <div style={{ fontFamily: BATT, flex: 1 }}>
        <div style={{ color: C.text, fontWeight: 700, fontSize: 30, lineHeight: 1.5 }}>{role}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: C.muted, fontSize: 23, lineHeight: 1.6 }}>
          <BotAvatar size={28} /> AI Report Bot: Daily Summary Report
        </div>
      </div>
    </div>
  );
};

export const S5Managers: React.FC = () => {
  const f = useCurrentFrame();
  const sendAt = wf("s5", "Manager");
  const lineStart = sendAt + 14;
  const ackRow = wf("s5", "ដោយមិនចាំបាច់");
  const replyAt = wf("s5", "ពួកគេអាចសម្រេចចិត្ត");
  const msgP = pop(f, sendAt);

  return (
    <AbsoluteFill>
      <Background hue={C.ai2} />
      <Corner />
      <SceneTitle step="ជំហានទី ៤" title="ផ្ញើ Summary Report ទៅ Manager" size={54} />

      <div style={{ position: "absolute", left: 140, top: 205 }}>
        <ChatWindow
          width={980}
          height={745}
          scale={1.15}
          title="Management Team"
          subtitle="CEO • General Manager • AI Report Bot"
          avatar={<InitialAvatar size={52} color="#0EA5E9" letter="M" />}
        >
          {/* Summary message */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 12,
              opacity: f < sendAt ? 0 : Math.min(1, msgP * 1.4),
              translate: `0px ${interpolate(msgP, [0, 1], [30, 0])}px`,
            }}
          >
            <BotAvatar size={44} />
            <div
              style={{
                background: C.bubbleBot,
                borderRadius: "18px 18px 18px 5px",
                padding: "12px 22px 10px",
                fontFamily: BATT,
                color: C.text,
                width: 820,
                border: "1.5px solid rgba(34,211,238,0.25)",
              }}
            >
              <div style={{ color: C.ai2, fontWeight: 700, fontSize: 20, lineHeight: 1.5 }}>AI Report Bot</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 700, fontSize: 30, lineHeight: 1.6 }}>
                <DocIcon size={34} /> Daily Summary Report
              </div>
              <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                {LINES.map((l, i) => {
                  const g = GROUPS[l.g];
                  const p = ease(f, lineStart + i * 8, 12);
                  return (
                    <div key={g.id} style={{ display: "flex", gap: 12, fontSize: 24, lineHeight: 1.75, opacity: p, translate: `${interpolate(p, [0, 1], [16, 0])}px 0px` }}>
                      <span style={{ color: g.color, fontWeight: 700, width: 210, flexShrink: 0 }}>{g.name.replace(" Team", "")}</span>
                      <span>{l.text}</span>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 8,
                  paddingTop: 8,
                  borderTop: "1px solid rgba(255,255,255,0.12)",
                  opacity: ease(f, lineStart + 46, 12),
                }}
              >
                <div style={{ color: C.amber, fontWeight: 700, fontSize: 25, lineHeight: 1.7 }}>ត្រូវចាត់ការ៖</div>
                {ACTIONS.map((a, i) => (
                  <div key={a} style={{ fontSize: 24, lineHeight: 1.75, opacity: ease(f, lineStart + 52 + i * 8, 12) }}>
                    {i + 1}. {a}
                  </div>
                ))}
              </div>
              <div style={{ textAlign: "right", fontSize: 16, color: C.muted, lineHeight: 1.3 }}>5:10 PM</div>
            </div>
          </div>
          <Bubble
            at={replyAt}
            who="staff"
            name="CEO"
            color="#0EA5E9"
            letter="C"
            text="អរគុណ! Operations សូមដោះស្រាយការដឹកយឺតថ្ងៃនេះ។"
            time="5:12 PM"
            scale={1.15}
          />
        </ChatWindow>
      </div>

      {/* Right column */}
      <div style={{ position: "absolute", left: 1180, top: 250, display: "flex", flexDirection: "column", gap: 26 }}>
        <Notification at={wf("s5", "ទទួលបាន")} role="CEO" color="#0EA5E9" letter="C" />
        <Notification at={wf("s5", "ទទួលបាន") + 10} role="General Manager" color="#14B8A6" letter="G" />
        <div
          style={{
            marginTop: 30,
            width: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: ease(f, ackRow, 16),
            translate: `0px ${interpolate(ease(f, ackRow, 16), [0, 1], [30, 0])}px`,
            fontFamily: BATT,
          }}
        >
          <div style={{ textAlign: "center", width: 230 }}>
            <div style={{ position: "relative", height: 110, display: "flex", justifyContent: "center" }}>
              {[0, 1, 2, 3, 4].map((k) => (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    top: k * 12,
                    left: 40 + k * 10,
                    width: 130,
                    height: 44,
                    borderRadius: 12,
                    background: GROUPS[k].color,
                    opacity: 0.85,
                    border: "2px solid rgba(0,0,0,0.25)",
                  }}
                />
              ))}
            </div>
            <div style={{ color: C.muted, fontSize: 25, lineHeight: 1.6, marginTop: 6 }}>សារពី ៥ Group</div>
          </div>
          <svg width={110} height={40} viewBox="0 0 110 40">
            <path d="M5 20h88M80 7l15 13-15 13" stroke={C.ai2} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ textAlign: "center", width: 230 }}>
            <div style={{ height: 110, display: "flex", justifyContent: "center", alignItems: "center" }}>
              <DocIcon size={110} />
            </div>
            <div style={{ color: C.text, fontWeight: 700, fontSize: 25, lineHeight: 1.6, marginTop: 6 }}>Summary តែមួយ</div>
          </div>
        </div>
      </div>

      <Voice id="s5" />
    </AbsoluteFill>
  );
};
