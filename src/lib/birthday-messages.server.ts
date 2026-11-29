import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const cloudbase = require("@cloudbase/js-sdk");
import nodemailer from "nodemailer";

const FEEDBACK_OPTIONS = [
  "🥰 很温馨，很有心意",
  "😍 设计得很漂亮",
  "✨ 动画和特效很惊喜",
  "💗 感觉很浪漫",
  "😂 有趣又好玩",
  "🥹 有点感动",
  "👏 没想到是你做的",
  "🌟 整体体验非常棒",
];

type FeedbackInput = {
  selected: string[];
  customText: string;
  visitContext: {
    pages: string[];
    activities: {
      morning: string[];
      afternoon: string[];
      evening: string[];
      wishes: string[];
    };
  };
};

function pageLabel(path: string) {
  const labels: Record<string, string> = {
    "/": "封面",
    "/balloons": "气球",
    "/cake": "蛋糕",
    "/gifts": "礼物",
    "/morning": "早晨",
    "/afternoon": "下午",
    "/evening": "夜晚",
    "/wishes": "愿望与反馈",
  };
  return labels[path] ?? path;
}

function activitySection(title: string, items: string[]) {
  return [title, ...(items.length ? items.map((item) => `- ${item}`) : ["- 没有记录到选择"]), ""];
}

export async function saveBirthdayFeedback(input: FeedbackInput) {
  const selected = input.selected.filter((item) =>
    FEEDBACK_OPTIONS.includes(item),
  );

  const customText = input.customText.trim().slice(0, 500);
  const message = [...selected, ...(customText ? [`补充留言：${customText}`] : [])]
    .join("\n");

  if (!message) {
    throw new Error("请至少选择一项感受，或写下一点想法。");
  }

  const env = process.env.CLOUDBASE_ENV_ID;
  const accessKey = process.env.CLOUDBASE_APIKEY;

  if (!env || !accessKey) {
    throw new Error("CloudBase 配置不完整，请检查服务端环境变量。");
  }

  const app = cloudbase.init({
    env,
    accessKey,
  });

  const { error } = await app
    .rdb()
    .from("birthday_messages")
    .insert({
      nickname: "朋友",
      message,
    });

  if (error) {
    console.error("生日网站反馈保存失败：", error);
    throw new Error("反馈保存失败，请稍后再试。");
  }

  // 数据保存成功后，再尝试发送邮件。
  // 即使邮件发送失败，也不会影响已经保存的反馈。
  let emailSent = false;

  try {
    const emailUser = process.env.QQ_SMTP_USER;
    const emailPassword = process.env.QQ_SMTP_AUTH_CODE;
    const notifyEmail = process.env.NOTIFY_EMAIL;

    if (emailUser && emailPassword && notifyEmail) {
      const transporter = nodemailer.createTransport({
        host: "smtp.qq.com",
        port: 465,
        secure: true,
        auth: {
          user: emailUser,
          pass: emailPassword,
        },
      });

      await transporter.sendMail({
        from: emailUser,
        to: notifyEmail,
        subject: "💌 收到一条生日网站体验反馈",
        text: [
          "有人刚刚提交了你生日网站的体验反馈！",
          "",
          "【朋友对网站的感受】",
          message,
          "",
          "【本次浏览记录】",
          "浏览过的页面：",
          ...(input.visitContext.pages.length
            ? input.visitContext.pages.map((page) => `- ${pageLabel(page)}`)
            : ["- 暂无页面记录"]),
          "",
          ...activitySection("☀️ 早晨选择：", input.visitContext.activities.morning),
          ...activitySection("🌤️ 下午选择：", input.visitContext.activities.afternoon),
          ...activitySection("🌙 夜晚选择：", input.visitContext.activities.evening),
          ...activitySection("⭐ 愿望选择：", input.visitContext.activities.wishes),
          "说明：浏览记录为匿名记录，只包含页面和主动选择的内容，不包含姓名或联系方式。",
          "",
          `提交时间：${new Date().toLocaleString("zh-CN", {
            timeZone: "Asia/Shanghai",
          })}`,
        ].join("\n"),
      });

      emailSent = true;
    }
  } catch (error) {
    console.error("反馈邮件发送失败：", error);
  }

  return {
    success: true,
    emailSent,
  };
}