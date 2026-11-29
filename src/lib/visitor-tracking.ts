import {
  notifyVisitorOpened,
  sendVisitorSummary,
} from "./visitor-tracking.functions";

const STORAGE_KEY = "birthday-visitor-session-v1";
const IDLE_MS = 2 * 60 * 1000;

type ActivityKey = "morning" | "afternoon" | "evening" | "wishes";

type VisitorState = {
  sessionId: string;
  openedAt: string;
  lastActivityAt: string;
  pages: string[];
  activities: Record<ActivityKey, string[]>;
  summarySent: boolean;
};

let idleTimer: ReturnType<typeof setTimeout> | undefined;

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readState(): VisitorState | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as VisitorState;
  } catch {
    return null;
  }
}

function writeState(state: VisitorState) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Tracking is optional; a storage restriction must not break the website.
  }
}

function createState(firstPage: string): VisitorState {
  const now = new Date().toISOString();
  return {
    sessionId: newId(),
    openedAt: now,
    lastActivityAt: now,
    pages: [firstPage],
    activities: {
      morning: [],
      afternoon: [],
      evening: [],
      wishes: [],
    },
    summarySent: false,
  };
}

function scheduleSummary() {
  if (idleTimer) clearTimeout(idleTimer);
  const state = readState();
  if (!state || state.summarySent) return;

  idleTimer = setTimeout(() => {
    void flushSummary();
  }, IDLE_MS);
}

async function flushSummary() {
  const state = readState();
  if (!state || state.summarySent) return;

  try {
    await sendVisitorSummary({ data: state });
    const latest = readState();
    if (latest?.sessionId === state.sessionId) {
      latest.summarySent = true;
      writeState(latest);
    }
  } catch (error) {
    console.error("访客操作汇总发送失败：", error);
    // Retry after another idle period; never interrupt the visitor's browsing.
    scheduleSummary();
  }
}

/** Call on the initial page and every client-side route change. */
export function trackVisitorPage(path: string) {
  if (typeof window === "undefined") return;

  let state = readState();
  if (!state) {
    state = createState(path);
    writeState(state);
    void notifyVisitorOpened({
      data: {
        sessionId: state.sessionId,
        openedAt: state.openedAt,
        firstPage: path,
      },
    }).catch((error) => {
      console.error("访客打开通知发送失败：", error);
    });
  } else if (state.pages[state.pages.length - 1] !== path) {
    state.pages = [...state.pages, path].slice(-40);
    state.lastActivityAt = new Date().toISOString();
    writeState(state);
  }

  scheduleSummary();
}

function updateActivity(key: ActivityKey, values: string[]) {
  if (typeof window === "undefined") return;

  let state = readState();
  if (!state) {
    trackVisitorPage(window.location.pathname);
    state = readState();
  }
  if (!state) return;

  state.activities[key] = values
    .filter((value) => typeof value === "string")
    .map((value) => value.trim().slice(0, 160))
    .filter(Boolean)
    .slice(0, 40);
  state.lastActivityAt = new Date().toISOString();
  writeState(state);
  scheduleSummary();
}

export type VisitorFeedbackContext = {
  pages: string[];
  activities: Record<ActivityKey, string[]>;
};

/** Read the current anonymous visit selections for the final feedback email. */
export function getVisitorFeedbackContext(): VisitorFeedbackContext {
  const state = readState();
  return {
    pages: state?.pages ?? [],
    activities: state?.activities ?? {
      morning: [],
      afternoon: [],
      evening: [],
      wishes: [],
    },
  };
}

export function trackDiarySelection(
  part: "morning" | "afternoon" | "evening",
  values: string[],
) {
  updateActivity(part, values);
}

export function trackWishSelection(values: string[]) {
  updateActivity("wishes", values);
}
