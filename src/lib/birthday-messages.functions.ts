import { createServerFn } from "@tanstack/react-start";
import { saveBirthdayFeedback } from "./birthday-messages.server";

const ALLOWED_OPTIONS = [
  "🥰 很温馨，很有心意",
  "😍 设计得很漂亮",
  "✨ 动画和特效很惊喜",
  "💗 感觉很浪漫",
  "😂 有趣又好玩",
  "🥹 有点感动",
  "👏 没想到是你做的",
  "🌟 整体体验非常棒",
];

const PAGE_PATHS = [
  "/",
  "/balloons",
  "/cake",
  "/gifts",
  "/morning",
  "/afternoon",
  "/evening",
  "/wishes",
];

type VisitContext = {
  pages: string[];
  activities: {
    morning: string[];
    afternoon: string[];
    evening: string[];
    wishes: string[];
  };
};

function validTextList(value: unknown, maxLength: number): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= 40 &&
    value.every(
      (item) => typeof item === "string" && item.trim().length <= maxLength,
    )
  );
}

export const submitBirthdayFeedback = createServerFn({
  method: "POST",
})
  .validator(
    (data: {
      selected: string[];
      customText: string;
      visitContext: VisitContext;
    }) => {
      if (
        !data ||
        !Array.isArray(data.selected) ||
        typeof data.customText !== "string" ||
        !data.visitContext ||
        !validTextList(data.visitContext.pages, 120) ||
        !data.visitContext.activities ||
        !validTextList(data.visitContext.activities.morning, 160) ||
        !validTextList(data.visitContext.activities.afternoon, 160) ||
        !validTextList(data.visitContext.activities.evening, 160) ||
        !validTextList(data.visitContext.activities.wishes, 160)
      ) {
        throw new Error("提交内容格式不正确。");
      }

      if (data.selected.length > ALLOWED_OPTIONS.length) {
        throw new Error("选择的内容太多了。");
      }

      const selected = data.selected.filter((item) =>
        ALLOWED_OPTIONS.includes(item),
      );
      const customText = data.customText.trim();

      if (customText.length > 500) {
        throw new Error("补充内容不能超过 500 个字符。");
      }

      if (selected.length === 0 && !customText) {
        throw new Error("请至少选择一项感受，或写下一点想法。");
      }

      const visitContext: VisitContext = {
        pages: data.visitContext.pages.filter((page) => PAGE_PATHS.includes(page)),
        activities: {
          morning: data.visitContext.activities.morning.map((item) => item.trim()).filter(Boolean),
          afternoon: data.visitContext.activities.afternoon.map((item) => item.trim()).filter(Boolean),
          evening: data.visitContext.activities.evening.map((item) => item.trim()).filter(Boolean),
          wishes: data.visitContext.activities.wishes.map((item) => item.trim()).filter(Boolean),
        },
      };

      return { selected, customText, visitContext };
    },
  )
  .handler(async ({ data }) => {
    return saveBirthdayFeedback(data);
  });
