import { createFileRoute } from "@tanstack/react-router";
import { DayPage } from "@/components/birthday/DayPage";
import { pageHead } from "@/lib/book";

export const Route = createFileRoute("/evening")({
  head: () => pageHead("生日的夜晚", "晚饭、蜡烛和礼物——生日这一天的夜晚。"),
  component: () => <DayPage part="evening" path="/evening" />,
});
