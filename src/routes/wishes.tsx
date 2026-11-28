import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/birthday/BookPage";
import { NightSky } from "@/components/birthday/NightSky";
import { NAME, pageHead, pageNo } from "@/lib/book";

export const Route = createFileRoute("/wishes")({
  head: () => pageHead("把愿望挂上夜空", "点夜空放烟花，挑一个愿望或写下自己的，让它变成一颗星星。"),
  component: WishesPage,
});

function WishesPage() {
  return (
    <BookPage path="/wishes">
      {() => (
        <>
          <NightSky name={NAME} no={pageNo("/wishes")} />
          <div className="px-4 pb-8 text-center">
            <p className="font-hand text-3xl">故事讲完了，但快乐才刚刚开始。</p>
            <p className="mt-2 font-display text-xl text-coral">{NAME}，生日快乐！</p>
          </div>
        </>
      )}
    </BookPage>
  );
}
