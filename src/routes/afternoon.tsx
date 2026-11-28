import { createFileRoute } from "@tanstack/react-router";
import { DayPage } from "@/components/birthday/DayPage";
import { pageHead } from "@/lib/book";

export const Route = createFileRoute("/afternoon")({
  head: () => pageHead("生日的下午", "好吃的、奶茶和夕阳下的照片——生日这一天的下午。"),
  component: () => <DayPage part="afternoon" path="/afternoon" />,
});
