import nodemailer from "nodemailer";

type MailConfig = {
  user: string;
  password: string;
  recipient: string;
};

function getMailConfig(): MailConfig {
  const user = process.env.QQ_SMTP_USER;
  const password = process.env.QQ_SMTP_AUTH_CODE;
  const recipient = process.env.NOTIFY_EMAIL;

  if (!user || !password || !recipient) {
    throw new Error("邮件服务配置不完整，请检查服务端环境变量。");
  }

  return { user, password, recipient };
}

async function sendNotification(subject: string, text: string) {
  const { user, password, recipient } = getMailConfig();
  const transporter = nodemailer.createTransport({
    host: "smtp.qq.com",
    port: 465,
    secure: true,
    auth: { user, pass: password },
  });

  await transporter.sendMail({
    from: user,
    to: recipient,
    subject,
    text,
  });
}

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

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" });
}

export type VisitorSummary = {
  sessionId: string;
  openedAt: string;
  lastActivityAt: string;
  pages: string[];
  activities: {
    morning: string[];
    afternoon: string[];
    evening: string[];
    wishes: string[];
  };
};

export async function emailVisitorOpened(input: {
  sessionId: string;
  openedAt: string;
  firstPage: string;
}) {
  await sendNotification(
    "👀 有人打开了你的生日网站",
    [
      "有人刚刚打开了你的生日网站！",
      "",
      `打开时间：${formatTime(input.openedAt)}`,
      `进入页面：${pageLabel(input.firstPage)}`,
      "",
      "访客为匿名记录，没有收集姓名或联系方式。",
    ].join("\n"),
  );
}

export async function emailVisitorSummary(input: VisitorSummary) {
  const durationMs =
    new Date(input.lastActivityAt).getTime() - new Date(input.openedAt).getTime();
  const durationText =
    Number.isFinite(durationMs) && durationMs >= 0
      ? `${Math.floor(durationMs / 60000)} 分钟`
      : "未知";

  const section = (title: string, items: string[]) => [
    title,
    ...(items.length ? items.map((item) => `- ${item}`) : ["- 没有选择内容"]),
    "",
  ];

  const text = [
    "这是一位朋友本次浏览生日网站的操作汇总。",
    "",
    `打开时间：${formatTime(input.openedAt)}`,
    `最后操作时间：${formatTime(input.lastActivityAt)}`,
    `浏览时长（按记录的操作估算）：${durationText}`,
    "",
    "浏览过的页面：",
    ...(input.pages.length ? input.pages.map((page) => `- ${pageLabel(page)}`) : ["- 未记录"]),
    "",
    ...section("☀️ 早晨选择：", input.activities.morning),
    ...section("🌤️ 下午选择：", input.activities.afternoon),
    ...section("🌙 夜晚选择：", input.activities.evening),
    ...section("⭐ 愿望选择：", input.activities.wishes),
    "说明：本邮件只汇总访客在本次浏览期间主动选择的内容，不包含真实身份信息。",
  ].join("\n");

  await sendNotification("💌 生日网站访客操作汇总", text);
}
