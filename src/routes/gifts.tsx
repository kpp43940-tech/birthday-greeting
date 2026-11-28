import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/birthday/BookPage";
import { Chapter } from "@/components/birthday/Chapter";
import { Gifts } from "@/components/birthday/Gifts";
import { pageHead, pageNo } from "@/lib/book";

export const Route = createFileRoute("/gifts")({
  head: () => pageHead("三份小礼物", "拆开三个礼物盒，每个里面都有一张写给寿星的小纸条。"),
  component: GiftsPage,
});

function GiftsPage() {
  return (
    <BookPage path="/gifts">
      {(party) => (
        <Chapter no={pageNo("/gifts")} title="三份小礼物" hint="每个盒子里都有一张小纸条">
          <Gifts onOpen={party} />
        </Chapter>
      )}
    </BookPage>
  );
}
