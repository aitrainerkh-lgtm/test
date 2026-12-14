import { Easing, interpolate, spring, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import vo from "./vo.json";
import fonts from "./fonts.json";

// Khmer house fonts (Moul for headings, Battambang for body), bundled locally.
for (const f of fonts) {
  loadFont({
    family: f.family,
    url: staticFile(`fonts/${f.file}`),
    weight: f.weight,
    unicodeRange: f.unicodeRange,
  });
}
export const MOUL = "Moul, 'Khmer OS Muol Light', serif";
export const BATT = "Battambang, 'Khmer OS Battambang', sans-serif";

export const FPS = 30;
export const LEAD = 10; // frames before the voice starts in each scene
export const TAIL = 22; // frames after the voice ends
export const TRANSITION = 12;

export const C = {
  bg1: "#060E22",
  bg2: "#10224A",
  tg: "#2AABEE",
  ai1: "#7C5CFF",
  ai2: "#22D3EE",
  green: "#22C55E",
  amber: "#F59E0B",
  text: "#F1F5FF",
  muted: "#9FB0D0",
  panel: "#0E1621",
  panelHeader: "#17212B",
  bubble: "#182533",
  bubbleBot: "#1E2C45",
};

export type SceneId = keyof typeof vo;

export const sceneFrames = (id: SceneId) =>
  LEAD + Math.ceil(vo[id].dur * FPS) + (id === "s7" ? 55 : TAIL);

export const SCENES: SceneId[] = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"];

export const TOTAL_FRAMES =
  SCENES.reduce((a, id) => a + sceneFrames(id), 0) -
  (SCENES.length - 1) * TRANSITION;

/** Frame (within the scene) at which a spoken word starts. */
export const wf = (id: SceneId, token: string, nth = 0) => {
  const hits = vo[id].words.filter((w) => w.w.includes(token));
  if (!hits[nth]) throw new Error(`Word "${token}" not found in ${id}`);
  return LEAD + Math.round(hits[nth].s * FPS);
};

export const VO = vo;

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const ease = (frame: number, start: number, dur = 18) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

export const pop = (frame: number, start: number) =>
  spring({
    frame: frame - start,
    fps: FPS,
    config: { damping: 13, stiffness: 140, mass: 0.8 },
  });

export const fadeOut = (frame: number, start: number, dur = 12) =>
  interpolate(frame, [start, start + dur], [1, 0], clamp);

export type Group = {
  id: string;
  name: string;
  kh: string;
  color: string;
  initials: string;
  staff: string;
  report: string;
  time: string;
};

export const GROUPS: Group[] = [
  { id: "sales", name: "Sales Team", kh: "ក្រុមលក់", color: "#F97316", initials: "S", staff: "Dara", report: "លក់បាន 12 Deal\nចំណូល $8,400", time: "4:41 PM" },
  { id: "ops", name: "Operations Team", kh: "ក្រុមប្រតិបត្តិការ", color: "#22C55E", initials: "O", staff: "Sokha", report: "ដឹកជញ្ជូន 18 ជើង\nយឺត 2 ជើង", time: "4:44 PM" },
  { id: "fin", name: "Finance Team", kh: "ក្រុមហិរញ្ញវត្ថុ", color: "#EAB308", initials: "F", staff: "Vanna", report: "Cash In $5,200\nCash Out $3,100", time: "4:47 PM" },
  { id: "hr", name: "HR & Admin Team", kh: "ក្រុម HR និង Admin", color: "#EC4899", initials: "H", staff: "Sreyleak", report: "បុគ្គលិកឈប់សម្រាក\n2 នាក់", time: "4:52 PM" },
  { id: "branch", name: "Branch Office", kh: "ក្រុមសាខា", color: "#8B5CF6", initials: "B", staff: "Rithy", report: "ចំណូល $2,300\nស្តុកទំនិញ A ជិតអស់", time: "5:06 PM" },
];
