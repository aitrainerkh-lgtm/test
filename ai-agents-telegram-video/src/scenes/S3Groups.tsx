import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Background,
  Bubble,
  ChatWindow,
  CheckIcon,
  Corner,
  InitialAvatar,
  SceneTitle,
  Voice,
} from "../components";
import { BATT, C, GROUPS, ease, pop, wf } from "../theme";

const PANEL_W = 328;
const PANEL_H = 680;
const GAP = 18;
const LEFT = (1920 - (PANEL_W * 5 + GAP * 4)) / 2;

export const S3Groups: React.FC = () => {
  const f = useCurrentFrame();
  const askAt = wf("s3", "ផ្ញើសារទៅគ្រប់");
  const replyAt = wf("s3", "បុគ្គលិកគ្រាន់តែវាយ");
  const ackAt = wf("s3", "ឆ្លើយតបភ្លាមៗ");
  const missAt = wf("s3", "បើក្រុមណាមិនទាន់ផ្ញើ");
  const remindAt = wf("s3", "នឹងរំលឹក") - 4;

  const reply = [0, 1, 2, 3].map((i) => replyAt + i * 14);
  const ack = [0, 1, 2, 3].map((i) => Math.max(reply[i] + 22, ackAt + i * 6));
  const branchReply = remindAt + 26;
  const branchAck = branchReply + 18;
  const acks = [...ack, branchAck];
  const received = acks.filter((a) => f >= a).length;
  const missGlow =
    f >= missAt && f < branchReply
      ? 0.5 + 0.5 * Math.sin((f - missAt) / 4)
      : 0;

  const counterP = ease(f, askAt, 16);
  return (
    <AbsoluteFill>
      <Background hue={C.tg} />
      <Corner />
      <SceneTitle step="ជំហានទី ២" title="AI Agent ធ្វើការក្នុង Group" size={54} />

      {/* Counter */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 60,
          opacity: counterP,
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: BATT,
          fontSize: 28,
          fontWeight: 700,
          color: C.text,
          background: "rgba(23,33,43,0.9)",
          border: `2px solid ${received === 5 ? C.green : "rgba(255,255,255,0.12)"}`,
          borderRadius: 40,
          padding: "6px 26px",
          lineHeight: 1.6,
        }}
      >
        <CheckIcon size={30} progress={received / 5} />
        Report ទទួលបាន
        <span style={{ color: received === 5 ? C.green : C.ai2, fontSize: 34 }}>
          {received}/5
        </span>
      </div>

      {GROUPS.map((g, i) => {
        const inP = pop(f, i * 4);
        const isBranch = i === 4;
        const accent = interpolate(f, [acks[i], acks[i] + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={g.id}
            style={{
              position: "absolute",
              left: LEFT + i * (PANEL_W + GAP),
              top: 208,
              opacity: Math.min(1, inP * 1.4),
              translate: `0px ${interpolate(inP, [0, 1], [50, 0])}px`,
            }}
          >
            <ChatWindow
              width={PANEL_W}
              height={PANEL_H}
              title={g.name}
              subtitle={accent ? "Report បានទទួល" : "Telegram Group"}
              avatar={<InitialAvatar size={46} color={g.color} letter={g.initials} />}
              highlight={isBranch ? missGlow : 0}
            >
              <Bubble
                at={askAt + i * 5}
                who="bot"
                name="AI Report Bot"
                text={"សួស្តីក្រុម! សូមផ្ញើ Daily Report ថ្ងៃនេះ មុនម៉ោង 5:00 PM។"}
                time="4:30 PM"
              />
              {!isBranch ? (
                <>
                  <Bubble
                    at={reply[i]}
                    who="staff"
                    name={g.staff}
                    color={g.color}
                    letter={g.staff[0]}
                    text={g.report}
                    time={g.time}
                  />
                  <Bubble
                    at={ack[i]}
                    who="bot"
                    name="AI Report Bot"
                    tone="ok"
                    text={`បានទទួល។ អរគុណ ${g.staff}!`}
                  />
                </>
              ) : (
                <>
                  <Bubble
                    at={remindAt}
                    who="bot"
                    name="AI Report Bot"
                    tone="warn"
                    text={"រំលឹក៖ Branch Office មិនទាន់ផ្ញើ Report ទេ។"}
                    time="5:01 PM"
                  />
                  <Bubble
                    at={branchReply}
                    who="staff"
                    name={g.staff}
                    color={g.color}
                    letter={g.staff[0]}
                    text={g.report}
                    time={g.time}
                  />
                  <Bubble
                    at={branchAck}
                    who="bot"
                    name="AI Report Bot"
                    tone="ok"
                    text={`បានទទួល។ អរគុណ ${g.staff}!`}
                  />
                </>
              )}
            </ChatWindow>
          </div>
        );
      })}

      <Voice id="s3" />
    </AbsoluteFill>
  );
};
