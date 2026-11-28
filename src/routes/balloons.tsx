import { createFileRoute } from "@tanstack/react-router";
import { Balloons } from "@/components/birthday/Balloons";
import { BookPage } from "@/components/birthday/BookPage";
import { Chapter } from "@/components/birthday/Chapter";
import { pageHead, pageNo } from "@/lib/book";

export const Route = createFileRoute("/balloons")({
  head: () => pageHead("气球里藏着悄悄话", "戳破每一个气球，看看里面藏着什么生日祝福。"),
  component: BalloonsPage,
});

function BalloonsPage() {
  return (
    <BookPage path="/balloons">
      {(party) => (
        <Chapter no={pageNo("/balloons")} title="气球里藏着悄悄话" hint="戳破每一个气球，看看里面的祝福">
          <Balloons onAllPopped={party} />
        </Chapter>
      )}
    </BookPage>
  );
}
