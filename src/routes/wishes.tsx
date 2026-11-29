import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/birthday/BookPage";
import { NightSky } from "@/components/birthday/NightSky";
import { NAME, pageHead, pageNo } from "@/lib/book";
import { submitBirthdayFeedback } from "@/lib/birthday-messages.functions";
import { getVisitorFeedbackContext } from "@/lib/visitor-tracking";

export const Route = createFileRoute("/wishes")({
  head: () =>
    pageHead(
      "把愿望挂上夜空",
      "点夜空放烟花，挑一个愿望或写下自己的，让它变成一颗星星。",
    ),
  component: WishesPage,
});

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

function WishesPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [customText, setCustomText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  function toggleOption(option: string) {
    setSelected((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option],
    );
  }

  async function handleSubmit() {
    if (selected.length === 0 && !customText.trim()) {
      setStatus("先选一项感受，或者写点什么吧～");
      return;
    }

    setSubmitting(true);
    setStatus("");

    try {
      const result = await submitBirthdayFeedback({
        data: {
          selected,
          customText,
          visitContext: getVisitorFeedbackContext(),
        },
      });

      if (result.success) {
        setSelected([]);
        setCustomText("");
        setStatus(
          result.emailSent
            ? "反馈收到啦！谢谢你认真逛完这个网站 💗"
            : "反馈已经保存啦！谢谢你的喜欢 💗",
        );
      }
    } catch (error) {
      console.error(error);
      setStatus(
        error instanceof Error
          ? error.message
          : "提交失败了，请稍后再试～",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <BookPage path="/wishes">
      {() => (
        <>
          <NightSky name={NAME} no={pageNo("/wishes")} />

          <div className="px-4 pb-8 text-center">
            <p className="font-hand text-3xl">
              故事讲完了，但快乐才刚刚开始。
            </p>
            <p className="mt-2 font-display text-xl text-coral">
              {NAME}，生日快乐！
            </p>
          </div>

          <section className="mx-auto mb-12 w-full max-w-xl px-5">
            <div className="rounded-3xl border border-pink-200/70 bg-white/80 p-5 shadow-lg shadow-pink-100/40 backdrop-blur-sm sm:p-7">
              <div className="mb-5 text-center">
                <div className="mb-2 text-4xl">💌</div>
                <h2 className="font-display text-2xl text-coral">
                  留下你对这个网站的感受
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  逛完这个小网站，有什么想对我说的吗？
                </p>
              </div>

              <p className="mb-3 text-sm font-medium text-gray-700">
                选择你真实的感受吧，可以多选哦～
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FEEDBACK_OPTIONS.map((option) => {
                  const active = selected.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleOption(option)}
                      aria-pressed={active}
                      className={`rounded-2xl border px-3 py-3 text-left text-sm transition-all ${
                        active
                          ? "border-pink-400 bg-pink-100 text-pink-700 shadow-sm"
                          : "border-pink-100 bg-white text-gray-600 hover:border-pink-300 hover:bg-pink-50"
                      }`}
                    >
                      {active ? "💗 " : ""}
                      {option}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="feedback-message"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  还有什么想对网站说的吗？（选填）
                </label>

                <textarea
                  id="feedback-message"
                  value={customText}
                  onChange={(event) => setCustomText(event.target.value)}
                  maxLength={500}
                  rows={4}
                  placeholder="比如：我最喜欢哪个页面、有什么建议，或者其他想说的话……"
                  className="w-full resize-none rounded-2xl border border-pink-100 bg-white p-3 text-sm text-gray-700 outline-none transition focus:border-pink-300 focus:ring-2 focus:ring-pink-100"
                />

                <p className="mt-1 text-right text-xs text-gray-400">
                  {customText.length}/500
                </p>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="mt-4 w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 font-medium text-white shadow-md transition hover:scale-[1.01] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "正在发送……" : "提交我的感受 💌"}
              </button>

              {status && (
                <p
                  role="status"
                  className="mt-4 text-center text-sm text-pink-600"
                >
                  {status}
                </p>
              )}

              <p className="mt-4 text-center text-xs text-gray-400">
                不用填写昵称，放心留下你的真实感受～
              </p>
            </div>
          </section>
        </>
      )}
    </BookPage>
  );
}