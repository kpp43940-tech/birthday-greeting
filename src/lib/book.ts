/** The birthday person. Change the name here only. */
export const NAME = "蔡嘉蕊";

/** Story pages in reading order; the cover lives at "/". */
export const PAGES = [
  { to: "/balloons", label: "气球" },
  { to: "/cake", label: "蛋糕" },
  { to: "/gifts", label: "礼物" },
  { to: "/morning", label: "早晨" },
  { to: "/afternoon", label: "下午" },
  { to: "/evening", label: "夜晚" },
  { to: "/wishes", label: "愿望" },
] as const;

export type PagePath = (typeof PAGES)[number]["to"];

const NUMS = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

export function pageNo(path: PagePath) {
  const i = PAGES.findIndex((p) => p.to === path);
  return `第${NUMS[i] ?? i + 1}页`;
}

export function pageHead(title: string, description: string) {
  const full = `${title} · ${NAME}的生日绘本`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export type DayItem = { time: string; text: string };

/** Preset story of the birthday itself, one entry per page. */
export const DAY = {
  morning: {
    title: "早晨 · 被祝福叫醒",
    hint: "生日这一天，是这样开始的",
    items: [
      { time: "08:30", text: "睡到自然醒，被第一条“生日快乐”叫醒" },
      { time: "09:00", text: "吃了一碗卧着荷包蛋的长寿面" },
      { time: "10:00", text: "换上最喜欢的衣服，对镜子说“今天我最大”" },
      { time: "11:00", text: "收到一束偷偷订好的花" },
    ],
  },
  afternoon: {
    title: "下午 · 出门去玩",
    hint: "阳光正好，适合做所有喜欢的事",
    items: [
      { time: "12:30", text: "去吃了惦记很久的那家餐厅" },
      { time: "14:00", text: "逛街，给自己挑了一件生日礼物" },
      { time: "15:30", text: "喝了一杯加满小料的奶茶" },
      { time: "17:00", text: "在夕阳下拍了一百张照片，选出最好看的一张" },
    ],
  },
  evening: {
    title: "夜晚 · 蛋糕和星星",
    hint: "最重要的人，都在身边",
    items: [
      { time: "19:00", text: "和最重要的人围在一起吃晚饭" },
      { time: "20:30", text: "关灯、唱生日歌、许愿、吹蜡烛" },
      { time: "21:30", text: "拆礼物，每一个都认真惊喜" },
      { time: "23:59", text: "带着满满的喜欢，安心睡着" },
    ],
  },
} satisfies Record<string, { title: string; hint: string; items: DayItem[] }>;

export type DayPart = keyof typeof DAY;

export const PRESET_WISHES = [
  "永远被爱包围",
  "平安又健康",
  "想去的地方都能到达",
  "每天都有好吃的",
  "烦恼统统绕道走",
  "心想事成",
];
