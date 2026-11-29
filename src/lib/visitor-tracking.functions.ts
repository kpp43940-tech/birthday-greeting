import { createServerFn } from "@tanstack/react-start";
import {
  emailVisitorOpened,
  emailVisitorSummary,
  type VisitorSummary,
} from "./visitor-tracking.server";

function validTextList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= 40 &&
    value.every((item) => typeof item === "string" && item.length <= 160)
  );
}

export const notifyVisitorOpened = createServerFn({ method: "POST" })
  .validator((data: { sessionId: string; openedAt: string; firstPage: string }) => {
    if (
      !data ||
      typeof data.sessionId !== "string" ||
      data.sessionId.length > 80 ||
      typeof data.openedAt !== "string" ||
      Number.isNaN(Date.parse(data.openedAt)) ||
      typeof data.firstPage !== "string" ||
      !data.firstPage.startsWith("/") ||
      data.firstPage.length > 120
    ) {
      throw new Error("访客打开记录格式不正确。");
    }

    return data;
  })
  .handler(async ({ data }) => {
    await emailVisitorOpened(data);
    return { success: true };
  });

export const sendVisitorSummary = createServerFn({ method: "POST" })
  .validator((data: VisitorSummary) => {
    if (
      !data ||
      typeof data.sessionId !== "string" ||
      data.sessionId.length > 80 ||
      typeof data.openedAt !== "string" ||
      Number.isNaN(Date.parse(data.openedAt)) ||
      typeof data.lastActivityAt !== "string" ||
      Number.isNaN(Date.parse(data.lastActivityAt)) ||
      !validTextList(data.pages) ||
      !data.activities ||
      !validTextList(data.activities.morning) ||
      !validTextList(data.activities.afternoon) ||
      !validTextList(data.activities.evening) ||
      !validTextList(data.activities.wishes)
    ) {
      throw new Error("访客操作汇总格式不正确。");
    }

    return data;
  })
  .handler(async ({ data }) => {
    await emailVisitorSummary(data);
    return { success: true };
  });
