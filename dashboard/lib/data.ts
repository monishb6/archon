/**
 * Personal life data — mocked but realistic enough to make the OS feel inhabited.
 * Replace these with real sources (Notion API, calendar, GitHub, Linear, etc.) later.
 */

export type Status = "ok" | "warn" | "alert" | "info" | "muted";

export type Course = {
  code: string;
  name: string;
  grade: number;
  trend: "up" | "down" | "flat";
  next: string;
};

export type Application = {
  company: string;
  role: string;
  stage: "applied" | "OA" | "phone" | "onsite" | "offer" | "rejected";
  deadline?: string;
  status: Status;
};

export type Project = {
  name: string;
  blurb: string;
  progress: number; // 0..1
  lastCommit: string;
  status: Status;
};

export type Habit = {
  name: string;
  streak: number;
  target: string;
  doneToday: boolean;
};

export const academic: Course[] = [
  { code: "CMSC471", name: "intro to AI",         grade: 0.94, trend: "up",   next: "wed · pset 4" },
  { code: "CMSC433", name: "programming languages", grade: 0.88, trend: "up",  next: "fri · midterm" },
  { code: "MATH410", name: "real analysis",        grade: 0.82, trend: "flat", next: "mon · hw 9" },
];

export const career: Application[] = [
  { company: "capital one",  role: "swe intern",   stage: "OA",     deadline: "23:59 today", status: "alert" },
  { company: "scale ai",     role: "ml intern",    stage: "phone",  deadline: "thu 14:00",   status: "warn" },
  { company: "anthropic",    role: "swe intern",   stage: "applied",                          status: "info" },
  { company: "stripe",       role: "swe intern",   stage: "onsite", deadline: "fri",          status: "warn" },
  { company: "ramp",         role: "swe intern",   stage: "applied",                          status: "muted" },
];

export const startup = {
  name: "SoCart",
  tagline: "e-commerce platform for social sellers",
  website: "socart.app",
  github: "github.com/SoCart-Limited",
  codebase: "~/Developer/SoCart_Limited",
  stage: "seed · building v2",
  metrics: {
    activeUsers: 142,
    mrr: 2800,
    growth: 0.18,
    openIssues: 7,
  },
  thisWeek: [
    "ship seller onboarding v2 flow",
    "fix payment webhook reliability",
    "partner outreach · 3 intro calls",
  ],
  cofounder: "leila k.",
  burn: 800,
};

export const projects: Project[] = [
  {
    name: "argos-core",
    blurb: "main agent runtime · streaming context graph",
    progress: 0.62,
    lastCommit: "2h ago · feat: incremental ast diffs",
    status: "ok",
  },
  {
    name: "personal_os",
    blurb: "this dashboard · life kernel",
    progress: 0.18,
    lastCommit: "12m ago · init",
    status: "info",
  },
  {
    name: "umd-courseload",
    blurb: "scheduling solver for umd cs students",
    progress: 0.85,
    lastCommit: "3d ago · fix: prereq cycles",
    status: "ok",
  },
];

export const health = {
  sleep: { last: 7.2, target: 7.5, trend7d: 6.8 },
  workouts: { week: 3, target: 4 },
  habits: [
    { name: "lift",     streak: 12, target: "4×/wk",    doneToday: true  },
    { name: "read",     streak: 38, target: "30m/day",  doneToday: true  },
    { name: "no doom",  streak: 4,  target: "0min/day", doneToday: false },
    { name: "journal",  streak: 21, target: "5m/day",   doneToday: true  },
  ] as Habit[],
};

export const finance = {
  net: 18420,
  monthlyBurn: 1240,
  runway: 14,
  highlights: [
    "rent      −1100",
    "groceries −215",
    "stipend   +800",
  ],
};

export const calendar = [
  { time: "09:00", text: "cs471 lecture",            kind: "info"  as Status },
  { time: "11:30", text: "argos sync · leila",       kind: "ok"    as Status },
  { time: "14:00", text: "capital one OA",           kind: "alert" as Status },
  { time: "17:00", text: "lift · push day",          kind: "info"  as Status },
  { time: "20:00", text: "deep work · embeddings",   kind: "info"  as Status },
];

export const alerts = [
  { kind: "alert" as Status, text: "capital one OA expires 23:59 today" },
  { kind: "warn"  as Status, text: "stripe onsite — friday · need answer by thu" },
  { kind: "info"  as Status, text: "real analysis hw 9 due monday" },
];

export const profile = {
  name: "monish",
  handle: "@monishb",
  school: "umd · cs/math · senior",
  uptimeYears: 2,
  uptimeMonths: 4,
  kernel: "monish-os v2.4.1",
};
