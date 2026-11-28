import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/birthday/BookPage";
import { Cake } from "@/components/birthday/Cake";
import { Chapter } from "@/components/birthday/Chapter";
import { NAME, pageHead, pageNo } from "@/lib/book";

export const Route = createFileRoute("/cake")({
  head: () => pageHead("许个愿，吹蜡烛", "闭上眼睛许个愿，再把生日蛋糕上的蜡烛一根根吹灭。"),
  component: CakePage,
});

function CakePage() {
  return (
    <BookPage path="/cake">
      {(party) => (
        <Chapter no={pageNo("/cake")} title="许个愿，吹蜡烛" hint={`蛋糕是特地为${NAME}烤的`}>
          <Cake name={NAME} onAllOut={party} />
        </Chapter>
      )}
    </BookPage>
  );
}
